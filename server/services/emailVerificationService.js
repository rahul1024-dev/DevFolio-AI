import crypto from "node:crypto";
import bcrypt from "bcrypt";

import User from "../models/User.js";
import { isOwnerEmail } from "../utils/ownerAccess.js";

/* =====================================================
   DEVFOLIO-AI
   EMAIL VERIFICATION CONFIGURATION
===================================================== */

export const OTP_CONFIG = Object.freeze({
  LENGTH: 6,
  EXPIRY_MS: 10 * 60 * 1000,
  RESEND_COOLDOWN_MS: 60 * 1000,
  MAX_ATTEMPTS: 5,
  MAX_REQUESTS: 5,
  REQUEST_WINDOW_MS: 60 * 60 * 1000,
});

export const PASSWORD_SETUP_CONFIG = Object.freeze({
  EXPIRY_MS: 5 * 60 * 1000,
  TOKEN_BYTES: 32,
});

const PASSWORD_CONFIG = Object.freeze({
  MIN_LENGTH: 8,
  MAX_BYTES: 72,
  HASH_ROUNDS: 10,
});

/* =====================================================
   PRIVATE VERIFICATION FIELDS
===================================================== */

const OTP_FIELDS = [
  "+emailVerificationOTPHash",
  "+emailVerificationOTPExpiresAt",
  "+emailVerificationOTPAttempts",
  "+emailVerificationOTPSentAt",
  "+emailVerificationOTPRequestCount",
  "+emailVerificationOTPRequestWindowAt",
  "+emailVerificationOTPVerifiedAt",
].join(" ");

const PASSWORD_SETUP_FIELDS = [
  "+passwordSetupTokenHash",
  "+passwordSetupTokenExpiresAt",
  "+passwordSetupTokenVersion",
].join(" ");

const VERIFICATION_FIELDS = [
  OTP_FIELDS,
  PASSWORD_SETUP_FIELDS,
].join(" ");

/* =====================================================
   SERVICE ERROR
===================================================== */

const createError = (
  message,
  code,
  status = 400,
  retryAfter = null
) => {
  const error = new Error(message);

  error.code = code;
  error.status = status;
  error.retryAfter = retryAfter;

  return error;
};

/* =====================================================
   EMAIL VERIFICATION SECRET
===================================================== */

const getOTPSecret = () => {
  const secret =
    process.env.EMAIL_VERIFICATION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "EMAIL_VERIFICATION_SECRET must contain at least 32 characters."
    );
  }

  return secret;
};

/* =====================================================
   GENERATE SECURE OTP
===================================================== */

const generateOTP = () => {
  return crypto
    .randomInt(0, 1000000)
    .toString()
    .padStart(OTP_CONFIG.LENGTH, "0");
};

/* =====================================================
   HASH OTP
===================================================== */

const hashOTP = (
  userId,
  email,
  tokenVersion,
  otp
) => {
  return crypto
    .createHmac("sha256", getOTPSecret())
    .update(
      JSON.stringify([
        "email-verification",
        String(userId),
        email,
        tokenVersion,
        otp,
      ])
    )
    .digest("hex");
};

/* =====================================================
   GENERATE PASSWORD SETUP TOKEN
===================================================== */

const generatePasswordSetupToken = () => {
  return crypto
    .randomBytes(
      PASSWORD_SETUP_CONFIG.TOKEN_BYTES
    )
    .toString("hex");
};

/* =====================================================
   HASH PASSWORD SETUP TOKEN
===================================================== */

const hashPasswordSetupToken = (
  userId,
  email,
  tokenVersion,
  token
) => {
  return crypto
    .createHmac("sha256", getOTPSecret())
    .update(
      JSON.stringify([
        "password-setup",
        String(userId),
        email,
        tokenVersion,
        token,
      ])
    )
    .digest("hex");
};

/* =====================================================
   SECURE HASH COMPARISON
===================================================== */

