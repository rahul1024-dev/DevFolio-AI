
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import nodemailer from "nodemailer";
import { OAuth2Client } from "google-auth-library";

import User from "../models/User.js";
import Resume from "../models/Resume.js";
import Portfolio from "../models/Portfolio.js";
import InterviewSession from "../models/InterviewSession.js";
import GroupDiscussionSession from "../models/GroupDiscussionSession.js";
import CareerRoadmapProgress from "../models/CareerRoadmapProgress.js";
import AIInterviewUsage from "../models/AIInterviewUsage.js";
import RefreshSession from "../models/RefreshSession.js";

import {
  queueAccountMediaDeletion,
} from "../services/mediaCleanup.js";

import {
  isOwnerEmail,
  getUserPermissions,
} from "../utils/ownerAccess.js";

import {
  LEGAL_VERSIONS,
  hasAcceptedLegalTerms,
  createLegalAcceptance,
} from "../config/legal.js";

import {
  OTP_CONFIG,
  createEmailVerificationOTP,
  verifyEmailVerificationOTP,
  completeEmailVerification,
} from "../services/emailVerificationService.js";

import {
  sendVerificationEmail,
  sendAccountDeletionEmail,
} from "../services/emailService.js";

import {
  createAccountDeletionOTP,
  verifyAccountDeletionOTP,
  consumeAccountDeletionToken,
  removeAccountDeletionVerification,
} from "../services/accountDeletionService.js";

/* =====================================================
   AUTHENTICATION CONFIGURATION
===================================================== */

const ACCESS_TOKEN_EXPIRY = "15m";
const REFRESH_TOKEN_EXPIRY = 30 * 24 * 60 * 60 * 1000;
const VERIFICATION_TOKEN_EXPIRY = "30m";
const COOKIE_NAME = "devfolio_refresh";

const isEmailVerificationEnabled = () =>
  process.env.EMAIL_VERIFICATION_ENABLED === "true";

/* =====================================================
   SAFE USER RESPONSE
===================================================== */

const safeUser = (user) => {
  const userObject = user.toObject
    ? user.toObject()
    : { ...user };

  userObject.hasPassword = Boolean(userObject.password);

  const privateFields = [
    "password",
    "passwordResetTokenHash",
    "passwordResetExpiresAt",
    "tokenVersion",
    "emailVerificationOTPHash",
    "emailVerificationOTPExpiresAt",
    "emailVerificationOTPAttempts",
    "emailVerificationOTPSentAt",
    "emailVerificationOTPRequestCount",
    "emailVerificationOTPRequestWindowAt",
    "emailVerificationOTPVerifiedAt",
    "passwordSetupTokenHash",
    "passwordSetupTokenExpiresAt",
    "passwordSetupTokenVersion",
    "__v",
  ];

  privateFields.forEach((field) => {
    delete userObject[field];
  });

  return {
    ...userObject,
    ...getUserPermissions(user),
  };
};

/* =====================================================
   JWT SECRETS
===================================================== */

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured.");
  }

  return secret;
};

const getVerificationSecret = () => {
  const secret = process.env.EMAIL_VERIFICATION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "Email verification secret is not configured."
    );
  }

  return secret;
};

/* =====================================================
   TOKEN HASHING
===================================================== */

const hashToken = (token) =>
  crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

/* =====================================================
   PASSWORD VALIDATION
===================================================== */

const isValidPassword = (password) =>
  typeof password === "string" &&
  password.length >= 8 &&
  Boolean(password.trim()) &&
  Buffer.byteLength(password, "utf8") <= 72;

const passwordError =
  "Password must contain at least 8 characters and at most 72 UTF-8 bytes.";

/* =====================================================
   VERIFICATION STATE CLEANUP
===================================================== */

const clearPasswordSetupFields = () => ({
  emailVerificationOTPVerifiedAt: null,
  passwordSetupTokenHash: null,
  passwordSetupTokenExpiresAt: null,
  passwordSetupTokenVersion: null,
});

/* =====================================================
   LEGAL ACCEPTANCE
===================================================== */

const validateLegalAcceptance = (body = {}) => {
  if (!hasAcceptedLegalTerms(body.acceptedTerms)) {
    return {
      code: "LEGAL_ACCEPTANCE_REQUIRED",
      message:
        "Please accept the Terms of Service and acknowledge the Privacy Policy.",
    };
  }

  if (
    body.termsVersion !== LEGAL_VERSIONS.terms ||
    body.privacyPolicyVersion !== LEGAL_VERSIONS.privacy
  ) {
    return {
      code: "LEGAL_VERSION_MISMATCH",
      message:
        "Please review and accept the latest legal documents.",
    };
  }

  return null;
};

/* =====================================================
   ACCESS TOKEN
===================================================== */

const generateAccessToken = (user, sessionId) =>
  jwt.sign(
    {
      id: String(user._id),
      tokenVersion: user.tokenVersion || 0,
      sessionId: String(sessionId),
    },
    getJwtSecret(),
    {
      algorithm: "HS256",
      expiresIn: ACCESS_TOKEN_EXPIRY,
    }
  );

/* =====================================================
   EMAIL VERIFICATION TOKEN
===================================================== */

const generateVerificationToken = (user) =>
  jwt.sign(
    {
      id: String(user._id),
      tokenVersion: user.tokenVersion || 0,
      purpose: "email-verification",
    },
    getVerificationSecret(),
    {
      algorithm: "HS256",
      expiresIn: VERIFICATION_TOKEN_EXPIRY,
      issuer: "devfolio-ai",
      audience: "email-verification",
    }
  );

/* =====================================================
   COOKIE CONFIGURATION
===================================================== */

const isTrustedSessionOrigin = (req) => {
  const origin = req.get("origin");
  const allowed = (process.env.FRONTEND_URL || "")
    .split(",")
    .map(value => value.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  return Boolean(origin && allowed.includes(origin));
};

const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/api/auth",
});

