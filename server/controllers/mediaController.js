
import mongoose from "mongoose";
import sharp from "sharp";
import { randomUUID } from "node:crypto";

import cloudinary from "../config/cloudinary.js";
import MediaAsset from "../models/MediaAsset.js";
import User from "../models/User.js";
import RefreshSession from "../models/RefreshSession.js";

/* =====================================================
   IMAGE CONFIGURATION
===================================================== */

const IMAGE_CONFIG = {
  profile: {
    width: 800,
    height: 800,
    quality: 80,
  },

  project: {
    width: 1200,
    height: 1200,
    quality: 80,
  },
};

const ALLOWED_FORMATS = new Set([
  "jpeg",
  "png",
  "webp",
]);

/* =====================================================
   CUSTOM MEDIA ERROR
===================================================== */

const createMediaError = (
  message,
  status = 400,
  code = "MEDIA_ERROR"
) => {
  const error = new Error(message);

  error.status = status;
  error.code = code;

  return error;
};

/* =====================================================
   VALIDATE AUTHENTICATED USER
===================================================== */

const validateUploadSession = async (
  authUser,
  session = null
) => {
  if (
    !mongoose.isValidObjectId(authUser?.id) ||
    !mongoose.isValidObjectId(authUser?.sessionId) ||
    !Number.isInteger(authUser?.tokenVersion)
  ) {
    throw createMediaError(
      "Authentication required.",
      401,
      "SESSION_REVOKED"
    );
  }

  const userQuery = User.exists({
    _id: authUser.id,
    tokenVersion: authUser.tokenVersion,
  });

  if (session) {
    userQuery.session(session);
  }

  const user = await userQuery;

  if (!user) {
    throw createMediaError(
      "Your account or session is no longer available.",
      401,
      "SESSION_REVOKED"
    );
  }

  const refreshQuery = RefreshSession.exists({
    _id: authUser.sessionId,
    user: authUser.id,
    tokenVersion: authUser.tokenVersion,
    revokedAt: null,
    expiresAt: {
      $gt: new Date(),
    },
  });

  if (session) {
    refreshQuery.session(session);
  }

  const activeSession = await refreshQuery;

  if (!activeSession) {
    throw createMediaError(
      "Your session has expired. Please sign in again.",
      401,
      "SESSION_REVOKED"
    );
  }
};

/* =====================================================
   VALIDATE AND COMPRESS IMAGE
===================================================== */

