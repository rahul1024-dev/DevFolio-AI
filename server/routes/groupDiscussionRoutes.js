import express from "express";

import {
  startGroupDiscussion,
  generateGroupDiscussionResponse,
  completeGroupDiscussion,
  getGroupDiscussionSession,
} from "../controllers/groupDiscussionController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// =========================================================
// GROUP DISCUSSION ROUTES
// All routes require an authenticated user
// =========================================================

// Start a new group discussion
router.post(
  "/start",
  protect,
  startGroupDiscussion
);

// Send student's message and generate AI responses
router.post(
  "/message",
  protect,
  generateGroupDiscussionResponse
);

// Complete the group discussion and generate evaluation
router.post(
  "/complete/:sessionId",
  protect,
  completeGroupDiscussion
);

// Get an existing group discussion session
router.get(
  "/session/:sessionId",
  protect,
  getGroupDiscussionSession
);

export default router;