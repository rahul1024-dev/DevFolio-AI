import express from "express";

import {
  createPortfolio,
  updatePortfolio,
  getMyPortfolios,
  getMyPortfolio,
  deletePortfolio,
  getPortfolio,
  publishPortfolio,
  unpublishPortfolio,
} from "../controllers/portfolioController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create
router.post("/", protect, createPortfolio);

// My portfolios
router.get("/mine", protect, getMyPortfolios);

// Single portfolio for editing
router.get("/id/:id", protect, getMyPortfolio);

// Update
router.put("/id/:id", protect, updatePortfolio);

// Delete
router.delete("/id/:id", protect, deletePortfolio);

// Publish
router.put("/id/:id/publish", protect, publishPortfolio);

// Unpublish
router.put("/id/:id/unpublish", protect, unpublishPortfolio);

// Public portfolio
router.get("/:username", getPortfolio);

export default router;