const compressImage = async (buffer, kind) => {
  const config = IMAGE_CONFIG[kind];

  const image = sharp(buffer, {
    limitInputPixels: 25000000,
    failOn: "error",
  });

  const metadata = await image.metadata();

  if (!ALLOWED_FORMATS.has(metadata.format)) {
    throw new Error("Unsupported image format.");
  }

  if (!metadata.width || !metadata.height) {
    throw new Error("Invalid image dimensions.");
  }

  if (metadata.pages && metadata.pages > 1) {
    throw new Error(
      "Animated images are not supported."
    );
  }

  return image
    .rotate()
    .resize({
      width: config.width,
      height: config.height,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({
      quality: config.quality,
      effort: 4,
    })
    .toBuffer();
};

/* =====================================================
   UPLOAD BUFFER TO CLOUDINARY
===================================================== */

const uploadToCloudinary = (
  buffer,
  userId,
  kind,
  imageId
) => {
  return new Promise((resolve, reject) => {
    const folderPath =
      `devfolio-ai/${userId}/${kind}`;

    const stream = cloudinary.uploader.upload_stream(
      {
        public_id: `${folderPath}/${imageId}`,

        asset_folder: folderPath,

        tags: [
          "devfolio-ai",
          `user_${userId}`,
          kind,
        ],

        display_name: `${kind}-${imageId}`,

        resource_type: "image",
        format: "webp",
        overwrite: false,
        timeout: 60000,
      },

      (error, result) => {
        if (error) {
          return reject(error);
        }

        if (!result) {
          return reject(
            new Error(
              "Cloudinary returned no result."
            )
          );
        }

        return resolve(result);
      }
    );

    stream.on("error", reject);

    stream.end(buffer);
  });
};

/* =====================================================
   REGISTER MEDIA IN SECURE TRANSACTION

   Writing to the User document coordinates
   media registration with account deletion.
===================================================== */

const registerMediaAsset = async (
  authUser,
  kind,
  uploadedAsset
) => {
  return mongoose.connection.transaction(
    async (session) => {
      /* REVALIDATE ACCOUNT AND SESSION */

      await validateUploadSession(
        authUser,
        session
      );

      /* ACQUIRE ACCOUNT WRITE FENCE */

      const accountWrite = await User.updateOne(
        {
          _id: authUser.id,
          tokenVersion: authUser.tokenVersion,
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

      if (accountWrite.matchedCount !== 1) {
        throw createMediaError(
          "Your account is no longer available.",
          401,
          "SESSION_REVOKED"
        );
      }

      /* REGISTER IMAGE OWNERSHIP */

      const [media] = await MediaAsset.create(
        [
          {
            user: authUser.id,
            publicId: uploadedAsset.public_id,
            url: uploadedAsset.secure_url,
            kind,
            bytes: uploadedAsset.bytes,
            state: "active",
            lastUsedAt: new Date(),
            retryAt: null,
          },
        ],
        {
          session,
        }
      );

      return media;
    }
  );
};

/* =====================================================
   SAFE CLOUDINARY CLEANUP

   Never delete an image that has already been
   registered successfully in MongoDB.
===================================================== */

const cleanupFailedUpload = async (
  uploadedAsset,
  userId,
  kind
) => {
  if (!uploadedAsset?.public_id) {
    return;
  }

  const publicId = uploadedAsset.public_id;

  const expectedPrefix =
    `devfolio-ai/${userId}/${kind}/`;

  if (!publicId.startsWith(expectedPrefix)) {
    console.error(
      "Media cleanup rejected: invalid asset path."
    );

    return;
  }

  const assetName = publicId.slice(
    expectedPrefix.length
  );

  if (!/^[a-zA-Z0-9_-]+$/.test(assetName)) {
    console.error(
      "Media cleanup rejected: invalid asset name."
    );

    return;
  }

  try {
    /* CHECK DATABASE BEFORE CLOUD DELETION */

    const registeredAsset =
      await MediaAsset.exists({
        publicId,
      }).read("primary");

    if (registeredAsset) {
      return;
    }

    /* DELETE UNREGISTERED CLOUDINARY IMAGE */

    const result =
      await cloudinary.uploader.destroy(
        publicId,
        {
          resource_type: "image",
          invalidate: true,
        }
      );

    if (
      result?.result !== "ok" &&
      result?.result !== "not found"
    ) {
      throw new Error(
        "Cloudinary did not confirm deletion."
      );
    }

    console.log(
      "Unregistered media asset cleaned up."
    );

  } catch (cleanupError) {
    console.error(
      "Cloudinary cleanup failed:",
      cleanupError.name
    );

    /*
      Do not attempt blind deletion when
      database verification is unavailable.

      A future reconciliation process can
      identify remaining orphaned assets.
    */
  }
};

/* =====================================================
   UPLOAD PORTFOLIO IMAGE
===================================================== */

export const uploadPortfolioImage = async (
  req,
  res
) => {
  let uploadedAsset = null;
  let mediaRegistered = false;

  const authUser = req.user;
  const userId = authUser?.id;
  const kind = req.params.kind;

  try {
    res.set("Cache-Control", "no-store");

    /* VALIDATE IMAGE CATEGORY */

    if (!Object.hasOwn(IMAGE_CONFIG, kind)) {
      return res.status(400).json({
        success: false,
        message: "Invalid image category.",
      });
    }

    /* VALIDATE AUTHENTICATION */

    await validateUploadSession(authUser);

    /* VALIDATE IMAGE BUFFER */

    if (
      !Buffer.isBuffer(req.file?.buffer) ||
      req.file.buffer.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Image file is required.",
      });
    }

    /* ADDITIONAL FILE SIZE PROTECTION */

    if (
      req.file.buffer.length >
      5 * 1024 * 1024
    ) {
      return res.status(413).json({
        success: false,
        message:
          "Image must not exceed 5 MB.",
      });
    }

    /* VALIDATE AND COMPRESS IMAGE */

    let compressedBuffer;

    try {
      compressedBuffer = await compressImage(
        req.file.buffer,
        kind
      );
    } catch {
      return res.status(400).json({
        success: false,
        message:
          "Invalid or unsupported image. Please select a valid JPEG, PNG or WebP image.",
      });
    }

    /* RECHECK SESSION BEFORE CLOUD UPLOAD */

    await validateUploadSession(authUser);

    /* GENERATE UNIQUE IMAGE ID */

    const imageId = randomUUID();

    /* UPLOAD TO CLOUDINARY */

    uploadedAsset = await uploadToCloudinary(
      compressedBuffer,
      userId,
      kind,
      imageId
    );

    /* VALIDATE CLOUDINARY RESPONSE */

    const expectedPublicId =
      `devfolio-ai/${userId}/${kind}/${imageId}`;

    if (
      uploadedAsset.public_id !==
        expectedPublicId ||
      typeof uploadedAsset.secure_url !==
        "string" ||
      !uploadedAsset.secure_url.startsWith(
        "https://"
      ) ||
      uploadedAsset.format !== "webp"
    ) {
      throw createMediaError(
        "Invalid media storage response.",
        502,
        "MEDIA_STORAGE_ERROR"
      );
    }

    /* REGISTER MEDIA ATOMICALLY */

    const media = await registerMediaAsset(
      authUser,
      kind,
      uploadedAsset
    );

    mediaRegistered = true;

    /* SUCCESS RESPONSE */

    return res.status(201).json({
      success: true,

      message:
        "Image uploaded successfully.",

      image: {
        id: media._id,
        url: media.url,
        kind: media.kind,
        bytes: media.bytes,
        width: uploadedAsset.width,
        height: uploadedAsset.height,
        format: uploadedAsset.format,
      },
    });

  } catch (error) {
    console.error(
      "Media upload error:",
      error.code || error.name
    );

    /* CLEAN UP FAILED REGISTRATION */

    if (
      uploadedAsset &&
      !mediaRegistered
    ) {
      await cleanupFailedUpload(
        uploadedAsset,
        userId,
        kind
      );
    }

    /* AUTHENTICATION ERROR */

    if (error.code === "SESSION_REVOKED") {
      return res.status(401).json({
        success: false,
        code: "SESSION_REVOKED",
        message: error.message,
      });
    }

    /* MEDIA STORAGE ERROR */

    if (
      error.code === "MEDIA_STORAGE_ERROR"
    ) {
      return res.status(502).json({
        success: false,
        message:
          "Image storage is temporarily unavailable. Please try again.",
      });
    }

    /* GENERAL UPLOAD ERROR */

    return res.status(500).json({
      success: false,
      message:
        "Image upload failed. Please try again.",
    });
  }
};

