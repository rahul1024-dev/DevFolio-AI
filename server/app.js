
import express from "express";

import {
  serveSitemap,
  createSEOHandler,
} from "./services/seoService.js";

import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";

import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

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
import mediaRoutes from "./routes/mediaRoutes.js";

/* =====================================================
   EXPRESS APPLICATION
===================================================== */

const app = express();

app.disable("x-powered-by");

/* RENDER REVERSE PROXY */

if (process.env.RENDER === "true") {
  app.set("trust proxy", 1);
}

/* =====================================================
   FRONTEND BUILD CONFIGURATION
===================================================== */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const clientDist = path.resolve(
  __dirname,
  "../client/dist"
);

const clientIndex = path.join(
  clientDist,
  "index.html"
);

/* =====================================================
   SECURITY HEADERS
===================================================== */

const apiSecurity = helmet();

const frontendSecurity = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],

      scriptSrc: [
        "'self'",
        "https://accounts.google.com/gsi/client",
      ],

      styleSrc: [
        "'self'",
        "'unsafe-inline'",
        "https://fonts.googleapis.com",
        "https://accounts.google.com/gsi/style",
      ],

      fontSrc: [
        "'self'",
        "data:",
        "https://fonts.gstatic.com",
      ],

      imgSrc: [
        "'self'",
        "data:",
        "blob:",
        "https:",
      ],

      connectSrc: [
        "'self'",
        "https://accounts.google.com",
        "https://devfolio-ai-7iwj.onrender.com",
        "https://devfolioai.online",
        "https://www.devfolioai.online",
      ],

      frameSrc: [
        "'self'",
        "https://accounts.google.com",
        "https://www.youtube.com",
        "https://www.youtube-nocookie.com",
      ],

      mediaSrc: [
        "'self'",
        "blob:",
        "https:",
      ],

      workerSrc: [
        "'self'",
        "blob:",
      ],

      objectSrc: ["'none'"],

      baseUri: ["'self'"],

      frameAncestors: ["'self'"],

      upgradeInsecureRequests:
        process.env.NODE_ENV === "production"
          ? []
          : null,
    },
  },

  crossOriginOpenerPolicy: {
    policy: "same-origin-allow-popups",
  },

  crossOriginEmbedderPolicy: false,

  xFrameOptions: {
    action: "sameorigin",
  },
});

app.use((req, res, next) => {
  if (
    req.path === "/api" ||
    req.path.startsWith("/api/")
  ) {
    return apiSecurity(req, res, next);
  }

  return frontendSecurity(req, res, next);
});

/* =====================================================
   CORS CONFIGURATION
===================================================== */

const getAllowedOrigins = () => {
  return (
    process.env.FRONTEND_URL ||
    "http://localhost:5173"
  )
    .split(",")
    .map((origin) =>
      origin.trim().replace(/\/+$/, "")
    )
    .filter(Boolean);
};

app.use(
  "/api",
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        getAllowedOrigins().includes(origin)
      ) {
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

  if (
    origin &&
    !getAllowedOrigins().includes(origin)
  ) {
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
   HEALTH CHECK
===================================================== */

app.get("/api/health", (req, res) => {
  res.set("Cache-Control", "no-store");

  res.json({
    success: true,
    message: "DevFolio API Running",
    frontendReady: fs.existsSync(clientIndex),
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

/* PORTFOLIO STUDIO */

app.use(
  "/api/portfolio",
  portfolioRoutes
);

/* CLOUDINARY MEDIA UPLOADS */

app.use(
  "/api/media",
  mediaRoutes
);

/* CONTACT US */

app.use(
  "/api/contact",
  contactLimiter,
  contactRoutes
);

/* =====================================================
   PRIVATE DEVELOPMENT FEATURES
===================================================== */

/* AI RESUME BUILDER */

app.use(
  "/api/resume",
  protect,
  requireOwner,
  resumeRoutes
);

/* AI ROUTES — EXISTING ACCESS RETAINED */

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
   API 404 HANDLER
===================================================== */

app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

/* =====================================================
   SERVE REACT PRODUCTION BUILD
===================================================== */

if (fs.existsSync(clientIndex)) {
  console.log(
    "React frontend build found:",
    clientDist
  );

  app.get("/sitemap.xml", serveSitemap);

  app.use(
    express.static(clientDist, {
      index: false,

      setHeaders: (res, filePath) => {
        if (
          filePath.startsWith(
            path.join(clientDist, "assets") +
              path.sep
          )
        ) {
          res.setHeader(
            "Cache-Control",
            "public, max-age=31536000, immutable"
          );
        } else {
          res.setHeader(
            "Cache-Control",
            "no-cache"
          );
        }
      },
    })
  );

  /* REACT ROUTER FALLBACK — EXPRESS 5 */

  const seoHandler = createSEOHandler(clientIndex);

  app.get("/{*splat}", (req, res, next) => {
    if (
      path.extname(req.path) ||
      !req.accepts("html")
    ) {
      return next();
    }

    res.set("Cache-Control", "no-cache");

    return seoHandler(req, res, next);
  });

} else {
  console.log(
    "React build not found. Running API-only mode."
  );

  app.get("/", (req, res) => {
    res.json({
      success: true,
      message: "DevFolio API Running",
    });
  });
}

/* =====================================================
   GLOBAL 404 HANDLER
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