const setRefreshCookie = (res, token, expiresAt) => {
  res.cookie(COOKIE_NAME, token, {
    ...getCookieOptions(),
    expires: expiresAt,
  });
};

const clearRefreshCookie = (res) => {
  res.clearCookie(COOKIE_NAME, getCookieOptions());
};

/* =====================================================
   CREATE AUTHENTICATED SESSION
===================================================== */

const createAuthSession = async (user, req, res) => {
  if (
    (
      isEmailVerificationEnabled() ||
      isOwnerEmail(user.email)
    ) &&
    user.emailVerified !== true
  ) {
    throw new Error(
      "Cannot create an unverified session."
    );
  }

  const refreshToken = crypto
    .randomBytes(48)
    .toString("hex");

  const expiresAt = new Date(
    Date.now() + REFRESH_TOKEN_EXPIRY
  );

  const session = await RefreshSession.create({
    user: user._id,
    tokenHash: hashToken(refreshToken),
    tokenVersion: user.tokenVersion || 0,
    expiresAt,
    revokedAt: null,
    userAgent: String(
      req.get("user-agent") || ""
    ).slice(0, 500),
    lastUsedAt: new Date(),
  });

  const token = generateAccessToken(
    user,
    session._id
  );

  setRefreshCookie(res, refreshToken, expiresAt);

  return token;
};

/* =====================================================
   GOOGLE CLIENT
===================================================== */

const getGoogleClient = () => {
  const clientId = process.env.GOOGLE_CLIENT_ID;

  if (!clientId) {
    throw new Error(
      "GOOGLE_CLIENT_ID is not configured."
    );
  }

  return new OAuth2Client(clientId);
};

/* =====================================================
   PASSWORD RESET MAIL TRANSPORTER
===================================================== */

const getMailTransporter = () => {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);

  const secure =
    String(
      process.env.SMTP_SECURE || "false"
    ).toLowerCase() === "true";

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });
};

/* =====================================================
   SEND VERIFICATION OTP
===================================================== */

const deliverVerificationOTP = async (
  userId,
  tokenVersion
) => {
  const verification =
    await createEmailVerificationOTP(
      userId,
      tokenVersion
    );

  try {
    await sendVerificationEmail({
      name: verification.name,
      email: verification.email,
      otp: verification.otp,
    });
  } catch {
    const error = new Error(
      "Unable to send your verification email. Please request another code shortly."
    );

    error.code = "OTP_DELIVERY_FAILED";
    error.status = 503;
    error.retryAfter =
      OTP_CONFIG.RESEND_COOLDOWN_MS / 1000;

    throw error;
  }

  return {
    otpSent: true,
    expiresIn: verification.expiresIn,
    resendAfter: verification.resendAfter,
  };
};

/* =====================================================
   START EMAIL VERIFICATION SESSION
===================================================== */

const startEmailVerification = async (user) => {
  if (isOwnerEmail(user.email)) {
    throw new Error(
      "Owner accounts require Google verification."
    );
  }

  const verificationToken =
    generateVerificationToken(user);

  const response = {
    requiresEmailVerification: true,
    verificationToken,
    email: user.email,
    otpSent: false,
    expiresIn: OTP_CONFIG.EXPIRY_MS / 1000,
    resendAfter: 0,
  };

  try {
    const delivery =
      await deliverVerificationOTP(
        String(user._id),
        user.tokenVersion || 0
      );

    return {
      ...response,
      ...delivery,
    };
  } catch (error) {
    if (
      error.code === "OTP_RESEND_COOLDOWN" ||
      error.code === "OTP_REQUEST_LIMIT" ||
      error.code === "OTP_DELIVERY_FAILED" ||
      error.code === "PASSWORD_SETUP_IN_PROGRESS"
    ) {
      return {
        ...response,
        deliveryCode: error.code,
        deliveryMessage: error.message,
        resendAfter: error.retryAfter || 60,
      };
    }

    throw error;
  }
};

/* =====================================================
   OTP API ERROR HANDLER
===================================================== */

const verificationErrorCodes = new Set([
  "USER_NOT_FOUND",
  "OWNER_VERIFICATION_REQUIRED",
  "GOOGLE_SIGNIN_REQUIRED",
  "EMAIL_ALREADY_VERIFIED",
  "VERIFICATION_SESSION_REVOKED",
  "OTP_RESEND_COOLDOWN",
  "OTP_REQUEST_LIMIT",
  "OTP_REQUEST_CONFLICT",
  "INVALID_OTP_FORMAT",
  "OTP_NOT_FOUND",
  "OTP_EXPIRED",
  "OTP_ATTEMPTS_EXCEEDED",
  "OTP_UNAVAILABLE",
  "OTP_INCORRECT",
  "OTP_DELIVERY_FAILED",
  "INVALID_NEW_PASSWORD",
  "PASSWORD_REUSE_NOT_ALLOWED",
  "PASSWORD_MISMATCH",
  "PASSWORD_SETUP_IN_PROGRESS",
  "PASSWORD_SETUP_TOKEN_INVALID",
  "PASSWORD_SETUP_TOKEN_EXPIRED",
  "PASSWORD_SETUP_SESSION_REVOKED",
  "PASSWORD_SETUP_UNAVAILABLE",
  "OTP_VERIFICATION_REQUIRED",
]);

