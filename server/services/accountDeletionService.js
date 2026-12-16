
import crypto from "node:crypto";
import mongoose from "mongoose";

import User from "../models/User.js";
import RefreshSession from "../models/RefreshSession.js";

import AccountDeletionVerification from
  "../models/AccountDeletionVerification.js";

/* =====================================================
   ACCOUNT DELETION CONFIGURATION
===================================================== */

export const ACCOUNT_DELETION_CONFIG = Object.freeze({
  OTP_LENGTH: 6,
  OTP_EXPIRY_MS: 5 * 60 * 1000,
  TOKEN_EXPIRY_MS: 5 * 60 * 1000,
  RESEND_COOLDOWN_MS: 60 * 1000,
  MAX_ATTEMPTS: 5,
  MAX_REQUESTS: 5,
  REQUEST_WINDOW_MS: 60 * 60 * 1000,
  TOKEN_BYTES: 32,
});

/* =====================================================
   SECURITY ERROR
===================================================== */

function createError(
  status,
  code,
  message,
  details = {}
) {
  return Object.assign(new Error(message), {
    status,
    code,
    ...details,
  });
}

/* =====================================================
   SECURE HASHING
===================================================== */

function getSecret() {
  const secret =
    process.env.ACCOUNT_DELETION_SECRET;

  if (
    typeof secret !== "string" ||
    !/^[a-fA-F0-9]{64}$/.test(secret)
  ) {
    throw createError(
      503,
      "DELETION_VERIFICATION_UNAVAILABLE",
      "Account deletion verification is unavailable."
    );
  }

  return Buffer.from(secret, "hex");
}

function createHash(
  purpose,
  authUser,
  email,
  value
) {
  return crypto
    .createHmac("sha256", getSecret())
    .update(
      JSON.stringify([
        "devfolio-ai",
        "account-deletion",
        purpose,
        String(authUser.id),
        String(authUser.sessionId),
        authUser.tokenVersion,
        email,
        value,
      ])
    )
    .digest("hex");
}

function secureCompare(first, second) {
  if (
    typeof first !== "string" ||
    typeof second !== "string" ||
    !/^[a-f0-9]{64}$/.test(first) ||
    !/^[a-f0-9]{64}$/.test(second)
  ) {
    return false;
  }

  return crypto.timingSafeEqual(
    Buffer.from(first, "hex"),
    Buffer.from(second, "hex")
  );
}

/* =====================================================
   VALIDATE AUTHENTICATED SESSION
===================================================== */

async function validateSession(
  authUser,
  session = null
) {
  if (
    !mongoose.isValidObjectId(authUser?.id) ||
    !mongoose.isValidObjectId(
      authUser?.sessionId
    ) ||
    !Number.isInteger(authUser?.tokenVersion) ||
    authUser.tokenVersion < 0
  ) {
    throw createError(
      401,
      "SESSION_REVOKED",
      "Please sign in again."
    );
  }

  const userQuery = User.findOne({
    _id: authUser.id,
    tokenVersion: authUser.tokenVersion,
    emailVerified: true,
  }).select(
    "_id name email emailVerified googleId authProvider tokenVersion"
  );

  if (session) {
    userQuery.session(session);
  }

  const user = await userQuery;

  if (!user) {
    throw createError(
      401,
      "SESSION_REVOKED",
      "Your account is unavailable or unverified."
    );
  }

  const sessionQuery = RefreshSession.exists({
    _id: authUser.sessionId,
    user: authUser.id,
    tokenVersion: authUser.tokenVersion,
    revokedAt: null,
    expiresAt: {
      $gt: new Date(),
    },
  });

  if (session) {
    sessionQuery.session(session);
  }

  const activeSession = await sessionQuery;

  if (!activeSession) {
    throw createError(
      401,
      "SESSION_REVOKED",
      "Your session has expired."
    );
  }

  return user;
}

/* =====================================================
   ACCOUNT WRITE FENCE
===================================================== */

