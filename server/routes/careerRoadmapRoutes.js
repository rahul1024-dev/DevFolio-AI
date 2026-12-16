
import express from "express";
import {
  getProgress,
  saveProgress,
} from "../controllers/careerRoadmapController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getProgress);
router.put("/", protect, saveProgress);

export default router;
