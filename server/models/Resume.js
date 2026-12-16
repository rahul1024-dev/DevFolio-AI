import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    // =========================================================
    // USER
    // =========================================================

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // =========================================================
    // PERSONAL INFORMATION
    // =========================================================

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      default: "",
      trim: true,
    },

    email: {
      type: String,
      default: "",
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    location: {
      type: String,
      default: "",
      trim: true,
    },

    linkedin: {
      type: String,
      default: "",
      trim: true,
    },

    github: {
      type: String,
      default: "",
      trim: true,
    },

    portfolio: {
      type: String,
      default: "",
      trim: true,
    },

    // =========================================================
    // PROFESSIONAL SUMMARY
    // =========================================================

    summary: {
      type: String,
      default: "",
      trim: true,
    },

    // =========================================================
    // LEGACY OBJECTIVE
    // Kept temporarily so old resumes do not lose this data.
    // =========================================================

    objective: {
      type: String,
      default: "",
      trim: true,
    },

    // =========================================================
    // SKILLS
    //
    // New structure:
    //
    // {
    //   technical: [],
    //   tools: [],
    //   core: []
    // }
    //
    // Mixed keeps compatibility with older saved resumes.
    // =========================================================

    skills: {
      type: mongoose.Schema.Types.Mixed,

      default: () => ({
        technical: [],
        tools: [],
        core: [],
      }),
    },

    // =========================================================
    // EXPERIENCE
    //
    // Example:
    //
    // [
    //   {
    //     company: "",
    //     role: "",
    //     location: "",
    //     startDate: "",
    //     endDate: "",
    //     current: false,
    //     bullets: []
    //   }
    // ]
    // =========================================================

    experience: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    // =========================================================
    // PROJECTS
    //
    // Example:
    //
    // [
    //   {
    //     name: "",
    //     technologies: "",
    //     description: "",
    //     bullets: [],
    //     link: ""
    //   }
    // ]
    // =========================================================

    projects: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    // =========================================================
    // EDUCATION
    //
    // Example:
    //
    // [
    //   {
    //     degree: "",
    //     institution: "",
    //     branch: "",
    //     location: "",
    //     startDate: "",
    //     endDate: "",
    //     cgpa: ""
    //   }
    // ]
    // =========================================================

    education: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    // =========================================================
    // CERTIFICATIONS
    //
    // Example:
    //
    // [
    //   {
    //     name: "",
    //     issuer: "",
    //     year: ""
    //   }
    // ]
    // =========================================================

    certifications: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    // =========================================================
    // ACHIEVEMENTS
    // =========================================================

    achievements: {
      type: [String],
      default: [],
    },

    // =========================================================
    // RESUME THEME
    // =========================================================

    theme: {
      type: String,

      enum: [
        "professional",
        "modern",
        "minimal",
        "creative",
        "executive",
      ],

      default: "professional",
    },
  },

  {
    timestamps: true,
  }
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;