const compareHashes = (first, second) => {
  if (
    typeof first !== "string" ||
    typeof second !== "string" ||
    !/^[a-f0-9]{64}$/i.test(first) ||
    !/^[a-f0-9]{64}$/i.test(second)
  ) {
    return false;
  }

  return crypto.timingSafeEqual(
    Buffer.from(first, "hex"),
    Buffer.from(second, "hex")
  );
};

/* =====================================================
   VALIDATE VERIFICATION USER
===================================================== */

const validateVerificationUser = (
  user,
  expectedTokenVersion
) => {
  if (!user) {
    throw createError(
      "Account not found.",
      "USER_NOT_FOUND",
      404
    );
  }

  /* OWNER ACCOUNTS MUST USE GOOGLE */

  if (isOwnerEmail(user.email)) {
    throw createError(
      "Please verify your account using Google sign-in.",
      "OWNER_VERIFICATION_REQUIRED",
      403
    );
  }

  /* VALIDATE SESSION VERSION */

  if (
    !Number.isInteger(expectedTokenVersion) ||
    expectedTokenVersion !==
      (user.tokenVersion || 0)
  ) {
    throw createError(
      "Verification session is no longer valid. Please sign in again.",
      "VERIFICATION_SESSION_REVOKED",
      401
    );
  }

  /* PREVENT REPEATED VERIFICATION */

  if (user.emailVerified === true) {
    throw createError(
      "Your email is already verified. Please sign in.",
      "EMAIL_ALREADY_VERIFIED",
      409
    );
  }

  /* LOCAL ACCOUNTS ONLY */

  if (
    user.googleId ||
    user.authProvider === "google" ||
    user.authProvider === "both"
  ) {
    throw createError(
      "Please verify this account using Google sign-in.",
      "GOOGLE_SIGNIN_REQUIRED",
      403
    );
  }
};

/* =====================================================
   BASE ATOMIC ACCOUNT FILTER
===================================================== */

const createAccountFilter = (
  user,
  expectedTokenVersion
) => ({
  _id: user._id,

  email: user.email,

  emailVerified: {
    $ne: true,
  },

  tokenVersion: expectedTokenVersion,

  googleId: {
    $in: [null, ""],
  },

  authProvider: {
    $nin: ["google", "both"],
  },
});

/* =====================================================
   VALIDATE NEW PASSWORD
===================================================== */

const validateNewPassword = (password) => {
  if (
    typeof password !== "string" ||
    password.length <
      PASSWORD_CONFIG.MIN_LENGTH ||
    !password.trim()
  ) {
    throw createError(
      "Your new password must contain at least 8 characters.",
      "INVALID_NEW_PASSWORD"
    );
  }

  if (
    Buffer.byteLength(password, "utf8") >
    PASSWORD_CONFIG.MAX_BYTES
  ) {
    throw createError(
      "Your new password must not exceed 72 UTF-8 bytes.",
      "INVALID_NEW_PASSWORD"
    );
  }
};

/* =====================================================
   STEP 1A
   CREATE EMAIL VERIFICATION OTP
===================================================== */

