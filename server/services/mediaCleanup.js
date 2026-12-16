
import mongoose from "mongoose";

import cloudinary from "../config/cloudinary.js";
import MediaAsset from "../models/MediaAsset.js";
import Portfolio from "../models/Portfolio.js";

/* =====================================================
   DEVFOLIO-AI — AUTOMATIC MEDIA CLEANUP
===================================================== */

const GRACE_PERIOD = 7 * 24 * 60 * 60 * 1000;
const CLEANUP_INTERVAL = 60 * 60 * 1000;
const RETRY_INTERVAL = 60 * 60 * 1000;
const BATCH_SIZE = 50;

let cleanupTimer = null;
let runningCleanup = null;

/* =====================================================
   ELIGIBLE MEDIA FILTER
===================================================== */

const getEligibilityFilter = (now = new Date()) => {
  const cutoff = new Date(
    now.getTime() - GRACE_PERIOD
  );

  return {
    $or: [
      {
        state: {
          $ne: "deleting",
        },

        $or: [
          {
            lastUsedAt: {
              $lte: cutoff,
            },
          },
          {
            lastUsedAt: null,
            createdAt: {
              $lte: cutoff,
            },
          },
        ],
      },

      {
        state: "deleting",

        $or: [
          {
            retryAt: {
              $lte: now,
            },
          },
          {
            retryAt: null,
          },
        ],
      },
    ],
  };
};

/* =====================================================
   FIND UNUSED IMAGE CANDIDATES
===================================================== */

const getEligibleAssets = async () => {
  return MediaAsset.find(
    getEligibilityFilter()
  )
    .sort({
      updatedAt: 1,
    })
    .limit(BATCH_SIZE)
    .lean();
};

/* =====================================================
   CHECK PORTFOLIO IMAGE REFERENCES
===================================================== */

const isImageReferenced = async (
  url,
  session
) => {
  const reference = await Portfolio.exists({
    $or: [
      {
        profileImage: url,
      },
      {
        "projects.image": url,
      },
    ],
  }).session(session);

  return Boolean(reference);
};

/* =====================================================
   QUEUE DELETED ACCOUNT MEDIA

   Must be called inside the account deletion
   transaction, after deleting user portfolios.

   Cloudinary requests are deliberately not made
   inside the MongoDB transaction.
===================================================== */

export const queueAccountMediaDeletion = async (
  userId,
  session
) => {
  if (!mongoose.isValidObjectId(userId)) {
    throw new Error(
      "Invalid user ID for media deletion."
    );
  }

  if (!session || !session.inTransaction()) {
    throw new Error(
      "Account media deletion requires an active transaction."
    );
  }

  const result = await MediaAsset.updateMany(
    {
      user: userId,

      state: {
        $ne: "deleting",
      },
    },

    {
      $set: {
        state: "deleting",
        retryAt: new Date(),
      },
    },

    {
      session,
    }
  );

  return {
    queued: result.modifiedCount,
  };
};

/* =====================================================
   SAFELY CLAIM IMAGE FOR DELETION
===================================================== */

const claimAsset = async (assetId) => {
  return mongoose.connection.transaction(
    async (session) => {
      const now = new Date();

      const asset =
        await MediaAsset.findOneAndUpdate(
          {
            _id: assetId,
            ...getEligibilityFilter(now),
          },

          {
            $set: {
              state: "deleting",

              retryAt: new Date(
                now.getTime() + RETRY_INTERVAL
              ),
            },
          },

          {
            new: true,
            session,
          }
        );

      if (!asset) {
        return null;
      }

      /* CHECK ALL SAVED PORTFOLIOS */

      const referenced =
        await isImageReferenced(
          asset.url,
          session
        );

      /* NEVER DELETE AN IMAGE STILL IN USE */

      if (referenced) {
        asset.state = "active";
        asset.lastUsedAt = now;
        asset.retryAt = undefined;

        await asset.save({
          session,
        });

        return null;
      }

      return asset.toObject();
    }
  );
};

/* =====================================================
   VALIDATE CLOUDINARY ASSET OWNERSHIP PATH
===================================================== */

const isValidAssetPath = (asset) => {
  if (
    !asset ||
    !asset.user ||
    typeof asset.publicId !== "string"
  ) {
    return false;
  }

  if (
    !["profile", "project"].includes(
      asset.kind
    )
  ) {
    return false;
  }

  const expectedPrefix =
    `devfolio-ai/${String(asset.user)}/${asset.kind}/`;

  if (
    !asset.publicId.startsWith(
      expectedPrefix
    )
  ) {
    return false;
  }

  const assetName = asset.publicId.slice(
    expectedPrefix.length
  );

  return /^[a-zA-Z0-9_-]+$/.test(
    assetName
  );
};