async function acquireWriteFence(
  authUser,
  session
) {
  const result = await User.updateOne(
    {
      _id: authUser.id,
      tokenVersion: authUser.tokenVersion,
      emailVerified: true,
    },
    {
      $inc: {
        __v: 1,
      },
    },
    {
      session,
      timestamps: false,
    }
  );

  if (result.matchedCount !== 1) {
    throw createError(
      401,
      "SESSION_REVOKED",
      "Your account has changed."
    );
  }
}

/* =====================================================
   VERIFICATION RECORD FILTER
===================================================== */

function getSessionFilter(authUser, email) {
  return {
    user: authUser.id,
    sessionId: authUser.sessionId,
    tokenVersion: authUser.tokenVersion,
    email,
    purpose: "account-deletion",
  };
}

/* =====================================================
   GENERATE ACCOUNT DELETION OTP
===================================================== */

export async function createAccountDeletionOTP(
  authUser
) {
  getSecret();

  const config = ACCOUNT_DELETION_CONFIG;

  return mongoose.connection.transaction(
    async (session) => {
      const user = await validateSession(
        authUser,
        session
      );

      await acquireWriteFence(
        authUser,
        session
      );

      const now = new Date();

      const existing =
        await AccountDeletionVerification
          .findOne({
            user: authUser.id,
          })
          .session(session);

      /* RESEND COOLDOWN */

      if (existing?.otpSentAt) {
        const elapsed =
          now.getTime() -
          existing.otpSentAt.getTime();

        if (
          elapsed < config.RESEND_COOLDOWN_MS
        ) {
          throw createError(
            429,
            "DELETION_OTP_COOLDOWN",
            "Please wait before requesting another OTP.",
            {
              retryAfter: Math.ceil(
                (
                  config.RESEND_COOLDOWN_MS -
                  elapsed
                ) / 1000
              ),
            }
          );
        }
      }

      /* PRESERVE ACTIVE AUTHORIZATION */

      if (
        existing?.status === "verified" &&
        existing.deletionTokenExpiresAt &&
        existing.deletionTokenExpiresAt > now
      ) {
        throw createError(
          409,
          "DELETION_ALREADY_VERIFIED",
          "An active deletion authorization already exists.",
          {
            retryAfter: Math.ceil(
              (
                existing.deletionTokenExpiresAt
                  .getTime() -
                now.getTime()
              ) / 1000
            ),
          }
        );
      }

      /* HOURLY ACCOUNT REQUEST LIMIT */

      let requestCount =
        existing?.requestCount || 0;

      let windowStartedAt =
        existing?.requestWindowStartedAt ||
        now;

      const windowElapsed =
        now.getTime() -
        windowStartedAt.getTime();

      if (
        windowElapsed >= config.REQUEST_WINDOW_MS
      ) {
        requestCount = 0;
        windowStartedAt = now;
      }

      if (
        requestCount >= config.MAX_REQUESTS
      ) {
        throw createError(
          429,
          "DELETION_OTP_REQUEST_LIMIT",
          "Too many verification requests. Please try again later.",
          {
            retryAfter: Math.ceil(
              (
                config.REQUEST_WINDOW_MS -
                windowElapsed
              ) / 1000
            ),
          }
        );
      }

      /* CRYPTOGRAPHIC OTP GENERATION */

      const otp = crypto
        .randomInt(0, 1000000)
        .toString()
        .padStart(6, "0");

      const otpHash = createHash(
        "otp",
        authUser,
        user.email,
        otp
      );

      const otpExpiresAt = new Date(
        now.getTime() +
          config.OTP_EXPIRY_MS
      );

      /*
        Retain the record beyond the request
        window so TTL cleanup cannot reset
        account request limits prematurely.
      */

      const expiresAt = new Date(
        Math.max(
          windowStartedAt.getTime() +
            config.REQUEST_WINDOW_MS,
          otpExpiresAt.getTime() +
            config.TOKEN_EXPIRY_MS
        ) + 60 * 1000
      );

      /*
        Replace the previous challenge inside
        the transaction.

        This also supports the immutable
        sessionId field when a new session
        requests verification.
      */

      if (existing) {
        await AccountDeletionVerification
          .deleteOne(
            {
              _id: existing._id,
            },
            {
              session,
            }
          );
      }

      await AccountDeletionVerification.create(
        [
          {
            user: authUser.id,
            sessionId: authUser.sessionId,
            tokenVersion: authUser.tokenVersion,
            email: user.email,
            purpose: "account-deletion",

            otpHash,
            otpExpiresAt,
            otpAttempts: 0,
            otpSentAt: now,

            requestCount: requestCount + 1,
            requestWindowStartedAt:
              windowStartedAt,

            status: "pending",
            verifiedAt: null,

            deletionTokenHash: null,
            deletionTokenExpiresAt: null,

            consumedAt: null,
            revokedAt: null,

            expiresAt,
          },
        ],
        {
          session,
        }
      );

      /*
        Internal service result only.

        The controller must send the OTP
        through email and never expose it
        in the HTTP response.
      */

      return {
        name: user.name,
        email: user.email,
        otp,
        expiresIn:
          config.OTP_EXPIRY_MS / 1000,
        resendAfter:
          config.RESEND_COOLDOWN_MS / 1000,
      };
    }
  );
}

