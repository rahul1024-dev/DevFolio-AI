import mongoose from "mongoose";

/* =====================================================
   DEVFOLIO AI — MEDIA ASSET MODEL
===================================================== */

const mediaAssetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    publicId: {
      type: String,
      required: true,
      unique: true,
    },

    url: {
      type: String,
      required: true,
      unique: true,
    },

    kind: {
      type: String,
      enum: ["profile", "project"],
      required: true,
    },

    bytes: {
      type: Number,
    },

    /* =========================================
       IMAGE LIFECYCLE
    ========================================= */

    state: {
      type: String,
      enum: ["active", "deleting"],
      default: "active",
    },

    /* =========================================
       LAST USED DATE
    ========================================= */

    lastUsedAt: {
      type: Date,
    },

    /* =========================================
       FAILED DELETION RETRY DATE
    ========================================= */

    retryAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

/* =====================================================
   CLEANUP INDEX
===================================================== */

mediaAssetSchema.index({
  state: 1,
  lastUsedAt: 1,
});

/* =====================================================
   EXPORT MODEL
===================================================== */

const MediaAsset = mongoose.model(
  "MediaAsset",
  mediaAssetSchema
);

export default MediaAsset;