const handleVerificationError = (res, error) => {
  if (verificationErrorCodes.has(error.code)) {
    const status =
      Number.isInteger(error.status) &&
      error.status >= 400 &&
      error.status <= 599
        ? error.status
        : 400;

    if (
      Number.isInteger(error.retryAfter) &&
      error.retryAfter > 0
    ) {
      res.set(
        "Retry-After",
        String(error.retryAfter)
      );
    }

    return res.status(status).json({
      success: false,
      code: error.code,
      message: error.message,

      ...(Number.isInteger(error.retryAfter)
        ? { retryAfter: error.retryAfter }
        : {}),

      ...(Number.isInteger(error.remainingAttempts)
        ? {
            remainingAttempts:
              error.remainingAttempts,
          }
        : {}),
    });
  }

  console.error(
    "Email verification error:",
    error.name
  );

  return res.status(500).json({
    success: false,
    message:
      "Email verification failed. Please try again.",
  });
};

/* =====================================================
   SIGNUP
===================================================== */

export const signup = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    const { name, email, password } =
      req.body || {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email and password are required.",
      });
    }

    const normalizedEmail =
      email.trim().toLowerCase();

    if (
      normalizedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        normalizedEmail
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address.",
      });
    }

    if (name.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message:
          "Name must not exceed 100 characters.",
      });
    }

    if (isOwnerEmail(normalizedEmail)) {
      return res.status(403).json({
        success: false,
        message:
          "Please use Google sign-in for this account.",
      });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({
        success: false,
        message: passwordError,
      });
    }

    const legalError =
      validateLegalAcceptance(req.body);

    if (legalError) {
      return res.status(400).json({
        success: false,
        ...legalError,
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          "Account already exists. Please sign in or reset your password.",
      });
    }

    if (isEmailVerificationEnabled()) {
      getVerificationSecret();
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      emailVerified: false,
      emailVerifiedAt: null,
      password: hashedPassword,
      authProvider: "local",
      passwordChangedAt: new Date(),
      tokenVersion: 0,
      ...createLegalAcceptance("local"),
    });

    if (isEmailVerificationEnabled()) {
      const verification =
        await startEmailVerification(user);

      return res.status(201).json({
        success: true,
        message: verification.otpSent
          ? "Account created. Check your email for the verification code."
          : "Account created. Email verification is required.",
        ...verification,
      });
    }

    return res.status(201).json({
      success: true,
      message: "Signup successful!",
      user: safeUser(user),
    });

  } catch (error) {
    console.error(
      "Signup error:",
      error.code || error.name
    );

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Account already exists.",
      });
    }

    if (verificationErrorCodes.has(error.code)) {
      return handleVerificationError(res, error);
    }

    return res.status(500).json({
      success: false,
      message:
        "Unable to complete registration. If your account was created, please sign in.",
    });
  }
};

/* =====================================================
   EMAIL AND PASSWORD LOGIN
===================================================== */

export const login = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    const { email, password } =
      req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Valid email and password are required.",
      });
    }

    const normalizedEmail =
      email.trim().toLowerCase();

    if (
      normalizedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        normalizedEmail
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address.",
      });
    }

    let user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user || !user.password) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid email or password. If you registered with Google, use Google sign-in.",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (
      isOwnerEmail(user.email) &&
      user.emailVerified !== true
    ) {
      return res.status(403).json({
        success: false,
        code: "OWNER_VERIFICATION_REQUIRED",
        message:
          "Please verify your account using Google sign-in.",
      });
    }

    if (
      isEmailVerificationEnabled() &&
      user.emailVerified !== true
    ) {
      if (
        user.googleId ||
        user.authProvider === "google" ||
        user.authProvider === "both"
      ) {
        return res.status(403).json({
          success: false,
          code: "GOOGLE_SIGNIN_REQUIRED",
          message:
            "Please verify this account using Google sign-in.",
        });
      }

      await User.updateOne(
        {
          _id: user._id,
          tokenVersion: null,
          emailVerified: { $ne: true },
        },
        {
          $set: { tokenVersion: 0 },
        }
      );

      const currentUser =
        await User.findById(user._id);

      if (
        !currentUser ||
        currentUser.password !== user.password ||
        currentUser.email !== user.email ||
        (currentUser.tokenVersion || 0) !==
          (user.tokenVersion || 0)
      ) {
        return res.status(409).json({
          success: false,
          message:
            "Account changed. Please sign in again.",
        });
      }

      user = currentUser;

      if (user.emailVerified !== true) {
        const verification =
          await startEmailVerification(user);

        return res.status(200).json({
          success: true,
          message:
            "Please verify your email address.",
          ...verification,
        });
      }
    }

    const token = await createAuthSession(
      user,
      req,
      res
    );

    return res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      user: safeUser(user),
    });

  } catch (error) {
    console.error(
      "Login error:",
      error.code || error.name
    );

    if (verificationErrorCodes.has(error.code)) {
      return handleVerificationError(res, error);
    }

    return res.status(500).json({
      success: false,
      message: "Failed to login.",
    });
  }
};

/* =====================================================
   STEP 1 — VERIFY EMAIL OTP
===================================================== */

export const verifyEmail = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    if (!isEmailVerificationEnabled()) {
      return res.status(503).json({
        success: false,
        code: "VERIFICATION_UNAVAILABLE",
        message:
          "Email verification is temporarily unavailable.",
      });
    }

    const verificationUser =
      req.verificationUser;

    if (!verificationUser) {
      return res.status(401).json({
        success: false,
        code: "VERIFICATION_TOKEN_MISSING",
        message:
          "Verification session is required.",
      });
    }

    const { otp } = req.body || {};

    if (
      typeof otp !== "string" ||
      !/^\d{6}$/.test(otp)
    ) {
      return res.status(400).json({
        success: false,
        code: "INVALID_OTP_FORMAT",
        message:
          "Enter a valid six-digit verification code.",
      });
    }

    const result =
      await verifyEmailVerificationOTP(
        verificationUser.id,
        otp,
        verificationUser.tokenVersion
      );

    return res.status(200).json({
      success: true,
      message:
        "OTP verified successfully. Create your new password.",
      otpVerified: true,
      emailVerified: false,
      requiresPasswordSetup: true,
      passwordSetupToken:
        result.passwordSetupToken,
      expiresIn: result.expiresIn,
    });

  } catch (error) {
    return handleVerificationError(res, error);
  }
};

