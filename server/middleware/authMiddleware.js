import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import User from "../models/User.js";
import RefreshSession from "../models/RefreshSession.js";

import {
  getUserPermissions,
  isOwnerEmail,
} from "../utils/ownerAccess.js";

/* =====================================================
   DEVFOLIO-AI
   AUTHENTICATION CONFIGURATION
===================================================== */

const isEmailVerificationEnabled = () => {
  return (
    process.env.EMAIL_VERIFICATION_ENABLED === "true"
  );
};

/* =====================================================
   PROTECTED ROUTE MIDDLEWARE
===================================================== */

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {
      return res.status(401).json({
        success: false,
        code: "TOKEN_MISSING",
        message: "Authentication required.",
      });
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
      return res.status(401).json({
        success: false,
        code: "TOKEN_MISSING",
        message: "Access token is missing.",
      });
    }

    /* =================================================
       JWT CONFIGURATION
    ================================================= */

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      console.error(
        "JWT_SECRET is not configured."
      );

      return res.status(500).json({
        success: false,
        message:
          "Authentication configuration error.",
      });
    }

    /* =================================================
       VERIFY ACCESS TOKEN
    ================================================= */

    const decoded = jwt.verify(
      token,
      jwtSecret,
      {
        algorithms: ["HS256"],
      }
    );

    /* =================================================
       VALIDATE ACCESS TOKEN STRUCTURE

       Temporary email verification tokens
       cannot access protected application routes.
    ================================================= */

    if (
      !decoded ||
      typeof decoded !== "object" ||
      decoded.purpose !== undefined ||
      typeof decoded.id !== "string" ||
      !mongoose.isValidObjectId(decoded.id) ||
      typeof decoded.sessionId !== "string" ||
      !mongoose.isValidObjectId(decoded.sessionId) ||
      !Number.isInteger(decoded.tokenVersion)
    ) {
      return res.status(401).json({
        success: false,
        code: "TOKEN_INVALID",
        message: "Invalid access token.",
      });
    }

    /* =================================================
       FIND AUTHENTICATED USER
    ================================================= */

    const user = await User.findById(decoded.id)
      .select(
        "_id email emailVerified tokenVersion passwordChangedAt"
      )
      .lean();

    if (!user) {
      return res.status(401).json({
        success: false,
        code: "USER_NOT_FOUND",
        message:
          "User account no longer exists.",
      });
    }

    /* =================================================
       VALIDATE TOKEN VERSION
    ================================================= */

    if (
      decoded.tokenVersion !==
      (user.tokenVersion || 0)
    ) {
      return res.status(401).json({
        success: false,
        code: "SESSION_REVOKED",
        message:
          "Session invalidated. Please sign in again.",
      });
    }

    /* =================================================
       VALIDATE REFRESH SESSION
    ================================================= */

    const session =
      await RefreshSession.findOne({
        _id: decoded.sessionId,

        user: user._id,

        tokenVersion:
          user.tokenVersion || 0,

        revokedAt: null,

        expiresAt: {
          $gt: new Date(),
        },
      })
        .select("_id")
        .lean();

    if (!session) {
      return res.status(401).json({
        success: false,
        code: "SESSION_REVOKED",
        message:
          "Session expired or revoked. Please sign in again.",
      });
    }

    /* =================================================
       OWNER ACCOUNT VERIFICATION

       Reserved owner accounts must always
       have verified email ownership.
    ================================================= */

    if (
      isOwnerEmail(user.email) &&
      user.emailVerified !== true
    ) {
      return res.status(403).json({
        success: false,
        code: "OWNER_VERIFICATION_REQUIRED",
        message:
          "Please verify your owner account using Google sign-in.",
      });
    }

    /* =================================================
       EMAIL VERIFICATION ENFORCEMENT

       Enabled only when the environment
       configuration is set to true.
    ================================================= */

    if (
      isEmailVerificationEnabled() &&
      user.emailVerified !== true
    ) {
      return res.status(403).json({
        success: false,
        code: "EMAIL_VERIFICATION_REQUIRED",
        message:
          "Please verify your email address before continuing.",
      });
    }

    /* =================================================
       SERVER-SIDE OWNER PERMISSIONS
    ================================================= */

    const permissions =
      getUserPermissions(user);

    /* =================================================
       ATTACH AUTHENTICATED USER
    ================================================= */

    req.user = {
      ...permissions,

      id: String(user._id),

      email: user.email,

      emailVerified:
        user.emailVerified === true,

      sessionId: String(session._id),

      tokenVersion:
        user.tokenVersion || 0,
    };

    return next();

  } catch (error) {

    /* EXPIRED ACCESS TOKEN */

    if (
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        success: false,
        code: "TOKEN_EXPIRED",
        message:
          "Access token has expired.",
      });
    }

    /* INVALID ACCESS TOKEN */

    if (
      error.name === "JsonWebTokenError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        success: false,
        code: "TOKEN_INVALID",
        message:
          "Invalid access token.",
      });
    }

    /* UNEXPECTED AUTHENTICATION ERROR */

    console.error(
      "Authentication middleware error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message:
        "Authentication failed. Please try again.",
    });
  }
};

/* =====================================================
   EMAIL VERIFICATION MIDDLEWARE

   Used exclusively for:
   POST /api/auth/verify-email
   POST /api/auth/resend-otp

   Accepts temporary verification tokens only.
   Does not grant normal application access.
===================================================== */

