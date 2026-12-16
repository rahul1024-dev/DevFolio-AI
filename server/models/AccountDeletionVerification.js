

import mongoose from "mongoose";

const accountDeletionVerificationSchema =
  new mongoose.Schema(
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        immutable: true,
      },

      sessionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "RefreshSession",
        required: true,
      },

      email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
      },

      tokenVersion: {
        type: Number,
        required: true,
        min: 0,
        validate: {
          validator: Number.isInteger,
          message: "Invalid token version.",
        },
      },

      purpose: {
        type: String,
        enum: ["account-deletion"],
        default: "account-deletion",
        required: true,
        immutable: true,
      },

      otpHash: {
        type: String,
        default: null,
        select: false,
      },

      otpExpiresAt: {
        type: Date,
        default: null,
      },

      otpAttempts: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },

      otpSentAt: {
        type: Date,
        default: null,
      },

      requestCount: {
        type: Number,
        default: 0,
        min: 0,
      },

      requestWindowStartedAt: {
        type: Date,
        default: null,
      },

      status: {
        type: String,
        enum: [
          "pending",
          "verified",
          "consumed",
          "revoked",
        ],
        default: "pending",
        required: true,
      },

      verifiedAt: {
        type: Date,
        default: null,
      },

      deletionTokenHash: {
        type: String,
        default: null,
        select: false,
      },

      deletionTokenExpiresAt: {
        type: Date,
        default: null,
      },

      consumedAt: {
        type: Date,
        default: null,
      },

      revokedAt: {
        type: Date,
        default: null,
      },

      expiresAt: {
        type: Date,
        required: true,
      },
    },
    {
      timestamps: true,
      versionKey: false,

      toJSON: {
        transform: (_document, result) => {
          delete result.otpHash;
          delete result.deletionTokenHash;

          return result;
        },
      },
    }
  );

/* UNIQUE ACCOUNT VERIFICATION INDEX */

accountDeletionVerificationSchema.index(
  { user: 1 },
  {
    unique: true,
    name: "unique_account_deletion_verification",
  }
);

/* SESSION STATUS INDEX */

accountDeletionVerificationSchema.index(
  {
    sessionId: 1,
    status: 1,
  },
  {
    name: "account_deletion_session_status",
  }
);

/* AUTOMATIC EXPIRATION INDEX */

accountDeletionVerificationSchema.index(
  { expiresAt: 1 },
  {
    expireAfterSeconds: 0,
    name: "account_deletion_verification_ttl",
  }
);

/* EXPORT MODEL */

const AccountDeletionVerification =
  mongoose.models.AccountDeletionVerification ||
  mongoose.model(
    "AccountDeletionVerification",
    accountDeletionVerificationSchema
  );

export default AccountDeletionVerification;