/* =====================================================
   STEP 2 — COMPLETE EMAIL PASSWORD SETUP
===================================================== */

export const completeEmailPasswordSetup = async (
  req,
  res
) => {
  try {
    res.set("Cache-Control", "no-store");

    if (!isEmailVerificationEnabled()) {
      return res.status(503).json({
        success: false,
        code: "VERIFICATION_UNAVAILABLE",
        message:
          "Email verification is temporarily unavailable.",
      });
    }

    const verificationUser =
      req.verificationUser;

    if (!verificationUser) {
      return res.status(401).json({
        success: false,
        code: "VERIFICATION_TOKEN_MISSING",
        message:
          "Verification session is required.",
      });
    }

    const {
      passwordSetupToken,
      newPassword,
      confirmPassword,
    } = req.body || {};

    if (
      typeof passwordSetupToken !== "string" ||
      !/^[a-f0-9]{64}$/.test(passwordSetupToken)
    ) {
      return res.status(401).json({
        success: false,
        code: "PASSWORD_SETUP_TOKEN_INVALID",
        message:
          "Invalid password setup session.",
      });
    }

    if (!isValidPassword(newPassword)) {
      return res.status(400).json({
        success: false,
        code: "INVALID_NEW_PASSWORD",
        message: passwordError,
      });
    }

    if (
      typeof confirmPassword !== "string" ||
      newPassword !== confirmPassword
    ) {
      return res.status(400).json({
        success: false,
        code: "PASSWORD_MISMATCH",
        message:
          "New password and confirm password do not match.",
      });
    }

    const result =
      await completeEmailVerification(
        verificationUser.id,
        passwordSetupToken,
        verificationUser.tokenVersion,
        newPassword,
        confirmPassword
      );

    clearRefreshCookie(res);

    return res.status(200).json({
      success: true,
      message:
        "Email verified and account secured successfully.",
      otpVerified: true,
      emailVerified: true,
      emailVerifiedAt:
        result.emailVerifiedAt,
      passwordUpdated: true,
      requiresPasswordSetup: false,
      requiresLogin: true,
    });

  } catch (error) {
    return handleVerificationError(res, error);
  }
};

/* =====================================================
   RESEND EMAIL VERIFICATION OTP
===================================================== */

export const resendVerificationOTP = async (
  req,
  res
) => {
  try {
    res.set("Cache-Control", "no-store");

    if (!isEmailVerificationEnabled()) {
      return res.status(503).json({
        success: false,
        code: "VERIFICATION_UNAVAILABLE",
        message:
          "Email verification is temporarily unavailable.",
      });
    }

    const verificationUser =
      req.verificationUser;

    if (!verificationUser) {
      return res.status(401).json({
        success: false,
        code: "VERIFICATION_TOKEN_MISSING",
        message:
          "Verification session is required.",
      });
    }

    const delivery =
      await deliverVerificationOTP(
        verificationUser.id,
        verificationUser.tokenVersion
      );

    return res.status(200).json({
      success: true,
      message:
        "A new verification code has been sent.",
      ...delivery,
    });

  } catch (error) {
    return handleVerificationError(res, error);
  }
};

/* =====================================================
   GOOGLE LOGIN AND REGISTRATION
===================================================== */

export const googleLogin = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    const { credential } = req.body || {};

    if (
      typeof credential !== "string" ||
      !credential
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Google credential is required.",
      });
    }

    const googleClient = getGoogleClient();

    let ticket;

    try {
      ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
    } catch {
      return res.status(401).json({
        success: false,
        code: "GOOGLE_TOKEN_INVALID",
        message:
          "Google authentication expired or is invalid. Please sign in again.",
      });
    }

    const payload = ticket.getPayload();

    if (!payload) {
      return res.status(401).json({
        success: false,
        code: "GOOGLE_TOKEN_INVALID",
        message:
          "Invalid Google authentication response.",
      });
    }

    const {
      sub: googleUserId,
      email,
      name,
      email_verified,
    } = payload;

    if (
      !googleUserId ||
      typeof email !== "string" ||
      !email.trim() ||
      email_verified !== true
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Google account information could not be verified.",
      });
    }

    const normalizedEmail =
      email.trim().toLowerCase();

    let user = await User.findOne({
      googleId: googleUserId,
    });

    /* PREVENT UNSAFE ACCOUNT LINKING */

    if (!user) {
      const existingUser = await User.findOne({
        email: normalizedEmail,
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message:
            "An account already exists with this email. Secure account linking is required.",
        });
      }
    }

    /* NEW GOOGLE ACCOUNT */

    if (!user) {
      const legalError =
        validateLegalAcceptance(req.body);

      if (legalError) {
        return res.status(400).json({
          success: false,
          ...legalError,
        });
      }

      user = await User.create({
        name:
          String(name || "Google User").trim() ||
          "Google User",
        email: normalizedEmail,
        emailVerified: true,
        emailVerifiedAt: new Date(),
        password: null,
        authProvider: "google",
        googleId: googleUserId,
        tokenVersion: 0,
        ...createLegalAcceptance("google"),
      });
    }

    if (user.email !== normalizedEmail) {
      return res.status(403).json({
        success: false,
        message:
          "Google account email mismatch.",
      });
    }

    /* EXISTING UNVERIFIED GOOGLE ACCOUNT */

    if (user.emailVerified !== true) {
      const updates = {
        emailVerified: true,
        emailVerifiedAt: new Date(),

        password: null,
        authProvider: "google",
        passwordChangedAt: new Date(),

        emailVerificationOTPHash: null,
        emailVerificationOTPExpiresAt: null,
        emailVerificationOTPAttempts: 0,
        emailVerificationOTPSentAt: null,
        emailVerificationOTPRequestCount: 0,
        emailVerificationOTPRequestWindowAt: null,

        ...clearPasswordSetupFields(),

        passwordResetTokenHash: null,
        passwordResetExpiresAt: null,
      };

      await User.updateOne(
        {
          _id: user._id,
          googleId: googleUserId,
          emailVerified: { $ne: true },
          tokenVersion: null,
        },
        {
          $set: { tokenVersion: 0 },
        }
      );

      const updatedUser =
        await User.findOneAndUpdate(
          {
            _id: user._id,
            googleId: googleUserId,
            email: normalizedEmail,
            emailVerified: { $ne: true },
            tokenVersion: user.tokenVersion || 0,
          },
          {
            $set: updates,
            $inc: { tokenVersion: 1 },
          },
          {
            new: true,
            runValidators: true,
          }
        );

      user =
        updatedUser ||
        (await User.findById(user._id));

      if (
        !user ||
        user.emailVerified !== true ||
        user.googleId !== googleUserId ||
        user.email !== normalizedEmail
      ) {
        return res.status(401).json({
          success: false,
          message:
            "Account verification failed.",
        });
      }
    }

    const token = await createAuthSession(
      user,
      req,
      res
    );

    return res.status(200).json({
      success: true,
      message: "Google login successful!",
      token,
      user: safeUser(user),
    });

  } catch (error) {
    console.error(
      "Google login error:",
      error.code || error.name
    );

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message:
          "Account already exists. Please sign in again.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Unable to complete Google sign-in. Please try again.",
    });
  }
};

