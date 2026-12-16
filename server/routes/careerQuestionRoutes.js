import express from "express";
import mongoose from "mongoose";

import CareerQuestion from "../models/CareerQuestion.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ===========================================================
// HELPER
// ===========================================================
// Makes sure every API response contains referencePoints as
// an array, even for older database records that do not yet
// have the field populated.
//
// The actual 1,500 reference-point sets will be added later
// through the seed/repair process.

const normalizeQuestion = (question) => {
  if (!question) {
    return null;
  }

  return {
    ...question,

    referencePoints: Array.isArray(
      question.referencePoints
    )
      ? question.referencePoints
      : [],

    keyPoints: Array.isArray(
      question.keyPoints
    )
      ? question.keyPoints
      : [],

    tags: Array.isArray(
      question.tags
    )
      ? question.tags
      : [],
  };
};

// ===========================================================
// GET /api/career-questions
//
// Filters:
// - role
// - experienceLevel
// - interviewType
// - category
// - difficulty
// - limit
// ===========================================================

router.get(
  "/",
  protect,
  async (req, res) => {
    try {
      const {
        role,
        experienceLevel,
        interviewType,
        category,
        difficulty,
        limit = 100,
      } = req.query;

      // -------------------------------------------------------
      // BUILD FILTER
      // -------------------------------------------------------

      const filter = {
        isActive: true,
      };

      if (role) {
        filter.role =
          role.trim();
      }

      if (experienceLevel) {
        filter.experienceLevel =
          experienceLevel.trim();
      }

      if (interviewType) {
        filter.interviewType =
          interviewType.trim();
      }

      if (category) {
        filter.category =
          category.trim();
      }

      if (difficulty) {
        filter.difficulty =
          difficulty.trim();
      }

      // -------------------------------------------------------
      // SAFE LIMIT
      // -------------------------------------------------------

      const safeLimit =
        Math.min(
          Math.max(
            parseInt(
              limit,
              10
            ) || 100,
            1
          ),
          100
        );

      // -------------------------------------------------------
      // FETCH QUESTIONS
      // -------------------------------------------------------

      const questions =
        await CareerQuestion.find(
          filter
        )
          .sort({
            createdAt: 1,
          })
          .limit(
            safeLimit
          )
          .lean();

      // -------------------------------------------------------
      // NORMALIZE QUESTIONS
      // -------------------------------------------------------

      const normalizedQuestions =
        questions.map(
          normalizeQuestion
        );

      // -------------------------------------------------------
      // RESPONSE
      // -------------------------------------------------------

      return res.status(200).json({
        success: true,

        count:
          normalizedQuestions.length,

        questions:
          normalizedQuestions,
      });
    } catch (error) {
      console.error(
        "Career Question Bank Error:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          "Failed to load Question Bank.",
      });
    }
  }
);

// ===========================================================
// GET /api/career-questions/random
//
// Returns one random active question matching the filters.
// ===========================================================

router.get(
  "/random",
  protect,
  async (req, res) => {
    try {
      const {
        role,
        experienceLevel,
        interviewType,
        category,
        difficulty,
      } = req.query;

      // -------------------------------------------------------
      // BUILD MATCH FILTER
      // -------------------------------------------------------

      const match = {
        isActive: true,
      };

      if (role) {
        match.role =
          role.trim();
      }

      if (experienceLevel) {
        match.experienceLevel =
          experienceLevel.trim();
      }

      if (interviewType) {
        match.interviewType =
          interviewType.trim();
      }

      if (category) {
        match.category =
          category.trim();
      }

      if (difficulty) {
        match.difficulty =
          difficulty.trim();
      }

      // -------------------------------------------------------
      // RANDOM QUESTION
      // -------------------------------------------------------

      const result =
        await CareerQuestion.aggregate([
          {
            $match:
              match,
          },

          {
            $sample: {
              size: 1,
            },
          },
        ]);

      const question =
        result[0] || null;

      // -------------------------------------------------------
      // NO QUESTION FOUND
      // -------------------------------------------------------

      if (!question) {
        return res.status(200).json({
          success: true,

          question:
            null,
        });
      }

      // -------------------------------------------------------
      // NORMALIZE QUESTION
      // -------------------------------------------------------

      const normalizedQuestion =
        normalizeQuestion(
          question
        );

      // -------------------------------------------------------
      // RESPONSE
      // -------------------------------------------------------

      return res.status(200).json({
        success: true,

        question:
          normalizedQuestion,
      });
    } catch (error) {
      console.error(
        "Random Career Question Error:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          "Failed to load a random Question Bank question.",
      });
    }
  }
);

// ===========================================================
// GET /api/career-questions/:id
// ===========================================================

router.get(
  "/:id",
  protect,
  async (req, res) => {
    try {
      // -------------------------------------------------------
      // VALIDATE ID
      // -------------------------------------------------------

      if (
        !mongoose.Types.ObjectId.isValid(
          req.params.id
        )
      ) {
        return res.status(400).json({
          success: false,

          message:
            "Invalid question ID.",
        });
      }

      // -------------------------------------------------------
      // FIND QUESTION
      // -------------------------------------------------------

      const question =
        await CareerQuestion.findOne({
          _id:
            req.params.id,

          isActive:
            true,
        }).lean();

      // -------------------------------------------------------
      // NOT FOUND
      // -------------------------------------------------------

      if (!question) {
        return res.status(404).json({
          success: false,

          message:
            "Question not found.",
        });
      }

      // -------------------------------------------------------
      // NORMALIZE QUESTION
      // -------------------------------------------------------

      const normalizedQuestion =
        normalizeQuestion(
          question
        );

      // -------------------------------------------------------
      // RESPONSE
      // -------------------------------------------------------

      return res.status(200).json({
        success: true,

        question:
          normalizedQuestion,
      });
    } catch (error) {
      console.error(
        "Career Question By ID Error:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          "Failed to load the question.",
      });
    }
  }
);

// ===========================================================
// EXPORT
// ===========================================================

export default router;