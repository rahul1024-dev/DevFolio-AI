import Resume from "../models/Resume.js";

// =========================================================
// HELPER
// =========================================================

const getResumeData = (body = {}) => {
  return {
    fullName: body.fullName || "",
    title: body.title || "",

    email: body.email || "",
    phone: body.phone || "",
    location: body.location || "",

    linkedin: body.linkedin || "",
    github: body.github || "",
    portfolio: body.portfolio || "",

    summary: body.summary || "",
    objective: body.objective || "",

    skills: {
      technical: Array.isArray(body.skills?.technical)
        ? body.skills.technical
        : [],

      tools: Array.isArray(body.skills?.tools)
        ? body.skills.tools
        : [],

      core: Array.isArray(body.skills?.core)
        ? body.skills.core
        : [],
    },

    experience: Array.isArray(body.experience)
      ? body.experience
      : [],

    projects: Array.isArray(body.projects)
      ? body.projects
      : [],

    education: Array.isArray(body.education)
      ? body.education
      : [],

    certifications: Array.isArray(body.certifications)
      ? body.certifications
      : [],

    achievements: Array.isArray(body.achievements)
      ? body.achievements
      : [],

    theme: [
      "professional",
      "modern",
      "minimal",
      "creative",
      "executive",
    ].includes(body.theme)
      ? body.theme
      : "professional",
  };
};

// =========================================================
// CREATE RESUME
// =========================================================

export const createResume = async (req, res) => {
  try {
    const resumeData = getResumeData(req.body);

    if (!resumeData.fullName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Full name is required.",
      });
    }

    const resume = await Resume.create({
      ...resumeData,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Resume saved successfully!",
      resume,
    });
  } catch (error) {
    console.error("Create resume error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// GET ALL RESUMES
// =========================================================

export const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({
      user: req.user.id,
    }).sort({
      updatedAt: -1,
    });

    // =====================================================
    // TEMPORARY DEBUG LOGS
    // =====================================================

    console.log(
      "========================================"
    );

    console.log(
      "GET RESUMES USER ID:",
      req.user.id
    );

    console.log(
      "GET RESUMES COUNT:",
      resumes.length
    );

    console.log(
      "GET RESUMES DATA:",
      resumes
    );

    console.log(
      "========================================"
    );

    res.status(200).json({
      success: true,
      resumes,
    });
  } catch (error) {
    console.error("Get resumes error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// GET RESUME BY ID
// =========================================================

export const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    res.status(200).json({
      success: true,
      resume,
    });
  } catch (error) {
    console.error("Get resume by ID error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// UPDATE RESUME
// =========================================================

export const updateResume = async (req, res) => {
  try {
    const resumeData = getResumeData(req.body);

    if (!resumeData.fullName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Full name is required.",
      });
    }

    const resume = await Resume.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },

      resumeData,

      {
        new: true,
        runValidators: true,
      }
    );

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume updated successfully!",
      resume,
    });
  } catch (error) {
    console.error("Update resume error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// DELETE RESUME
// =========================================================

export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume deleted successfully!",
    });
  } catch (error) {
    console.error("Delete resume error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};