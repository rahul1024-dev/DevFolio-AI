import mongoose from "mongoose";

const careerQuestionSchema = new mongoose.Schema(
  {
    // =======================================================
    // TARGET ROLE
    // =======================================================

    role: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      index: true,
    },

    // =======================================================
    // EXPERIENCE LEVEL
    // =======================================================

    experienceLevel: {
      type: String,
      enum: [
        "fresher",
        "experienced professional",
      ],
      required: true,
      index: true,
    },

    // =======================================================
    // INTERVIEW TYPE
    // =======================================================

    interviewType: {
      type: String,
      enum: [
        "HR",
        "Technical",
        "Role-Specific",
        "Behavioral",
        "Managerial",
        "Group Discussion",
      ],
      required: true,
      index: true,
    },

    // =======================================================
    // QUESTION CATEGORY
    // =======================================================

    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      index: true,
    },

    // =======================================================
    // DIFFICULTY
    // =======================================================

    difficulty: {
      type: String,
      enum: [
        "Easy",
        "Medium",
        "Hard",
      ],
      default: "Medium",
      index: true,
    },

    // =======================================================
    // QUESTION
    // =======================================================

    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },

    // =======================================================
    // REFERENCE POINTS
    // =======================================================
    // These are guidance points shown BEFORE the candidate
    // answers the question.
    //
    // Each question should have its own reference points.
    // They should guide the candidate without giving away
    // the complete sample answer.

    referencePoints: {
      type: [String],
      default: [],
    },

    // =======================================================
    // SAMPLE ANSWER
    // =======================================================
    // This is intentionally NOT called "correctAnswer".
    // Multiple answers can be valid in interviews.

    sampleAnswer: {
      type: String,
      required: true,
      trim: true,
      maxlength: 6000,
    },

    // =======================================================
    // EXPLANATION
    // =======================================================

    explanation: {
      type: String,
      default: "",
      trim: true,
      maxlength: 6000,
    },

    // =======================================================
    // KEY POINTS
    // =======================================================

    keyPoints: {
      type: [String],
      default: [],
    },

    // =======================================================
    // TAGS
    // =======================================================

    tags: {
      type: [String],
      default: [],
    },

    // =======================================================
    // ACTIVE STATUS
    // =======================================================

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    // =======================================================
    // CONTENT VERSION
    // =======================================================

    version: {
      type: Number,
      default: 1,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

// ===========================================================
// COMPOUND INDEX
// ===========================================================
// Makes filtering efficient by:
// Role + Experience + Interview Type +
// Category + Difficulty

careerQuestionSchema.index({
  role: 1,
  experienceLevel: 1,
  interviewType: 1,
  category: 1,
  difficulty: 1,
});

// ===========================================================
// ACTIVE QUESTION LOOKUP INDEX
// ===========================================================

careerQuestionSchema.index({
  role: 1,
  experienceLevel: 1,
  interviewType: 1,
  isActive: 1,
});

// ===========================================================
// MODEL
// ===========================================================

const CareerQuestion = mongoose.model(
  "CareerQuestion",
  careerQuestionSchema
);

export default CareerQuestion;