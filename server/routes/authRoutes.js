
import express from "express";
import rateLimit from "express-rate-limit";

import {
  signup,
  login,
  googleLogin,
  setPassword,
  changePassword,
  forgotPassword,
  resetPassword,
  deleteAccount,
  refreshToken,
  logout,
  getCurrentUser,
  verifyEmail,
  completeEmailPasswordSetup,
  resendVerificationOTP,
  requestAccountDeletionOTP,
  verifyDeletionOTP,
} from "../controllers/authController.js";

import {
  protect,
  protectEmailVerification,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/* =====================================================
   EMAIL VERIFICATION RATE LIMITING
===================================================== */

const verifyEmailLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,

  handler: (req, res) => {
    res.set("Cache-Control", "no-store");

    return res.status(429).json({
      success: false,
      code: "VERIFICATION_RATE_LIMIT",
      message:
        "Too many verification attempts. Please try again later.",
    });
  },
});

/* =====================================================
   PASSWORD SETUP RATE LIMITING
===================================================== */

const passwordSetupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,

  handler: (req, res) => {
    res.set("Cache-Control", "no-store");

    return res.status(429).json({
      success: false,
      code: "PASSWORD_SETUP_RATE_LIMIT",
      message:
        "Too many password setup attempts. Please try again later.",
    });
  },
});

/* =====================================================
   RESEND EMAIL VERIFICATION OTP RATE LIMITING
===================================================== */

const resendOTPLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,

  handler: (req, res) => {
    res.set("Cache-Control", "no-store");

    return res.status(429).json({
      success: false,
      code: "OTP_RESEND_RATE_LIMIT",
      message:
        "Too many verification code requests. Please try again later.",
    });
  },
});

/* =====================================================
   ACCOUNT DELETION OTP REQUEST RATE LIMITING
===================================================== */

const requestDeletionOTPLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,

  keyGenerator: (req) => {
    return `deletion-otp-request:${req.user.id}`;
  },

  handler: (req, res) => {
    res.set("Cache-Control", "no-store");

    return res.status(429).json({
      success: false,
      code: "DELETION_OTP_REQUEST_LIMIT",
      message:
        "Too many account deletion code requests. Please try again later.",
    });
  },
});

/* =====================================================
   ACCOUNT DELETION OTP VERIFICATION RATE LIMITING
===================================================== */

const verifyDeletionOTPLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,

  keyGenerator: (req) => {
    return `deletion-otp-verify:${req.user.id}`;
  },

  handler: (req, res) => {
    res.set("Cache-Control", "no-store");

    return res.status(429).json({
      success: false,
      code: "DELETION_OTP_VERIFY_RATE_LIMIT",
      message:
        "Too many deletion verification attempts. Please try again later.",
    });
  },
});

/* =====================================================
   PERMANENT ACCOUNT DELETION RATE LIMITING
===================================================== */

const deleteAccountLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,

  keyGenerator: (req) => {
    return `delete-account:${req.user.id}`;
  },

  handler: (req, res) => {
    res.set("Cache-Control", "no-store");

    return res.status(429).json({
      success: false,
      code: "ACCOUNT_DELETION_RATE_LIMIT",
      message:
        "Too many account deletion attempts. Please try again later.",
    });
  },
});

/* =====================================================
   PREVENT CACHING OF SENSITIVE RESPONSES
===================================================== */

const preventCaching = (req, res, next) => {
  res.set("Cache-Control", "no-store");

  return next();
};

/* =====================================================
   REQUIRE VERIFIED EMAIL
===================================================== */

const requireVerifiedEmail = (req, res, next) => {
  if (req.user?.emailVerified !== true) {
    return res.status(403).json({
      success: false,
      code: "EMAIL_VERIFICATION_REQUIRED",
      message:
        "Please verify your email address before requesting account deletion.",
    });
  }

  return next();
};

/* =====================================================
   GLOBAL ACCOUNT DELETION AVAILABILITY

   - Disabled by default
   - No hardcoded user IDs
   - Supports development and production
   - Authentication and OTP remain mandatory
===================================================== */