export const createEmailVerificationOTP = async (
  userId,
  expectedTokenVersion
) => {
  const user = await User.findById(userId)
    .select(VERIFICATION_FIELDS);

  validateVerificationUser(
    user,
    expectedTokenVersion
  );

  const now = new Date();
  const nowMs = now.getTime();

  /* =================================================
     CHECK ACTIVE PASSWORD SETUP SESSION
  ================================================= */

  if (
    user.passwordSetupTokenHash &&
    user.passwordSetupTokenVersion ===
      expectedTokenVersion &&
    user.passwordSetupTokenExpiresAt &&
    new Date(
      user.passwordSetupTokenExpiresAt
    ).getTime() > nowMs
  ) {
    const retryAfter = Math.max(
      1,
      Math.ceil(
        (
          new Date(
            user.passwordSetupTokenExpiresAt
          ).getTime() - nowMs
        ) / 1000
      )
    );

    throw createError(
      "Password setup is already in progress. Complete it or wait until the session expires.",
      "PASSWORD_SETUP_IN_PROGRESS",
      409,
      retryAfter
    );
  }

  /* =================================================
     CHECK RESEND COOLDOWN
  ================================================= */

  const lastSentAt =
    user.emailVerificationOTPSentAt
      ? new Date(
          user.emailVerificationOTPSentAt
        ).getTime()
      : 0;

  const elapsed = nowMs - lastSentAt;

  if (
    lastSentAt &&
    elapsed < OTP_CONFIG.RESEND_COOLDOWN_MS
  ) {
    const retryAfter = Math.ceil(
      (
        OTP_CONFIG.RESEND_COOLDOWN_MS -
        elapsed
      ) / 1000
    );

    throw createError(
      `Please wait ${retryAfter} seconds before requesting another OTP.`,
      "OTP_RESEND_COOLDOWN",
      429,
      retryAfter
    );
  }

  /* =================================================
     CHECK HOURLY REQUEST LIMIT
  ================================================= */

  let requestCount =
    user.emailVerificationOTPRequestCount || 0;

  let requestWindowAt =
    user.emailVerificationOTPRequestWindowAt;

  const windowStartedAt = requestWindowAt
    ? new Date(requestWindowAt).getTime()
    : 0;

  if (
    !windowStartedAt ||
    nowMs - windowStartedAt >=
      OTP_CONFIG.REQUEST_WINDOW_MS
  ) {
    requestCount = 0;
    requestWindowAt = now;
  }

  if (
    requestCount >= OTP_CONFIG.MAX_REQUESTS
  ) {
    const retryAfter = Math.max(
      1,
      Math.ceil(
        (
          OTP_CONFIG.REQUEST_WINDOW_MS -
          (nowMs - windowStartedAt)
        ) / 1000
      )
    );

    throw createError(
      "Too many verification requests. Please try again later.",
      "OTP_REQUEST_LIMIT",
      429,
      retryAfter
    );
  }

  /* =================================================
     GENERATE AND HASH OTP
  ================================================= */

  const otp = generateOTP();

  const otpHash = hashOTP(
    user._id,
    user.email,
    expectedTokenVersion,
    otp
  );

  const expiresAt = new Date(
    nowMs + OTP_CONFIG.EXPIRY_MS
  );

  /* =================================================
     ATOMIC DATABASE UPDATE

     Prevent concurrent requests from overwriting
     an active password setup session.
  ================================================= */

  const updatedUser =
    await User.findOneAndUpdate(
      {
        ...createAccountFilter(
          user,
          expectedTokenVersion
        ),

        emailVerificationOTPSentAt:
          user.emailVerificationOTPSentAt ||
          null,

        emailVerificationOTPRequestWindowAt:
          user.emailVerificationOTPRequestWindowAt ||
          null,

        passwordSetupTokenHash:
          user.passwordSetupTokenHash ||
          null,
      },
      {
        $set: {
          emailVerificationOTPHash:
            otpHash,

          emailVerificationOTPExpiresAt:
            expiresAt,

          emailVerificationOTPAttempts:
            0,

          emailVerificationOTPSentAt:
            now,

          emailVerificationOTPRequestCount:
            requestCount + 1,

          emailVerificationOTPRequestWindowAt:
            requestWindowAt,

          /* CLEAR PREVIOUS SETUP SESSION */

          emailVerificationOTPVerifiedAt:
            null,

          passwordSetupTokenHash:
            null,

          passwordSetupTokenExpiresAt:
            null,

          passwordSetupTokenVersion:
            null,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

  if (!updatedUser) {
    throw createError(
      "Your verification request has changed. Please try again.",
      "OTP_REQUEST_CONFLICT",
      409
    );
  }

  /* INTERNAL RESPONSE FOR EMAIL DELIVERY ONLY */

  return {
    userId: String(updatedUser._id),

    name: updatedUser.name,

    email: updatedUser.email,

    otp,

    expiresAt,

    expiresIn:
      OTP_CONFIG.EXPIRY_MS / 1000,

    resendAfter:
      OTP_CONFIG.RESEND_COOLDOWN_MS / 1000,
  };
};

/* =====================================================
   STEP 1B
   VERIFY EMAIL OTP

   This function validates the OTP only.

   It does NOT:
   - Change the user's password
   - Mark the account as fully verified
   - Create an authentication session
===================================================== */

export const verifyEmailVerificationOTP = async (
  userId,
  submittedOTP,
  expectedTokenVersion
) => {
  /* VALIDATE OTP FORMAT */

  if (
    typeof submittedOTP !== "string" ||
    !/^\d{6}$/.test(submittedOTP)
  ) {
    throw createError(
      "Enter a valid six-digit verification code.",
      "INVALID_OTP_FORMAT"
    );
  }

  /* FIND USER */

  const user = await User.findById(userId)
    .select(VERIFICATION_FIELDS);

  validateVerificationUser(
    user,
    expectedTokenVersion
  );

  /* CHECK ACTIVE OTP */

  if (
    !user.emailVerificationOTPHash ||
    !user.emailVerificationOTPExpiresAt
  ) {
    throw createError(
      "Please request a verification code first.",
      "OTP_NOT_FOUND"
    );
  }

  /* CHECK EXPIRATION */

  if (
    new Date(
      user.emailVerificationOTPExpiresAt
    ).getTime() <= Date.now()
  ) {
    throw createError(
      "Your verification code has expired. Request a new code.",
      "OTP_EXPIRED"
    );
  }

  /* CHECK ATTEMPTS */

  const attempts =
    user.emailVerificationOTPAttempts || 0;

  if (
    attempts >= OTP_CONFIG.MAX_ATTEMPTS
  ) {
    throw createError(
      "Too many incorrect attempts. Request a new verification code.",
      "OTP_ATTEMPTS_EXCEEDED",
      429
    );
  }

  /* =================================================
     HASH AND COMPARE OTP
  ================================================= */

  const submittedHash = hashOTP(
    user._id,
    user.email,
    expectedTokenVersion,
    submittedOTP
  );

  const isCorrect = compareHashes(
    submittedHash,
    user.emailVerificationOTPHash
  );

  /* =================================================
     ACTIVE OTP FILTER
  ================================================= */

  const activeOTPFilter = {
    ...createAccountFilter(
      user,
      expectedTokenVersion
    ),

    emailVerificationOTPHash:
      user.emailVerificationOTPHash,

    emailVerificationOTPSentAt:
      user.emailVerificationOTPSentAt,

    emailVerificationOTPExpiresAt: {
      $gt: new Date(),
    },

    emailVerificationOTPAttempts: {
      $lt: OTP_CONFIG.MAX_ATTEMPTS,
    },
  };

  /* =================================================
     INCORRECT OTP

     Increment the failed attempt count atomically.
     Never generate a password setup token.
  ================================================= */

  if (!isCorrect) {
    const updatedUser =
      await User.findOneAndUpdate(
        activeOTPFilter,
        {
          $inc: {
            emailVerificationOTPAttempts: 1,
          },
        },
        {
          new: true,
          runValidators: true,
        }
      ).select(OTP_FIELDS);

    if (!updatedUser) {
      throw createError(
        "This verification code is no longer available.",
        "OTP_UNAVAILABLE",
        409
      );
    }

    const remainingAttempts = Math.max(
      0,
      OTP_CONFIG.MAX_ATTEMPTS -
        updatedUser.emailVerificationOTPAttempts
    );

    if (remainingAttempts === 0) {
      const error = createError(
        "Too many incorrect attempts. Request a new verification code.",
        "OTP_ATTEMPTS_EXCEEDED",
        429
      );

      error.remainingAttempts = 0;

      throw error;
    }

    const error = createError(
      `Incorrect verification code. ${remainingAttempts} attempts remaining.`,
      "OTP_INCORRECT"
    );

    error.remainingAttempts =
      remainingAttempts;

    throw error;
  }

  /* =================================================
     CORRECT OTP

     Generate a secure, single-use password
     setup token.
  ================================================= */

  const passwordSetupToken =
    generatePasswordSetupToken();

  const passwordSetupTokenHash =
    hashPasswordSetupToken(
      user._id,
      user.email,
      expectedTokenVersion,
      passwordSetupToken
    );

  const verifiedAt = new Date();

  const passwordSetupTokenExpiresAt =
    new Date(
      verifiedAt.getTime() +
        PASSWORD_SETUP_CONFIG.EXPIRY_MS
    );

  /* =================================================
     CONSUME OTP ATOMICALLY

     Only one concurrent verification request
     can successfully consume the OTP.
  ================================================= */

  const updatedUser =
    await User.findOneAndUpdate(
      {
        ...activeOTPFilter,

        emailVerificationOTPExpiresAt: {
          $gt: verifiedAt,
        },
      },
      {
        $set: {
          /* RECORD OTP VERIFICATION */

          emailVerificationOTPVerifiedAt:
            verifiedAt,

          /* CONSUME OTP */

          emailVerificationOTPHash:
            null,

          emailVerificationOTPExpiresAt:
            null,

          emailVerificationOTPAttempts:
            0,

          /* STORE HASHED PASSWORD SETUP TOKEN */

          passwordSetupTokenHash,

          passwordSetupTokenExpiresAt,

          passwordSetupTokenVersion:
            expectedTokenVersion,

          /* CLEAR PREVIOUS PASSWORD RESET LINKS */

          passwordResetTokenHash:
            null,

          passwordResetExpiresAt:
            null,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

  if (!updatedUser) {
    throw createError(
      "This verification code has expired or has already been used.",
      "OTP_UNAVAILABLE",
      409
    );
  }

  /* =================================================
     OTP VERIFICATION SUCCESS

     Return the temporary token only to the
     successful OTP verification request.
  ================================================= */

  return {
    success: true,

    otpVerified: true,

    emailVerified: false,

    requiresPasswordSetup: true,

    passwordSetupToken,

    expiresIn:
      PASSWORD_SETUP_CONFIG.EXPIRY_MS /
      1000,
  };
};

/* =====================================================
   STEP 2
   COMPLETE EMAIL VERIFICATION AND SET PASSWORD
===================================================== */

export const completeEmailVerification = async (
  userId,
  submittedSetupToken,
  expectedTokenVersion,
  newPassword,
  confirmPassword
) => {
  /* =================================================
     VALIDATE SETUP TOKEN FORMAT
  ================================================= */

  if (
    typeof submittedSetupToken !== "string" ||
    !/^[a-f0-9]{64}$/.test(
      submittedSetupToken
    )
  ) {
    throw createError(
      "Invalid password setup session. Verify your email again.",
      "PASSWORD_SETUP_TOKEN_INVALID",
      401
    );
  }

  /* =================================================
     VALIDATE NEW PASSWORD
  ================================================= */

  validateNewPassword(newPassword);

  if (
    typeof confirmPassword !== "string" ||
    newPassword !== confirmPassword
  ) {
    throw createError(
      "Passwords do not match.",
      "PASSWORD_MISMATCH"
    );
  }

  /* =================================================
     FIND USER AND PRIVATE FIELDS
  ================================================= */

  const user = await User.findById(userId)
    .select(
      `${VERIFICATION_FIELDS} +password`
    );

  validateVerificationUser(
    user,
    expectedTokenVersion
  );

  /* =================================================
     ENSURE OTP WAS VERIFIED
  ================================================= */

  if (
    !user.emailVerificationOTPVerifiedAt ||
    !user.passwordSetupTokenHash ||
    !user.passwordSetupTokenExpiresAt
  ) {
    throw createError(
      "Please verify your email before creating a new password.",
      "OTP_VERIFICATION_REQUIRED",
      403
    );
  }

  /* =================================================
     VALIDATE SETUP TOKEN VERSION
  ================================================= */

  if (
    user.passwordSetupTokenVersion !==
    expectedTokenVersion
  ) {
    throw createError(
      "Your password setup session is no longer valid.",
      "PASSWORD_SETUP_SESSION_REVOKED",
      401
    );
  }

  /* =================================================
     CHECK SETUP TOKEN EXPIRATION
  ================================================= */

  if (
    new Date(
      user.passwordSetupTokenExpiresAt
    ).getTime() <= Date.now()
  ) {
    throw createError(
      "Your password setup session has expired. Verify your email again.",
      "PASSWORD_SETUP_TOKEN_EXPIRED",
      401
    );
  }

  /* =================================================
     HASH AND COMPARE SETUP TOKEN
  ================================================= */

  const submittedSetupTokenHash =
    hashPasswordSetupToken(
      user._id,
      user.email,
      expectedTokenVersion,
      submittedSetupToken
    );

  const validSetupToken = compareHashes(
    submittedSetupTokenHash,
    user.passwordSetupTokenHash
  );

  if (!validSetupToken) {
    throw createError(
      "Invalid password setup session.",
      "PASSWORD_SETUP_TOKEN_INVALID",
      401
    );
  }

  /* =================================================
     PREVENT REUSE OF ORIGINAL PASSWORD

     Password comparison is performed only after
     the setup token has been validated.
  ================================================= */

  if (user.password) {
    const isSamePassword =
      await bcrypt.compare(
        newPassword,
        user.password
      );

    if (isSamePassword) {
      throw createError(
        "For your security, choose a password different from your previous password.",
        "PASSWORD_REUSE_NOT_ALLOWED"
      );
    }
  }

  /* =================================================
     HASH NEW PASSWORD
  ================================================= */

  const hashedPassword =
    await bcrypt.hash(
      newPassword,
      PASSWORD_CONFIG.HASH_ROUNDS
    );

  const verifiedAt = new Date();

  /* =================================================
     FINAL ATOMIC VERIFICATION FILTER

     Recheck:
     - Account status
     - Session version
     - Existing password
     - Setup token hash
     - Setup token expiry
     - Previous OTP verification
  ================================================= */

  const finalVerificationFilter = {
    ...createAccountFilter(
      user,
      expectedTokenVersion
    ),

    password: user.password ?? null,

    emailVerificationOTPVerifiedAt:
      user.emailVerificationOTPVerifiedAt,

    passwordSetupTokenHash:
      submittedSetupTokenHash,

    passwordSetupTokenVersion:
      expectedTokenVersion,

    passwordSetupTokenExpiresAt: {
      $gt: verifiedAt,
    },
  };

  /* =================================================
     COMPLETE ACCOUNT VERIFICATION
  ================================================= */

  const verifiedUser =
    await User.findOneAndUpdate(
      finalVerificationFilter,
      {
        $set: {
          /* VERIFY EMAIL */

          emailVerified: true,

          emailVerifiedAt: verifiedAt,

          /* UPDATE PASSWORD */

          password: hashedPassword,

          passwordChangedAt: verifiedAt,

          authProvider: "local",

          /* CLEAR OTP DATA */

          emailVerificationOTPHash:
            null,

          emailVerificationOTPExpiresAt:
            null,

          emailVerificationOTPAttempts:
            0,

          emailVerificationOTPSentAt:
            null,

          emailVerificationOTPRequestCount:
            0,

          emailVerificationOTPRequestWindowAt:
            null,

          emailVerificationOTPVerifiedAt:
            null,

          /* CONSUME PASSWORD SETUP TOKEN */

          passwordSetupTokenHash:
            null,

          passwordSetupTokenExpiresAt:
            null,

          passwordSetupTokenVersion:
            null,

          /* INVALIDATE PASSWORD RESET LINKS */

          passwordResetTokenHash:
            null,

          passwordResetExpiresAt:
            null,
        },

        /* INVALIDATE PREVIOUS AUTH SESSIONS */

        $inc: {
          tokenVersion: 1,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

  if (!verifiedUser) {
    throw createError(
      "Your password setup session has expired or changed. Please sign in again.",
      "PASSWORD_SETUP_UNAVAILABLE",
      409
    );
  }

  /* =================================================
     FINAL SUCCESS RESPONSE
  ================================================= */

  return {
    success: true,

    otpVerified: true,

    emailVerified: true,

    emailVerifiedAt:
      verifiedUser.emailVerifiedAt,

    passwordUpdated: true,

    requiresPasswordSetup: false,

    requiresLogin: true,
  };
};