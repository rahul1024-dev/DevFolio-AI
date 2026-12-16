
import mongoose from "mongoose";

const contactSubmissionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["email", "feedback", "issue", "support"],
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    subject: {
      type: String,
      default: "",
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
    },

    feature: {
      type: String,
      default: "",
    },

    priority: {
      type: String,
      default: "",
    },

    notificationStatus: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const ContactSubmission =
  mongoose.models.ContactSubmission ||
  mongoose.model(
    "ContactSubmission",
    contactSubmissionSchema
  );

export default ContactSubmission;