/* =====================================================
   REFRESH ACCESS TOKEN
===================================================== */

export const refreshToken = async (req, res) => {
  if (process.env.NODE_ENV === "production" && !isTrustedSessionOrigin(req)) {
    return res.status(403).json({
      success: false,
      message: "Request origin is not allowed."
    });
  }

  try {
    res.set("Cache-Control", "no-store");

    const incomingToken =
      req.cookies?.[COOKIE_NAME];

    if (
      typeof incomingToken !== "string" ||
      !/^[a-f0-9]{96}$/i.test(incomingToken)
    ) {
      return res.status(401).json({
        success: false,
        message:
          "No active refresh session.",
      });
    }

    const incomingHash =
      hashToken(incomingToken);

    const session = await RefreshSession.findOne({
      tokenHash: incomingHash,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message:
          "Session expired. Please sign in again.",
      });
    }

    const user = await User.findById(
      session.user
    );

    if (
      !user ||
      session.tokenVersion !==
        (user.tokenVersion || 0)
    ) {
      await RefreshSession.updateOne(
        { _id: session._id },
        {
          $set: { revokedAt: new Date() },
        }
      );

      clearRefreshCookie(res);

      return res.status(401).json({
        success: false,
        code: "SESSION_REVOKED",
        message:
          "Session is no longer valid.",
      });
    }

    if (
      user.emailVerified !== true &&
      (
        isOwnerEmail(user.email) ||
        isEmailVerificationEnabled()
      )
    ) {
      await RefreshSession.updateOne(
        { _id: session._id },
        {
          $set: { revokedAt: new Date() },
        }
      );

      clearRefreshCookie(res);

      const ownerAccount =
        isOwnerEmail(user.email);

      return res.status(403).json({
        success: false,
        code: ownerAccount
          ? "OWNER_VERIFICATION_REQUIRED"
          : "EMAIL_VERIFICATION_REQUIRED",
        message: ownerAccount
          ? "Please use Google sign-in."
          : "Please sign in and verify your email.",
      });
    }

    /* ROTATE REFRESH TOKEN */

    const newRefreshToken = crypto
      .randomBytes(48)
      .toString("hex");

    const updatedSession =
      await RefreshSession.findOneAndUpdate(
        {
          _id: session._id,
          tokenHash: incomingHash,
          revokedAt: null,
          tokenVersion: user.tokenVersion || 0,
          expiresAt: { $gt: new Date() },
        },
        {
          $set: {
            tokenHash:
              hashToken(newRefreshToken),
            lastUsedAt: new Date(),
          },
        },
        { new: true }
      );

    if (!updatedSession) {
      return res.status(401).json({
        success: false,
        message:
          "Refresh session is no longer valid.",
      });
    }

    const token = generateAccessToken(
      user,
      updatedSession._id
    );

    setRefreshCookie(
      res,
      newRefreshToken,
      updatedSession.expiresAt
    );

    return res.status(200).json({
      success: true,
      message:
        "Session refreshed successfully.",
      token,
      user: safeUser(user),
    });

  } catch (error) {
    console.error(
      "Refresh token error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to refresh session.",
    });
  }
};

/* =====================================================
   LOGOUT
===================================================== */

export const logout = async (req, res) => {
  if (process.env.NODE_ENV === "production" && !isTrustedSessionOrigin(req)) {
    return res.status(403).json({
      success: false,
      message: "Request origin is not allowed."
    });
  }

  try {
    const incomingToken =
      req.cookies?.[COOKIE_NAME];

    if (
      typeof incomingToken === "string" &&
      /^[a-f0-9]{96}$/i.test(incomingToken)
    ) {
      await RefreshSession.updateOne(
        {
          tokenHash: hashToken(incomingToken),
          revokedAt: null,
        },
        {
          $set: { revokedAt: new Date() },
        }
      );
    }

    clearRefreshCookie(res);

    return res.status(200).json({
      success: true,
      message:
        "Logged out successfully.",
    });

  } catch (error) {
    console.error(
      "Logout error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to logout. Please retry.",
    });
  }
};

/* =====================================================
   GET CURRENT USER
===================================================== */