/* =====================================================
   VERIFY ACCOUNT DELETION OTP
===================================================== */

export async function verifyAccountDeletionOTP(
  authUser,
  submittedOTP
) {
  if (
    typeof submittedOTP !== "string" ||
    !/^\d{6}$/.test(submittedOTP)
  ) {
    throw createError(
      400,
      "INVALID_DELETION_OTP",
      "Enter a valid six-digit OTP."
    );
  }

  getSecret();

  const config = ACCOUNT_DELETION_CONFIG;

  const result =
    await mongoose.connection.transaction(
      async (session) => {
        const user = await validateSession(
          authUser,
          session
        );

        await acquireWriteFence(
          authUser,
          session
        );

        const now = new Date();

        const record =
          await AccountDeletionVerification
            .findOne({
              ...getSessionFilter(
                authUser,
                user.email
              ),
              status: "pending",
            })
            .select("+otpHash")
            .session(session);

        if (!record || !record.otpHash) {
          throw createError(
            400,
            "DELETION_OTP_REQUIRED",
            "Request a new verification OTP."
          );
        }

        if (
          !record.otpExpiresAt ||
          record.otpExpiresAt <= now
        ) {
          throw createError(
            400,
            "DELETION_OTP_EXPIRED",
            "Your OTP has expired."
          );
        }

        if (
          record.otpAttempts >=
          config.MAX_ATTEMPTS
        ) {
          throw createError(
            429,
            "DELETION_OTP_ATTEMPTS_EXCEEDED",
            "Too many incorrect attempts. Request a new OTP."
          );
        }

        const submittedHash = createHash(
          "otp",
          authUser,
          user.email,
          submittedOTP
        );

        /* INCORRECT OTP */

        if (
          !secureCompare(
            submittedHash,
            record.otpHash
          )
        ) {
          record.otpAttempts += 1;

          const remainingAttempts =
            config.MAX_ATTEMPTS -
            record.otpAttempts;

          if (remainingAttempts === 0) {
            record.status = "revoked";
            record.revokedAt = now;
            record.otpHash = null;
            record.otpExpiresAt = null;
          }

          await record.save({
            session,
          });

          /*
            Return instead of throwing here.

            Throwing inside the transaction
            would roll back the failed-attempt
            counter.
          */

          return {
            success: false,
            remainingAttempts,
          };
        }

        /* GENERATE SINGLE-USE TOKEN */

        const deletionToken = crypto
          .randomBytes(config.TOKEN_BYTES)
          .toString("hex");

        record.status = "verified";
        record.verifiedAt = now;

        record.otpHash = null;
        record.otpExpiresAt = null;

        record.deletionTokenHash = createHash(
          "authorization",
          authUser,
          user.email,
          deletionToken
        );

        record.deletionTokenExpiresAt =
          new Date(
            now.getTime() +
              config.TOKEN_EXPIRY_MS
          );

        record.expiresAt = new Date(
          Math.max(
            record.expiresAt.getTime(),
            record.deletionTokenExpiresAt
              .getTime() + 60000
          )
        );

        await record.save({
          session,
        });

        return {
          success: true,
          otpVerified: true,
          deletionToken,
          expiresIn:
            config.TOKEN_EXPIRY_MS / 1000,
        };
      }
    );

  /* REPORT ERROR AFTER TRANSACTION COMMITS */

  if (!result.success) {
    const exhausted =
      result.remainingAttempts === 0;

    throw createError(
      exhausted ? 429 : 400,
      exhausted
        ? "DELETION_OTP_ATTEMPTS_EXCEEDED"
        : "DELETION_OTP_INCORRECT",
      exhausted
        ? "Too many incorrect attempts. Request a new OTP."
        : "The OTP you entered is incorrect.",
      {
        remainingAttempts:
          result.remainingAttempts,
      }
    );
  }

  return result;
}