export const protectEmailVerification = async (
  req,
  res,
  next
) => {
  try {

    /* =================================================
       CHECK FEATURE CONFIGURATION
    ================================================= */

    if (!isEmailVerificationEnabled()) {
      return res.status(503).json({
        success: false,
        code: "VERIFICATION_UNAVAILABLE",
        message:
          "Email verification is currently unavailable.",
      });
    }

    /* =================================================
       READ VERIFICATION TOKEN
    ================================================= */

    const authHeader =
      req.headers.authorization;

    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {
      return res.status(401).json({
        success: false,
        code: "VERIFICATION_TOKEN_MISSING",
        message:
          "Email verification session is required.",
      });
    }

    const token =
      authHeader.slice(7).trim();

    if (!token) {
      return res.status(401).json({
        success: false,
        code: "VERIFICATION_TOKEN_MISSING",
        message:
          "Verification token is missing.",
      });
    }

    /* =================================================
       EMAIL VERIFICATION SECRET

       Separate from the normal JWT secret.
    ================================================= */

    const verificationSecret =
      process.env.EMAIL_VERIFICATION_SECRET;

    if (
      !verificationSecret ||
      verificationSecret.length < 32
    ) {
      console.error(
        "EMAIL_VERIFICATION_SECRET is missing or invalid."
      );

      return res.status(500).json({
        success: false,
        code: "VERIFICATION_CONFIGURATION_ERROR",
        message:
          "Email verification configuration error.",
      });
    }

    /* =================================================
       VERIFY TEMPORARY TOKEN

       Issuer and audience must match the
       authentication controller configuration.
    ================================================= */

    const decoded = jwt.verify(
      token,
      verificationSecret,
      {
        algorithms: ["HS256"],

        issuer: "devfolio-ai",

        audience: "email-verification",
      }
    );

    /* =================================================
       VALIDATE TOKEN STRUCTURE
    ================================================= */

    if (
      !decoded ||
      typeof decoded !== "object" ||
      decoded.purpose !== "email-verification" ||
      typeof decoded.id !== "string" ||
      !mongoose.isValidObjectId(decoded.id) ||
      !Number.isInteger(decoded.tokenVersion) ||
      !Number.isFinite(decoded.exp)
    ) {
      return res.status(401).json({
        success: false,
        code: "VERIFICATION_TOKEN_INVALID",
        message:
          "Invalid email verification session.",
      });
    }

    /* =================================================
       FIND VERIFICATION ACCOUNT
    ================================================= */

    const user =
      await User.findById(decoded.id)
        .select(
          "_id name email emailVerified tokenVersion authProvider googleId"
        )
        .lean();

    if (!user) {
      return res.status(401).json({
        success: false,
        code: "USER_NOT_FOUND",
        message:
          "User account no longer exists.",
      });
    }

    /* =================================================
       VALIDATE VERIFICATION SESSION VERSION

       Password changes and successful verification
       invalidate previous verification tokens.
    ================================================= */

    if (
      decoded.tokenVersion !==
      (user.tokenVersion || 0)
    ) {
      return res.status(401).json({
        success: false,
        code: "VERIFICATION_SESSION_REVOKED",
        message:
          "Your verification session is no longer valid. Please sign in again.",
      });
    }

    /* =================================================
       PROTECT RESERVED OWNER ACCOUNTS
    ================================================= */

    if (isOwnerEmail(user.email)) {
      return res.status(403).json({
        success: false,
        code: "OWNER_VERIFICATION_REQUIRED",
        message:
          "Please verify your account using Google sign-in.",
      });
    }

    /* =================================================
       REJECT ALREADY VERIFIED ACCOUNTS
    ================================================= */

    if (user.emailVerified === true) {
      return res.status(409).json({
        success: false,
        code: "EMAIL_ALREADY_VERIFIED",
        message:
          "Your email is already verified. Please sign in.",
      });
    }

    /* =================================================
       GOOGLE ACCOUNT PROTECTION

       Google accounts use Google verification,
       not the local account OTP process.
    ================================================= */

    if (
      user.googleId ||
      user.authProvider === "google"
    ) {
      return res.status(403).json({
        success: false,
        code: "GOOGLE_SIGNIN_REQUIRED",
        message:
          "Please verify this account using Google sign-in.",
      });
    }

    /* =================================================
       ATTACH VERIFICATION USER

       Intentionally separate from req.user.
       This does not grant authenticated access.
    ================================================= */

    req.verificationUser = {
      id: String(user._id),

      name: user.name,

      email: user.email,

      tokenVersion:
        user.tokenVersion || 0,
    };

    return next();

  } catch (error) {

    /* EXPIRED VERIFICATION TOKEN */

    if (
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        success: false,
        code: "VERIFICATION_TOKEN_EXPIRED",
        message:
          "Your verification session has expired. Please sign in again.",
      });
    }

    /* INVALID VERIFICATION TOKEN */

    if (
      error.name === "JsonWebTokenError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        success: false,
        code: "VERIFICATION_TOKEN_INVALID",
        message:
          "Invalid verification session. Please sign in again.",
      });
    }

    /* UNEXPECTED VERIFICATION ERROR */

    console.error(
      "Email verification middleware error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message:
        "Email verification failed. Please try again.",
    });
  }
};

/* =====================================================
   PRIVATE DEVELOPMENT ACCESS

   Always use after protect.
   Only verified owner accounts can access
   unreleased features.
===================================================== */

export const requireOwner = (
  req,
  res,
  next
) => {
  if (
    req.user?.isOwner !== true ||
    req.user?.emailVerified !== true
  ) {
    return res.status(403).json({
      success: false,
      code: "FEATURE_UNAVAILABLE",
      message:
        "This feature will be available in a future release.",
    });
  }

  return next();
};

/* =====================================================
   DEFAULT EXPORT
===================================================== */

export default protect;