export const getCurrentUser = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    const user = await User.findById(
      req.user.id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      user: safeUser(user),
    });

  } catch (error) {
    console.error(
      "Get current user error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to load user.",
    });
  }
};

/* =====================================================
   SET PASSWORD
===================================================== */

export const setPassword = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      newPassword,
      confirmPassword,
    } = req.body || {};

    if (
      typeof newPassword !== "string" ||
      typeof confirmPassword !== "string" ||
      !newPassword ||
      !confirmPassword
    ) {
      return res.status(400).json({
        success: false,
        message:
          "New password and confirm password are required.",
      });
    }

    if (!isValidPassword(newPassword)) {
      return res.status(400).json({
        success: false,
        message: passwordError,
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message:
          "Passwords do not match.",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (
      (user.tokenVersion || 0) !==
      req.user.tokenVersion
    ) {
      return res.status(401).json({
        success: false,
        code: "SESSION_REVOKED",
        message:
          "Please sign in again.",
      });
    }

    if (
      isOwnerEmail(user.email) &&
      user.emailVerified !== true
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Owner verification required.",
      });
    }

    if (user.password) {
      return res.status(400).json({
        success: false,
        message:
          "A password already exists. Use Change Password instead.",
      });
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    const updatedUser =
      await User.findOneAndUpdate(
        {
          _id: userId,
          password: null,
          tokenVersion: user.tokenVersion || 0,
        },
        {
          $set: {
            password: hashedPassword,
            passwordChangedAt: new Date(),

            passwordResetTokenHash: null,
            passwordResetExpiresAt: null,

            emailVerificationOTPHash: null,
            emailVerificationOTPExpiresAt: null,
            emailVerificationOTPAttempts: 0,

            ...clearPasswordSetupFields(),

            authProvider: user.googleId
              ? "both"
              : "local",
          },
          $inc: { tokenVersion: 1 },
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedUser) {
      return res.status(409).json({
        success: false,
        message:
          "Account has changed. Please try again.",
      });
    }

    clearRefreshCookie(res);

    return res.status(200).json({
      success: true,
      message:
        "Password created successfully. Please sign in again.",
      user: safeUser(updatedUser),
      requiresLogin: true,
    });

  } catch (error) {
    console.error(
      "Set password error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to create password.",
    });
  }
};

/* =====================================================
   CHANGE PASSWORD
===================================================== */

export const changePassword = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      currentPassword,
      newPassword,
    } = req.body || {};

    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string" ||
      !currentPassword ||
      !newPassword ||
      Buffer.byteLength(
        currentPassword,
        "utf8"
      ) > 72
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Valid current password and new password are required.",
      });
    }

    if (!isValidPassword(newPassword)) {
      return res.status(400).json({
        success: false,
        message: passwordError,
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message:
          "New password must be different from your current password.",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (
      (user.tokenVersion || 0) !==
      req.user.tokenVersion
    ) {
      return res.status(401).json({
        success: false,
        code: "SESSION_REVOKED",
        message:
          "Please sign in again.",
      });
    }

    if (
      isOwnerEmail(user.email) &&
      user.emailVerified !== true
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Owner verification required.",
      });
    }

    if (!user.password) {
      return res.status(400).json({
        success: false,
        message:
          "No password is set. Use Set Password instead.",
      });
    }

    const isCorrect = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isCorrect) {
      return res.status(400).json({
        success: false,
        message:
          "Current password is incorrect.",
      });
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    const updatedUser =
      await User.findOneAndUpdate(
        {
          _id: userId,
          password: user.password,
          tokenVersion: user.tokenVersion || 0,
        },
        {
          $set: {
            password: hashedPassword,
            passwordChangedAt: new Date(),

            passwordResetTokenHash: null,
            passwordResetExpiresAt: null,

            emailVerificationOTPHash: null,
            emailVerificationOTPExpiresAt: null,
            emailVerificationOTPAttempts: 0,

            ...clearPasswordSetupFields(),

            authProvider: user.googleId
              ? "both"
              : "local",
          },
          $inc: { tokenVersion: 1 },
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedUser) {
      return res.status(409).json({
        success: false,
        message:
          "Password has already changed. Please sign in again.",
      });
    }

    clearRefreshCookie(res);

    return res.status(200).json({
      success: true,
      message:
        "Password changed successfully. Please sign in again.",
      requiresLogin: true,
    });

  } catch (error) {
    console.error(
      "Change password error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to change password.",
    });
  }
};

/* =====================================================
   FORGOT PASSWORD
===================================================== */

