

import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";

/* =====================================================
   AUTHENTICATION & OWNER PROTECTION
===================================================== */

import {
  protect,
  requireOwner,
} from "./middleware/authMiddleware.js";

/* =====================================================
   DEVFOLIO-AI ROUTES
===================================================== */

import resumeRoutes from "./routes/resumeRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import groupDiscussionRoutes from "./routes/groupDiscussionRoutes.js";
import careerQuestionRoutes from "./routes/careerQuestionRoutes.js";
import careerRoadmapRoutes from "./routes/careerRoadmapRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

/* CLOUDINARY MEDIA ROUTES */

import mediaRoutes from "./routes/mediaRoutes.js";

const app = express();

/* =====================================================
   SECURITY HEADERS
===================================================== */

app.use(helmet());

/* =====================================================
   CORS CONFIGURATION
===================================================== */

const getAllowedOrigins = () => {
  return (
    process.env.FRONTEND_URL || "http://localhost:5173"
  )
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);
};

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || getAllowedOrigins().includes(origin)) {
        return callback(null, true);
      }

      const error = new Error(
        "Origin not allowed by CORS."
      );

      error.status = 403;

      return callback(error);
    },

    credentials: true,

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);

/* =====================================================
   REQUEST BODY AND COOKIE PARSING
===================================================== */

app.use(express.json({ limit: "1mb" }));

app.use(cookieParser());

/* =====================================================
   COOKIE AUTHENTICATION ORIGIN PROTECTION
===================================================== */

app.use("/api/auth", (req, res, next) => {
  const protectedMethods = [
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
  ];

  if (!protectedMethods.includes(req.method)) {
    return next();
  }

  const origin = req.get("origin");

  if (origin && !getAllowedOrigins().includes(origin)) {
    return res.status(403).json({
      success: false,
      message: "Request origin is not allowed.",
    });
  }

  return next();
});

/* =====================================================
   GENERAL API RATE LIMIT
===================================================== */

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,

  message: {
    success: false,
    message:
      "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

/* =====================================================
   AUTHENTICATION RATE LIMIT
===================================================== */

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,

  message: {
    success: false,
    message:
      "Too many authentication attempts. Try again later.",
  },
});

/* =====================================================
   CONTACT FORM RATE LIMIT
===================================================== */

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,

  message: {
    success: false,
    message:
      "Too many contact submissions. Please try again later.",
  },
});

/* =====================================================
   ROOT ROUTE
===================================================== */

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DevFolio API Running",
  });
});

/* =====================================================
   EARLY ACCESS V0.1
   RELEASED FEATURES
===================================================== */

/* AUTHENTICATION */

app.use(
  "/api/auth",
  authLimiter,
  authRoutes
);

/* =====================================================
   PORTFOLIO STUDIO

   Available to all users.

   Individual portfolio routes retain their
   existing authentication and ownership checks.

   Published public portfolios remain accessible
   without authentication.
===================================================== */

app.use(
  "/api/portfolio",
  portfolioRoutes
);

/* =====================================================
   CLOUDINARY MEDIA UPLOADS

   Available to authenticated users.

   Authentication, upload rate limiting,
   file validation and image compression
   are handled inside mediaRoutes.js.

   Profile images:
   POST /api/media/upload/profile

   Project images:
   POST /api/media/upload/project
===================================================== */

app.use(
  "/api/media",
  mediaRoutes
);

/* =====================================================
   CONTACT US
===================================================== */

app.use(
  "/api/contact",
  contactLimiter,
  contactRoutes
);

/* =====================================================
   VERSION 2
   PRIVATE DEVELOPMENT FEATURES

   Only verified owner accounts can access
   the following unreleased features.

   protect:
   Validates the authenticated user and session.

   requireOwner:
   Verifies private development permissions.

   Regular users receive HTTP 403.
   Unauthenticated users receive HTTP 401.
===================================================== */

/* AI RESUME BUILDER */

app.use(
  "/api/resume",
  protect,
  requireOwner,
  resumeRoutes
);

/* AI ROUTES

   Existing access retained temporarily until
   aiRoutes.js is reviewed for Portfolio Studio
   dependencies.
*/

app.use(
  "/api/ai",
  aiRoutes
);

/* AI INTERVIEW PREPARATION */

app.use(
  "/api/interview",
  protect,
  requireOwner,
  interviewRoutes
);

/* AI GROUP DISCUSSION */

app.use(
  "/api/group-discussion",
  protect,
  requireOwner,
  groupDiscussionRoutes
);

/* CAREER QUESTION BANK */

app.use(
  "/api/career-questions",
  protect,
  requireOwner,
  careerQuestionRoutes
);

/* CAREER ROADMAP */

app.use(
  "/api/career-roadmap-progress",
  protect,
  requireOwner,
  careerRoadmapRoutes
);

/* =====================================================
   PRIVATE CAREER QUESTIONS TEST ROUTE
===================================================== */

app.get(
  "/api/career-questions-test",
  protect,
  requireOwner,
  (req, res) => {
    res.json({
      success: true,
      message: "Career Question route is connected",
    });
  }
);

/* =====================================================
   404 HANDLER
===================================================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

/* =====================================================
   GLOBAL ERROR HANDLER
===================================================== */

app.use((err, req, res, next) => {
  console.error("Server error:", err);

  if (res.headersSent) {
    return next(err);
  }

  const status =
    Number.isInteger(err.status) &&
    err.status >= 400 &&
    err.status < 500
      ? err.status
      : 500;

  res.status(status).json({
    success: false,

    message:
      status === 500
        ? "Internal server error."
        : err.message || "Request failed.",
  });
});

export default app;
