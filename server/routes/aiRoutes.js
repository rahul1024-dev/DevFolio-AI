
import express from "express";

import {
  analyzeResume,
  askResumeAI,
  generateInterviewQuestion,
  evaluateInterviewAnswer,
} from "../controllers/aiController.js";

import {
  protect,
  requireOwner,
} from "../middleware/authMiddleware.js";

const router = express.Router();

/* =========================================================
   DEVFOLIO-AI — PRIVATE AI DEVELOPMENT ACCESS

   Early Access V0.1:
   AI career features are unavailable to regular users.

   Version 2 Development:
   Verified owner accounts can access all AI endpoints.

   Authentication and owner permissions are validated
   on the server before executing any AI controller.
========================================================= */

router.use(protect, requireOwner);

/* =========================================================
   RESUME AI ANALYZER
========================================================= */

/*
  Analyze a user's resume with ATS scoring
  and AI-powered resume feedback.
*/

router.post(
  "/analyze",
  analyzeResume
);

/* =========================================================
   ASK RESUME AI
========================================================= */

/*
  Allows the user to ask follow-up questions
  about their resume analysis.
*/

router.post(
  "/ask",
  askResumeAI
);

/* =========================================================
   AI INTERVIEW — GENERATE QUESTION
========================================================= */

/*
  Generates a personalized interview question
  using:

  - Experience level
  - Target role
  - Interview type
  - Resume
  - Portfolio
  - Previous conversation
*/

router.post(
  "/interview/question",
  generateInterviewQuestion
);

/* =========================================================
   AI INTERVIEW — EVALUATE ANSWER
========================================================= */

/*
  Evaluates the user's interview answer using:

  - Exact question
  - Target role
  - Interview type
  - Experience level
  - Resume
  - Portfolio
*/

router.post(
  "/interview/evaluate",
  evaluateInterviewAnswer
);

/* =========================================================
   EXPORT
========================================================= */

export default router;