export const forgotPassword = async (req, res) => {
  const genericMessage =
    "If an account exists with this email address, a password reset link has been sent.";

  try {
    const { email } = req.body || {};

    if (
      typeof email !== "string" ||
      !email.trim()
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Email address is required.",
      });
    }

    const normalizedEmail =
      email.trim().toLowerCase();

    if (
      normalizedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        normalizedEmail
      )
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Enter a valid email address.",
      });
    }

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (
      !user ||
      (
        isOwnerEmail(user.email) &&
        user.emailVerified !== true
      )
    ) {
      return res.status(200).json({
        success: true,
        message: genericMessage,
      });
    }

    const transporter =
      getMailTransporter();

    if (!transporter) {
      throw new Error(
        "SMTP configuration is missing."
      );
    }

    const resetToken = crypto
      .randomBytes(32)
      .toString("hex");

    const resetTokenHash =
      hashToken(resetToken);

    const resetExpiresAt = new Date(
      Date.now() + 60 * 60 * 1000
    );

    const resetUser =
      await User.findOneAndUpdate(
        {
          _id: user._id,
          email: user.email,
          password: user.password ?? null,
          tokenVersion: user.tokenVersion || 0,
        },
        {
          $set: {
            passwordResetTokenHash:
              resetTokenHash,
            passwordResetExpiresAt:
              resetExpiresAt,
          },
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!resetUser) {
      return res.status(200).json({
        success: true,
        message: genericMessage,
      });
    }

    const frontendUrl = (
      process.env.FRONTEND_URL ||
      "http://localhost:5173"
    )
      .split(",")[0]
      .trim()
      .replace(/\/$/, "");

    const resetUrl =
      `${frontendUrl}/reset-password?token=${resetToken}`;

    try {
      const mailResult =
        await transporter.sendMail({
          from:
            process.env.MAIL_FROM ||
            process.env.SMTP_USER,

          to: resetUser.email,

          subject:
            "Reset your DevFolio-AI password",

          text: `
You requested a password reset.

Open the following link:

${resetUrl}

This link expires in 1 hour.

If you did not request this, ignore this email.
          `.trim(),

          html: `
<div style="
  font-family:Arial,sans-serif;
  max-width:600px;
  margin:auto;
  line-height:1.6;
">
  <h2>DevFolio-AI</h2>

  <h3>Reset your password</h3>

  <p>
    We received a request to reset
    your DevFolio-AI password.
  </p>

  <p>
    Click the button below to create
    a new password.
  </p>

  <a
    href="${resetUrl}"
    style="
      display:inline-block;
      padding:12px 20px;
      background:#111111;
      color:#ffffff;
      text-decoration:none;
      border-radius:8px;
      font-weight:600;
    "
  >
    Reset Password
  </a>

  <p>This link expires in 1 hour.</p>

  <p>
    If you did not request this,
    you can safely ignore this email.
  </p>
</div>
          `,
        });

      if (!mailResult.accepted?.length) {
        throw new Error(
          "Password reset email was not accepted."
        );
      }

    } catch (mailError) {
      await User.updateOne(
        {
          _id: user._id,
          passwordResetTokenHash: resetTokenHash,
          tokenVersion: user.tokenVersion || 0,
        },
        {
          $set: {
            passwordResetTokenHash: null,
            passwordResetExpiresAt: null,
          },
        }
      );

      throw mailError;
    }

    return res.status(200).json({
      success: true,
      message: genericMessage,
    });

  } catch (error) {
    console.error(
      "Forgot password error:",
      error.name
    );

    return res.status(200).json({
      success: true,
      message: genericMessage,
    });
  }
};

/* =====================================================
   RESET PASSWORD
===================================================== */

export const resetPassword = async (req, res) => {
  try {
    const {
      token,
      newPassword,
      confirmPassword,
    } = req.body || {};

    if (
      typeof token !== "string" ||
      !/^[a-f0-9]{64}$/i.test(token)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "A valid password reset token is required.",
      });
    }

    if (
      typeof newPassword !== "string" ||
      typeof confirmPassword !== "string" ||
      !newPassword ||
      !confirmPassword
    ) {
      return res.status(400).json({
        success: false,
        message:
          "New password and confirm password are required.",
      });
    }

    if (!isValidPassword(newPassword)) {
      return res.status(400).json({
        success: false,
        message: passwordError,
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message:
          "Passwords do not match.",
      });
    }

    const tokenHash = hashToken(token);

    const user = await User.findOne({
      passwordResetTokenHash: tokenHash,
      passwordResetExpiresAt: {
        $gt: new Date(),
      },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message:
          "This password reset link is invalid or has expired.",
      });
    }

    if (
      isOwnerEmail(user.email) &&
      user.emailVerified !== true
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Please verify your account using Google sign-in.",
      });
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    const updatedUser =
      await User.findOneAndUpdate(
        {
          _id: user._id,
          email: user.email,
          password: user.password ?? null,

          passwordResetTokenHash: tokenHash,

          passwordResetExpiresAt: {
            $gt: new Date(),
          },

          tokenVersion: user.tokenVersion || 0,
        },
        {
          $set: {
            password: hashedPassword,
            passwordChangedAt: new Date(),

            passwordResetTokenHash: null,
            passwordResetExpiresAt: null,

            emailVerificationOTPHash: null,
            emailVerificationOTPExpiresAt: null,
            emailVerificationOTPAttempts: 0,

            ...clearPasswordSetupFields(),

            authProvider: user.googleId
              ? "both"
              : "local",
          },
          $inc: { tokenVersion: 1 },
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedUser) {
      return res.status(400).json({
        success: false,
        message:
          "Password reset link is no longer valid.",
      });
    }

    clearRefreshCookie(res);

    const requiresEmailVerification =
      isEmailVerificationEnabled() &&
      updatedUser.emailVerified !== true;

    return res.status(200).json({
      success: true,
      message: requiresEmailVerification
        ? "Password reset successfully. Sign in to complete email verification."
        : "Password reset successfully. You can now log in with your new password.",
      requiresLogin: true,
      requiresEmailVerification,
    });

  } catch (error) {
    console.error(
      "Reset password error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to reset password.",
    });
  }
};

/* =====================================================
   ACCOUNT DELETION — OTP FOR ALL USERS
===================================================== */

const deletionErrorCodes = new Set([
  "SESSION_REVOKED",
  "DELETION_VERIFICATION_UNAVAILABLE",
  "DELETION_OTP_COOLDOWN",
  "DELETION_ALREADY_VERIFIED",
  "DELETION_OTP_REQUEST_LIMIT",
  "INVALID_DELETION_OTP",
  "DELETION_OTP_REQUIRED",
  "DELETION_OTP_EXPIRED",
  "DELETION_OTP_ATTEMPTS_EXCEEDED",
  "DELETION_OTP_INCORRECT",
  "INVALID_DELETION_TOKEN",
  "DELETION_AUTHORIZATION_INVALID",
  "DELETION_CONFIRMATION_REQUIRED",
  "DELETION_OTP_DELIVERY_FAILED",
  "ACCOUNT_CHANGED",
]);

