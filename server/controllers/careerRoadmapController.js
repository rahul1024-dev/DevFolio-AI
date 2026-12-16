
import CareerRoadmapProgress from "../models/CareerRoadmapProgress.js";

const getProgress = async (req, res) => {
  try {
    const records = await CareerRoadmapProgress.find({
      userId: req.user.id,
    }).select("career completedStages -_id");

    const progress = {};

    for (const record of records) {
      progress[record.career] = record.completedStages;
    }

    return res.json({ success: true, progress });
  } catch (error) {
    console.error("Get career roadmap progress error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to load career roadmap progress.",
    });
  }
};

const saveProgress = async (req, res) => {
  try {
    const { career, completedStages } = req.body;

    if (
      typeof career !== "string" ||
      !career.trim() ||
      career.length > 100 ||
      !Array.isArray(completedStages) ||
      !completedStages.every(
        (stage) =>
          Number.isInteger(stage) &&
          stage >= 0 &&
          stage < 6
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid career roadmap progress data.",
      });
    }

    const uniqueStages = [...new Set(completedStages)];

    const record = await CareerRoadmapProgress.findOneAndUpdate(
      {
        userId: req.user.id,
        career: career.trim(),
      },
      {
        $set: { completedStages: uniqueStages },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.json({
      success: true,
      career: record.career,
      completedStages: record.completedStages,
    });
  } catch (error) {
    console.error("Save career roadmap progress error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to save career roadmap progress.",
    });
  }
};

export { getProgress, saveProgress };
