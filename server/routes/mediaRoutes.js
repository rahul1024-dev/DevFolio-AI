import express from "express";
import rateLimit from "express-rate-limit";

import { protect } from "../middleware/authMiddleware.js";

import {
  uploadImage,
} from "../middleware/uploadMiddleware.js";

import {
  uploadPortfolioImage,
} from "../controllers/mediaController.js";

const router = express.Router();

/* =====================================================
   PER-USER IMAGE UPLOAD RATE LIMIT
===================================================== */

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: 15,

  standardHeaders: "draft-8",
  legacyHeaders: false,

  keyGenerator: (req) => {
    return `media-upload:${req.user.id}`;
  },

  message: {
    success: false,
    code: "UPLOAD_LIMIT_REACHED",
    message:
      "Too many image uploads. Please try again later.",
  },
});

/* =====================================================
   VALIDATE IMAGE CATEGORY
===================================================== */

const validateImageKind = (req, res, next) => {
  const allowedKinds = ["profile", "project"];

  if (!allowedKinds.includes(req.params.kind)) {
    return res.status(400).json({
      success: false,
      message: "Invalid image category.",
    });
  }

  return next();
};

/* =====================================================
   PROTECTED IMAGE UPLOAD
===================================================== */

router.post(
  "/upload/:kind",

  protect,

  uploadLimiter,

  validateImageKind,

  uploadImage,

  uploadPortfolioImage
);

export default router;