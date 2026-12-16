
import mongoose from "mongoose";

const careerRoadmapProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    career: {
      type: String,
      required: true,
      trim: true,
    },
    completedStages: {
      type: [Number],
      default: [],
      validate: {
        validator: (stages) =>
          stages.every(
            (stage) =>
              Number.isInteger(stage) &&
              stage >= 0 &&
              stage < 6
          ),
        message: "Completed stages must be valid stage indexes.",
      },
    },
  },
  { timestamps: true }
);

careerRoadmapProgressSchema.index(
  { userId: 1, career: 1 },
  { unique: true }
);

const CareerRoadmapProgress = mongoose.model(
  "CareerRoadmapProgress",
  careerRoadmapProgressSchema
);

export default CareerRoadmapProgress;