/* =====================================================
   CONSUME SINGLE-USE DELETION AUTHORIZATION

   Must run inside the SAME transaction
   that permanently deletes the account.
===================================================== */

export async function consumeAccountDeletionToken(
  authUser,
  deletionToken,
  session
) {
  if (
    !session ||
    !session.inTransaction()
  ) {
    throw createError(
      500,
      "DELETION_TRANSACTION_REQUIRED",
      "Account deletion could not be authorized."
    );
  }

  if (
    typeof deletionToken !== "string" ||
    !/^[a-f0-9]{64}$/.test(deletionToken)
  ) {
    throw createError(
      403,
      "INVALID_DELETION_TOKEN",
      "Complete identity verification first."
    );
  }

  const user = await validateSession(
    authUser,
    session
  );

  await acquireWriteFence(
    authUser,
    session
  );

  const now = new Date();

  const tokenHash = createHash(
    "authorization",
    authUser,
    user.email,
    deletionToken
  );

  const record =
    await AccountDeletionVerification
      .findOne({
        ...getSessionFilter(
          authUser,
          user.email
        ),
        status: "verified",
        consumedAt: null,
        revokedAt: null,
        deletionTokenExpiresAt: {
          $gt: now,
        },
      })
      .select("+deletionTokenHash")
      .session(session);

  if (
    !record ||
    !secureCompare(
      tokenHash,
      record.deletionTokenHash
    )
  ) {
    throw createError(
      403,
      "DELETION_AUTHORIZATION_INVALID",
      "Deletion authorization is invalid or expired."
    );
  }

  const consumed =
    await AccountDeletionVerification.updateOne(
      {
        _id: record._id,
        ...getSessionFilter(
          authUser,
          user.email
        ),
        status: "verified",
        deletionTokenHash: tokenHash,
        consumedAt: null,
        revokedAt: null,
        deletionTokenExpiresAt: {
          $gt: new Date(),
        },
      },
      {
        $set: {
          status: "consumed",
          consumedAt: new Date(),
          deletionTokenHash: null,
          deletionTokenExpiresAt: null,
        },
      },
      {
        session,
      }
    );

  if (consumed.modifiedCount !== 1) {
    throw createError(
      403,
      "DELETION_AUTHORIZATION_INVALID",
      "Deletion authorization has already been used or expired."
    );
  }

  return {
    success: true,
    authorized: true,
  };
}

/* =====================================================
   REMOVE VERIFICATION RECORDS

   Call during permanent account deletion.
===================================================== */

export async function removeAccountDeletionVerification(
  userId,
  session
) {
  if (
    !mongoose.isValidObjectId(userId) ||
    !session ||
    !session.inTransaction()
  ) {
    throw createError(
      500,
      "DELETION_TRANSACTION_REQUIRED",
      "Verification records could not be removed."
    );
  }

  await AccountDeletionVerification.deleteMany(
    {
      user: userId,
    },
    {
      session,
    }
  );
}
