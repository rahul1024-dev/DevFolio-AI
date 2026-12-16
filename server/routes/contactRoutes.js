
import express from "express";
import nodemailer from "nodemailer";
import ContactSubmission from "../models/ContactSubmission.js";

const router = express.Router();

const allowedTypes = [
  "email",
  "feedback",
  "issue",
  "support",
];

router.post("/", async (req, res) => {
  try {
    const {
      type,
      name,
      email,
      subject,
      message,
      rating,
      feature,
      priority,
    } = req.body;

    if (!allowedTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact form type.",
      });
    }

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required.",
      });
    }

    const submission = await ContactSubmission.create({
      type,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject?.trim() || "",
      message: message.trim(),
      rating: rating || undefined,
      feature: feature?.trim() || "",
      priority: priority?.trim() || "",
      notificationStatus: "pending",
    });

    try {
      if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        throw new Error("SMTP credentials are missing.");
      }

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to:
          process.env.CONTACT_NOTIFY_EMAIL ||
          "devfolioai.team@gmail.com",
        replyTo: submission.email,
        subject: `DevFolio-AI Contact: ${submission.type}`,
        text: [
          `Type: ${submission.type}`,
          `Name: ${submission.name}`,
          `Email: ${submission.email}`,
          `Subject: ${submission.subject || "N/A"}`,
          `Rating: ${submission.rating || "N/A"}`,
          `Feature: ${submission.feature || "N/A"}`,
          `Priority: ${submission.priority || "N/A"}`,
          "",
          "Message:",
          submission.message,
        ].join("\n"),
      });

      submission.notificationStatus = "sent";
    } catch (mailError) {
      console.error("Contact email error:", mailError.message);
      submission.notificationStatus = "failed";
    }

    await submission.save();

    return res.status(201).json({
      success: true,
      message: "Your submission has been received successfully.",
    });
  } catch (error) {
    console.error("Contact submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your request. Please try again.",
    });
  }
});

export default router;
