import mongoose from "mongoose";

const aiInterviewUsageSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    interviewType: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    // India calendar day in YYYY-MM-DD format.
    usageDayKey: {
      type: String,
      required: true,
      trim: true,
    },

    // Only COMPLETED AI interview sessions are counted.
    completedCount: {
      type: Number,
      default: 0,
      min: 0,
      max: 2,
    },

    // Prevent the same interview session from consuming
    // the quota more than once.
    completedSessionIds: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "InterviewSession",
        },
      ],
      default: [],
    },

    lastCompletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// One usage document per user + interview type + India calendar day.
aiInterviewUsageSchema.index(
  {
    user: 1,
    interviewType: 1,
    usageDayKey: 1,
  },
  {
    unique: true,
    name: "unique_ai_interview_daily_usage",
  }
);

const AIInterviewUsage = mongoose.model(
  "AIInterviewUsage",
  aiInterviewUsageSchema
);

export default AIInterviewUsage;