const requireAccountDeletionEnabled = (
  req,
  res,
  next
) => {
  const deletionEnabled =
    process.env.ACCOUNT_DELETION_ENABLED === "true";

  if (!deletionEnabled) {
    return res.status(503).json({
      success: false,
      code: "ACCOUNT_DELETION_UNAVAILABLE",
      message:
        "Account deletion is temporarily unavailable.",
    });
  }

  return next();
};

/* =====================================================
   VALIDATE ACCOUNT DELETION OTP
===================================================== */

const validateDeletionOTP = (req, res, next) => {
  const { otp } = req.body || {};

  if (
    typeof otp !== "string" ||
    !/^\d{6}$/.test(otp)
  ) {
    return res.status(400).json({
      success: false,
      code: "INVALID_DELETION_OTP",
      message:
        "Enter a valid six-digit verification code.",
    });
  }

  return next();
};

/* =====================================================
   VALIDATE PERMANENT ACCOUNT DELETION REQUEST
===================================================== */

const validateAccountDeletion = (req, res, next) => {
  const {
    confirmation,
    deletionToken,
  } = req.body || {};

  /* REQUIRE EXPLICIT CONFIRMATION */

  if (confirmation !== "DELETE") {
    return res.status(400).json({
      success: false,
      code: "DELETION_CONFIRMATION_REQUIRED",
      message:
        "Type DELETE to confirm permanent account deletion.",
    });
  }

  /* VALIDATE DELETION AUTHORIZATION TOKEN */

  if (
    typeof deletionToken !== "string" ||
    !/^[a-f0-9]{64}$/.test(deletionToken)
  ) {
    return res.status(400).json({
      success: false,
      code: "INVALID_DELETION_TOKEN",
      message:
        "Account deletion verification is required. Please verify your email OTP.",
    });
  }

  return next();
};

/* =====================================================
   PUBLIC AUTHENTICATION ROUTES
===================================================== */

router.post(
  "/signup",
  signup
);

router.post(
  "/login",
  login
);

router.post(
  "/google",
  googleLogin
);

/* =====================================================
   EMAIL VERIFICATION ROUTES
===================================================== */

router.post(
  "/verify-email",
  verifyEmailLimiter,
  protectEmailVerification,
  verifyEmail
);

router.post(
  "/complete-verification",
  passwordSetupLimiter,
  protectEmailVerification,
  completeEmailPasswordSetup
);

router.post(
  "/resend-otp",
  resendOTPLimiter,
  protectEmailVerification,
  resendVerificationOTP
);

/* =====================================================
   SESSION MANAGEMENT
===================================================== */

router.post(
  "/refresh",
  refreshToken
);

router.post(
  "/logout",
  logout
);

router.get(
  "/me",
  protect,
  getCurrentUser
);

/* =====================================================
   PASSWORD MANAGEMENT
===================================================== */

router.put(
  "/set-password",
  protect,
  setPassword
);

router.put(
  "/change-password",
  protect,
  changePassword
);

router.post(
  "/forgot-password",
  forgotPassword
);

router.post(
  "/reset-password",
  resetPassword
);

/* =====================================================
   STEP 1 — REQUEST ACCOUNT DELETION OTP
===================================================== */

router.post(
  "/delete-account/request-otp",
  preventCaching,
  protect,
  requireVerifiedEmail,
  requireAccountDeletionEnabled,
  requestDeletionOTPLimiter,
  requestAccountDeletionOTP
);

/* =====================================================
   STEP 2 — VERIFY ACCOUNT DELETION OTP
===================================================== */

router.post(
  "/delete-account/verify-otp",
  preventCaching,
  protect,
  requireVerifiedEmail,
  requireAccountDeletionEnabled,
  verifyDeletionOTPLimiter,
  validateDeletionOTP,
  verifyDeletionOTP
);

/* =====================================================
   STEP 3 — PERMANENT ACCOUNT DELETION
===================================================== */

router.delete(
  "/delete-account",
  preventCaching,
  protect,
  requireVerifiedEmail,
  requireAccountDeletionEnabled,
  deleteAccountLimiter,
  validateAccountDeletion,
  deleteAccount
);

/* =====================================================
   EXPORT ROUTER
===================================================== */

export default router;

