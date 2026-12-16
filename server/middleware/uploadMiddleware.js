import multer from "multer";

/* =====================================================
   ALLOWED IMAGE FORMATS
===================================================== */

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

/* =====================================================
   MULTER CONFIGURATION
===================================================== */

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
    fields: 0,
    parts: 1,
  },

  fileFilter: (req, file, callback) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      const error = new Error(
        "Only JPEG, PNG and WebP images are allowed."
      );

      error.status = 400;

      return callback(error);
    }

    return callback(null, true);
  },
});

/* =====================================================
   SINGLE IMAGE UPLOAD MIDDLEWARE
===================================================== */

export const uploadImage = (req, res, next) => {
  upload.single("image")(req, res, (error) => {
    if (error) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
          success: false,
          message: "Image size must not exceed 5 MB.",
        });
      }

      return res.status(400).json({
        success: false,
        message:
          error.message || "Invalid image upload.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image.",
      });
    }

    return next();
  });
};

export default uploadImage;