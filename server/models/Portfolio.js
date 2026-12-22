
import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    // ==========================================
    // USER
    // ==========================================

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ==========================================
    // PORTFOLIO USERNAME
    // ==========================================

    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    // ==========================================
    // PORTFOLIO THEMES
    // ==========================================

    theme: {
      type: String,
      enum: [
        // Existing themes
        "professional",
        "midnight",
        "purple",
        "emerald",
        "crimson",
        "light",

        // Premium portfolio templates
        "emerald-tech",
        "creative-flame",
        "golden-developer",
        "ivory-studio",
        "midnight-orange",
        "editorial-split",
        "horizon",
        "alpine-minimal",
        "pure-canvas",
        "noir-creative",
      ],
      default: "professional",
    },

    // ==========================================
    // PERSONAL DETAILS
    // ==========================================

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    // ==========================================
    // SOCIAL LINKS
    // ==========================================

    github: {
      type: String,
      default: "",
    },

    linkedin: {
      type: String,
      default: "",
    },

    website: {
      type: String,
      default: "",
    },

    // ==========================================
    // PROFILE IMAGE
    // ==========================================

    profileImage: {
      type: String,
      default: "",
    },

    // ==========================================
    // ABOUT
    // ==========================================

    about: {
      type: String,
      default: "",
    },

    objective: {
      type: String,
      default: "",
    },

    // ==========================================
    // EXPERIENCE
    // ==========================================

    experiences: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    // ==========================================
    // SKILLS
    // ==========================================

    skills: {
      type: mongoose.Schema.Types.Mixed,
      default: () => ({
        languages: [],
        frontend: [],
        backend: [],
        database: [],
        tools: [],
      }),
    },

    // ==========================================
    // PROJECTS
    // ==========================================

    projects: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    // ==========================================
    // EDUCATION
    // ==========================================

    education: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    // ==========================================
    // CERTIFICATES
    // ==========================================

    certificates: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    // ==========================================
    // CODING PROFILES
    // ==========================================

    leetcode: {
      type: String,
      default: "",
    },

    hackerrank: {
      type: String,
      default: "",
    },

    codechef: {
      type: String,
      default: "",
    },

    codeforces: {
      type: String,
      default: "",
    },

    // ==========================================
    // OTHER SOCIAL PROFILES
    // ==========================================

    twitter: {
      type: String,
      default: "",
    },

    instagram: {
      type: String,
      default: "",
    },

    // ==========================================
    // PUBLISH STATUS
    // ==========================================

    searchIndexable: {
      type: Boolean,
      default: false,
    },

    published: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// ==========================================
// INDEX FOR USER PORTFOLIOS
// ==========================================

portfolioSchema.index({
  user: 1,
  updatedAt: -1,
});

// ==========================================
// EXPORT MODEL
// ==========================================

const Portfolio = mongoose.model(
  "Portfolio",
  portfolioSchema
);

export default Portfolio;
