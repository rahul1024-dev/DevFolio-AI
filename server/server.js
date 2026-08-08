// ====================== DNS FIX FOR MONGODB ATLAS ======================
import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
// ======================================================================

import dotenv from "dotenv";

dotenv.config();

console.log("GROQ_API_KEY =", process.env.GROQ_API_KEY);

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js"; // ⭐ NEW

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/portfolio", portfolioRoutes); // ⭐ NEW

// Test Route
app.get("/", (req, res) => {
  res.send("🚀 DevFolio API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});