/* =====================================================
   ACCOUNT DELETION ERROR HANDLER
===================================================== */

const handleDeletionError = (res, error) => {
  if (
    deletionErrorCodes.has(error.code) &&
    Number.isInteger(error.status) &&
    error.status >= 400 &&
    error.status <= 599
  ) {
    if (
      Number.isInteger(error.retryAfter) &&
      error.retryAfter > 0
    ) {
      res.set(
        "Retry-After",
        String(error.retryAfter)
      );
    }

    return res.status(error.status).json({
      success: false,
      code: error.code,
      message: error.message,

      ...(Number.isInteger(error.retryAfter)
        ? {
            retryAfter: error.retryAfter,
          }
        : {}),

      ...(Number.isInteger(error.remainingAttempts)
        ? {
            remainingAttempts:
              error.remainingAttempts,
          }
        : {}),
    });
  }

  console.error(
    "Account deletion error:",
    error.name
  );

  return res.status(500).json({
    success: false,
    message:
      "Account deletion operation failed. Please try again.",
  });
};

/* =====================================================
   STEP 1 — REQUEST ACCOUNT DELETION OTP
===================================================== */

export const requestAccountDeletionOTP = async (
  req,
  res
) => {
  res.set("Cache-Control", "no-store");

  try {
    const challenge =
      await createAccountDeletionOTP(req.user);

    /* SEND OTP TO REGISTERED EMAIL */

    try {
      await sendAccountDeletionEmail({
        name: challenge.name,
        email: challenge.email,
        otp: challenge.otp,
      });

    } catch {
      throw Object.assign(
        new Error(
          "Unable to send deletion code. Please try again shortly."
        ),
        {
          status: 503,
          code: "DELETION_OTP_DELIVERY_FAILED",
          retryAfter: challenge.resendAfter,
        }
      );
    }

    /* NEVER RETURN RAW OTP */

    return res.status(200).json({
      success: true,
      otpSent: true,
      expiresIn: challenge.expiresIn,
      resendAfter: challenge.resendAfter,
    });

  } catch (error) {
    return handleDeletionError(res, error);
  }
};

/* =====================================================
   STEP 2 — VERIFY ACCOUNT DELETION OTP
===================================================== */

export const verifyDeletionOTP = async (
  req,
  res
) => {
  res.set("Cache-Control", "no-store");

  try {
    const result =
      await verifyAccountDeletionOTP(
        req.user,
        req.body?.otp
      );

    return res.status(200).json({
      success: true,
      otpVerified: true,
      deletionToken: result.deletionToken,
      expiresIn: result.expiresIn,
    });

  } catch (error) {
    return handleDeletionError(res, error);
  }
};

/* =====================================================
   STEP 3 — PERMANENT ACCOUNT DELETION
===================================================== */

export const deleteAccount = async (req, res) => {
  res.set("Cache-Control", "no-store");

  try {
    const {
      confirmation,
      deletionToken,
    } = req.body || {};

    /* EXPLICIT CONFIRMATION */

    if (confirmation !== "DELETE") {
      throw Object.assign(
        new Error(
          "Type DELETE to confirm account deletion."
        ),
        {
          status: 400,
          code: "DELETION_CONFIRMATION_REQUIRED",
        }
      );
    }

    const userId = req.user?.id;

    const tokenVersion =
      req.user?.tokenVersion;

    let queuedMediaCount = 0;

    /* =================================================
       ATOMIC DATABASE TRANSACTION
    ================================================= */

    await mongoose.connection.transaction(
      async (session) => {

        /* VERIFY AND CONSUME SINGLE-USE TOKEN */

        await consumeAccountDeletionToken(
          req.user,
          deletionToken,
          session
        );

        /* DELETE RESUMES */

        await Resume.deleteMany(
          { user: userId },
          { session }
        );

        /* DELETE PORTFOLIOS */

        await Portfolio.deleteMany(
          { user: userId },
          { session }
        );

        /* QUEUE CLOUDINARY MEDIA CLEANUP */

        const mediaResult =
          await queueAccountMediaDeletion(
            userId,
            session
          );

        queuedMediaCount = mediaResult.queued;

        /* DELETE INTERVIEW SESSIONS */

        await InterviewSession.deleteMany(
          { user: userId },
          { session }
        );

        /* DELETE GROUP DISCUSSION SESSIONS */

        await GroupDiscussionSession.deleteMany(
          { user: userId },
          { session }
        );

        /* DELETE CAREER ROADMAP PROGRESS */

        await CareerRoadmapProgress.deleteMany(
          { userId },
          { session }
        );

        /* DELETE AI INTERVIEW USAGE */

        await AIInterviewUsage.deleteMany(
          { userId },
          { session }
        );

        /* REMOVE DELETION VERIFICATION RECORDS */

        await removeAccountDeletionVerification(
          userId,
          session
        );

        /* DELETE ALL AUTHENTICATION SESSIONS */

        await RefreshSession.deleteMany(
          { user: userId },
          { session }
        );

        /* PERMANENTLY DELETE USER */

        const deletion = await User.deleteOne(
          {
            _id: userId,
            tokenVersion,
          },
          { session }
        );

        if (deletion.deletedCount !== 1) {
          throw Object.assign(
            new Error(
              "Account changed during deletion."
            ),
            {
              status: 409,
              code: "ACCOUNT_CHANGED",
            }
          );
        }
      }
    );

    /* CLEAR AUTHENTICATION COOKIE */

    clearRefreshCookie(res);

    /* SUCCESS RESPONSE */

    return res.status(200).json({
      success: true,
      accountDeleted: true,
      queuedMediaCount,
      message:
        "Your account and associated database records have been deleted. Uploaded media is scheduled for cleanup.",
    });

  } catch (error) {
    return handleDeletionError(res, error);
  }
};