/* =====================================================
   DELETE IMAGE FROM CLOUDINARY
===================================================== */

const deleteCloudinaryAsset = async (
  asset
) => {
  try {
    /* PREVENT DELETION OUTSIDE MANAGED FOLDERS */

    if (!isValidAssetPath(asset)) {
      throw new Error(
        "Invalid managed media asset path."
      );
    }

    const result =
      await cloudinary.uploader.destroy(
        asset.publicId,

        {
          resource_type: "image",
          invalidate: true,
        }
      );

    /* CONFIRM CLOUDINARY DELETION */

    if (
      result.result !== "ok" &&
      result.result !== "not found"
    ) {
      throw new Error(
        `Unexpected Cloudinary response: ${result.result}`
      );
    }

    /* REMOVE DATABASE RECORD ONLY AFTER SUCCESS */

    await MediaAsset.deleteOne({
      _id: asset._id,
      state: "deleting",
      publicId: asset.publicId,
      retryAt: asset.retryAt,
    });

    console.log(
      `🗑️ Media deleted: ${asset.publicId}`
    );

    return true;

  } catch (error) {
    console.error(
      "Media deletion failed:",
      error.message
    );

    /* PRESERVE RECORD FOR AUTOMATIC RETRY */

    await MediaAsset.updateOne(
      {
        _id: asset._id,
        state: "deleting",
        retryAt: asset.retryAt,
      },

      {
        $set: {
          retryAt: new Date(
            Date.now() + RETRY_INTERVAL
          ),
        },
      }
    );

    return false;
  }
};

/* =====================================================
   EXECUTE CLEANUP
===================================================== */

const executeCleanup = async () => {
  let deleted = 0;
  let preserved = 0;
  let failed = 0;

  try {
    const candidates =
      await getEligibleAssets();

    for (const candidate of candidates) {
      try {
        const asset = await claimAsset(
          candidate._id
        );

        if (!asset) {
          preserved += 1;
          continue;
        }

        const success =
          await deleteCloudinaryAsset(
            asset
          );

        if (success) {
          deleted += 1;
        } else {
          failed += 1;
        }

      } catch (error) {
        failed += 1;

        console.error(
          "Media cleanup asset error:",
          error.message
        );
      }
    }

    console.log(
      "========================================"
    );

    console.log(
      "DevFolio-AI media cleanup completed"
    );

    console.log(
      `Checked: ${candidates.length}`
    );

    console.log(`Deleted: ${deleted}`);

    console.log(
      `Preserved or skipped: ${preserved}`
    );

    console.log(`Failed: ${failed}`);

    console.log(
      "========================================"
    );

    return {
      checked: candidates.length,
      deleted,
      preserved,
      failed,
    };

  } catch (error) {
    console.error(
      "Media cleanup failed:",
      error.message
    );

    return {
      checked: 0,
      deleted,
      preserved,
      failed,
      error: true,
    };
  }
};

/* =====================================================
   PREVENT OVERLAPPING CLEANUP JOBS
===================================================== */

export const runMediaCleanup = async () => {
  if (
    process.env.MEDIA_CLEANUP_ENABLED !==
    "true"
  ) {
    return {
      skipped: true,
      reason: "MEDIA_CLEANUP_DISABLED",
    };
  }

  if (runningCleanup) {
    return runningCleanup;
  }

  runningCleanup = executeCleanup()
    .finally(() => {
      runningCleanup = null;
    });

  return runningCleanup;
};

/* =====================================================
   START AUTOMATIC CLEANUP
===================================================== */

export const startMediaCleanup = () => {
  if (
    process.env.MEDIA_CLEANUP_ENABLED !==
    "true"
  ) {
    console.log(
      "Media cleanup: disabled"
    );

    return;
  }

  if (cleanupTimer) {
    return;
  }

  console.log(
    "✅ Automatic media cleanup enabled"
  );

  console.log(
    "📅 Unused image grace period: 7 days"
  );

  console.log(
    "⏱️ Cleanup interval: 1 hour"
  );

  console.log(
    "🗑️ Account media deletion queue enabled"
  );

  /* RUN INITIAL CLEANUP */

  void runMediaCleanup();

  /* RUN EVERY HOUR */

  cleanupTimer = setInterval(() => {
    void runMediaCleanup();
  }, CLEANUP_INTERVAL);
};

/* =====================================================
   STOP AUTOMATIC CLEANUP
===================================================== */

export const stopMediaCleanup = async () => {
  if (cleanupTimer) {
    clearInterval(cleanupTimer);
    cleanupTimer = null;
  }

  if (runningCleanup) {
    await runningCleanup;
  }

  console.log(
    "Media cleanup service stopped"
  );
};
