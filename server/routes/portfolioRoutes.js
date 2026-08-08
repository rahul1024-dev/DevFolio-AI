import express from "express";
import {
  savePortfolio,
  getPortfolio,
} from "../controllers/portfolioController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Save Portfolio (Protected Route)
router.post("/", protect, savePortfolio);

// Public Portfolio (Anyone can view)
router.get("/:username", getPortfolio);

export default router;