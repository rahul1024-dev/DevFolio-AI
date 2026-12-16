import mongoose from "mongoose";

const interviewQuestionSchema = new mongoose.Schema(
  {
    questionNumber: {
      type: Number,
      required: true,
    },

    question: {
      type: String,
      required: true,
      trim: true,
    },

    questionType: {
      type: String,
      default: "",
      trim: true,
    },

    difficulty: {
      type: String,
      default: "Medium",
      trim: true,
    },

    answer: {
      type: String,
      default: "",
      trim: true,
    },

    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    rating: {
      type: String,
      default: "",
      trim: true,
    },

    strengths: {
      type: [String],
      default: [],
    },

    improvements: {
      type: [String],
      default: [],
    },

    betterApproach: {
      type: String,
      default: "",
      trim: true,
    },

    sampleImprovedAnswer: {
      type: String,
      default: "",
      trim: true,
    },

    followUpQuestion: {
      type: String,
      default: "",
      trim: true,
    },

    followUpAnswer: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    _id: false,
  }
);

const interviewSessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    experience: {
      type: String,
      enum: ["fresher", "experienced professional"],
      required: true,
      trim: true,
    },

    targetRole: {
      type: String,
      required: true,
      trim: true,
    },

    interviewType: {
      type: String,
      required: true,
      trim: true,
    },

    // -------------------------------------------------------
    // PREPARATION MODE
    // -------------------------------------------------------
    // AI interviews consume the daily AI quota.
    // Question Bank interviews do not.
    // -------------------------------------------------------

    preparationMode: {
      type: String,
      enum: ["ai", "question-bank"],
      default: "ai",
      required: true,
      index: true,
    },

    questions: {
      type: [interviewQuestionSchema],
      default: [],
    },

    overallScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    status: {
      type: String,
      enum: ["in-progress", "completed", "abandoned"],
      default: "in-progress",
      index: true,
    },

    startedAt: {
      type: Date,
      default: Date.now,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const InterviewSession = mongoose.model(
  "InterviewSession",
  interviewSessionSchema
);

export default InterviewSession;

