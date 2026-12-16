import express from "express";

import {
  startInterviewSession,
  saveInterviewQuestion,
  completeInterviewSession,
  getInterviewSession,
} from "../controllers/interviewController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/session",
  protect,
  startInterviewSession
);

router.post(
  "/session/:sessionId/question",
  protect,
  saveInterviewQuestion
);

router.post(
  "/session/:sessionId/complete",
  protect,
  completeInterviewSession
);

router.get(
  "/session/:sessionId",
  protect,
  getInterviewSession
);

export default router;