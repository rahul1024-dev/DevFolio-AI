import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    /* =============================================
       BASIC USER INFORMATION
    ============================================= */

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    emailVerified: {
      type: Boolean,
      default: false,
    },

    emailVerifiedAt: {
      type: Date,
      default: null,
    },

    /* =============================================
       AUTHENTICATION
    ============================================= */

    password: {
      type: String,
      required: false,
      default: null,
    },

    authProvider: {
      type: String,
      enum: ["local", "google", "both"],
      default: "local",
    },

    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },

    /* =============================================
       EMAIL OTP VERIFICATION
    ============================================= */

    emailVerificationOTPHash: {
      type: String,
      default: null,
      select: false,
    },

    emailVerificationOTPExpiresAt: {
      type: Date,
      default: null,
      select: false,
    },

    emailVerificationOTPAttempts: {
      type: Number,
      default: 0,
      min: 0,
      select: false,
    },

    emailVerificationOTPSentAt: {
      type: Date,
      default: null,
      select: false,
    },

    emailVerificationOTPRequestCount: {
      type: Number,
      default: 0,
      min: 0,
      select: false,
    },

    emailVerificationOTPRequestWindowAt: {
      type: Date,
      default: null,
      select: false,
    },

    /* =============================================
       OTP VERIFICATION COMPLETION
    ============================================= */

    emailVerificationOTPVerifiedAt: {
      type: Date,
      default: null,
      select: false,
    },

    /* =============================================
       SECURE PASSWORD SETUP

       Generated only after successful OTP validation.
       Raw setup tokens must never be stored.
    ============================================= */

    passwordSetupTokenHash: {
      type: String,
      default: null,
      select: false,
    },

    passwordSetupTokenExpiresAt: {
      type: Date,
      default: null,
      select: false,
    },

    passwordSetupTokenVersion: {
      type: Number,
      default: null,
      min: 0,
      select: false,
    },

    /* =============================================
       PASSWORD RESET
    ============================================= */

    passwordResetTokenHash: {
      type: String,
      default: null,
    },

    passwordResetExpiresAt: {
      type: Date,
      default: null,
    },

    passwordChangedAt: {
      type: Date,
      default: null,
    },

    /* =============================================
       SESSION SECURITY
    ============================================= */

    tokenVersion: {
      type: Number,
      default: 0,
      min: 0,
    },

    /* =============================================
       LEGAL ACCEPTANCE
    ============================================= */

    termsAcceptedAt: {
      type: Date,
      default: null,
    },

    termsVersion: {
      type: String,
      trim: true,
      default: null,
    },

    privacyAcknowledgedAt: {
      type: Date,
      default: null,
    },

    privacyPolicyVersion: {
      type: String,
      trim: true,
      default: null,
    },

    legalAcceptanceMethod: {
      type: String,
      enum: ["local", "google", null],
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

/* =============================================
   USER MODEL
============================================= */

const User = mongoose.model("User", userSchema);

export default User;
