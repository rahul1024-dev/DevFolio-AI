
import mongoose from "mongoose";

// =========================================================
// DISCUSSION MESSAGE SCHEMA
// =========================================================

const discussionMessageSchema = new mongoose.Schema(
  {
    speaker: {
      type: String,
      enum: [
        "student",
        "participant1",
        "participant2",
        "participant3",
        "moderator",
      ],
      required: true,
    },

    speakerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },

    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    _id: false,
  }
);

// =========================================================
// GROUP DISCUSSION EVALUATION SCHEMA
// =========================================================

const groupDiscussionEvaluationSchema = new mongoose.Schema(
  {
    communication: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    clarity: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    relevance: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    reasoning: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    opinionSupport: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    counterArgumentHandling: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    listeningResponsiveness: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    participation: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    collaboration: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    professionalBehavior: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    adaptability: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    overallScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    strengths: {
      type: [String],
      default: [],
      validate: {
        validator: (items) =>
          items.length <= 10 &&
          items.every(
            (item) =>
              typeof item === "string" &&
              item.trim().length <= 500
          ),
        message:
          "Strengths must contain at most 10 items of 500 characters each.",
      },
    },

    improvements: {
      type: [String],
      default: [],
      validate: {
        validator: (items) =>
          items.length <= 10 &&
          items.every(
            (item) =>
              typeof item === "string" &&
              item.trim().length <= 500
          ),
        message:
          "Improvements must contain at most 10 items of 500 characters each.",
      },
    },

    discussionSummary: {
      type: String,
      default: "",
      trim: true,
      maxlength: 3000,
    },

    detailedFeedback: {
      type: String,
      default: "",
      trim: true,
      maxlength: 5000,
    },

    betterApproach: {
      type: String,
      default: "",
      trim: true,
      maxlength: 3000,
    },

    recommendations: {
      type: [String],
      default: [],
      validate: {
        validator: (items) =>
          items.length <= 10 &&
          items.every(
            (item) =>
              typeof item === "string" &&
              item.trim().length <= 500
          ),
        message:
          "Recommendations must contain at most 10 items of 500 characters each.",
      },
    },
  },
  {
    _id: false,
  }
);

// =========================================================
// GROUP DISCUSSION SESSION SCHEMA
// =========================================================

const groupDiscussionSessionSchema = new mongoose.Schema(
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
      maxlength: 200,
    },

    topic: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    discussion: {
      type: [discussionMessageSchema],
      default: [],
      validate: {
        validator: (messages) =>
          messages.length <= 60,
        message:
          "A discussion cannot contain more than 60 messages.",
      },
    },

    evaluation: {
      type: groupDiscussionEvaluationSchema,
      default: null,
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

// =========================================================
// MODEL
// =========================================================

const GroupDiscussionSession = mongoose.model(
  "GroupDiscussionSession",
  groupDiscussionSessionSchema
);

export default GroupDiscussionSession;
