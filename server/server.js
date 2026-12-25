import dotenv from "dotenv";
import mongoose from "mongoose";

import app from "./app.js";
import connectDB from "./config/db.js";

import {
  startMediaCleanup,
  stopMediaCleanup,
} from "./services/mediaCleanup.js";

/* =====================================================
   ENVIRONMENT CONFIGURATION
===================================================== */

dotenv.config();

const PORT = process.env.PORT || 5000;

let server = null;
let isShuttingDown = false;

/* =====================================================
   START DEVFOLIO AI BACKEND
===================================================== */

const startServer = async () => {
  try {
    console.log("========================================");
    console.log("🚀 Starting DevFolio-AI Backend...");
    console.log("========================================");

    /* CONNECT TO MONGODB */

    console.log("⏳ Connecting to MongoDB...");

    await connectDB();

    console.log("✅ MongoDB connection established");

    /* START EXPRESS SERVER */

    server = app.listen(PORT, "0.0.0.0", () => {
      console.log("========================================");
      console.log("✅ DevFolio-AI Backend Running");
      console.log("========================================");

      console.log(`🚀 Server running on port ${PORT}`);

      console.log(`🌐 API: http://localhost:${PORT}`);

      console.log(
        `📚 Career Questions: http://localhost:${PORT}/api/career-questions`
      );

      console.log(
        `📩 Contact API: http://localhost:${PORT}/api/contact`
      );

      console.log(
        `🖼️ Media API: http://localhost:${PORT}/api/media`
      );

      console.log("========================================");

      /* START AUTOMATIC MEDIA CLEANUP */

      startMediaCleanup();
    });

    /* HANDLE SERVER ERRORS */

    server.on("error", (error) => {
      console.error("❌ HTTP server error:", error);

      void shutdown("SERVER_ERROR", 1);
    });

  } catch (error) {
    console.error("❌ Server startup failed:");
    console.error(error);

    await shutdown("STARTUP_ERROR", 1);
  }
};

/* =====================================================
   GRACEFUL SHUTDOWN
===================================================== */

const shutdown = async (signal, exitCode = 0) => {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;

  console.log(
    `\n${signal} received. Shutting down...`
  );

  /* FORCE SHUTDOWN IF SERVER DOES NOT CLOSE */

  const forceShutdown = setTimeout(() => {
    console.error("❌ Graceful shutdown timed out.");

    process.exit(1);
  }, 30000);

  forceShutdown.unref();

  try {
    /* STOP ACCEPTING NEW HTTP REQUESTS */

    const closeHttpServer = server?.listening
      ? new Promise((resolve, reject) => {
          server.close((error) => {
            if (error) {
              return reject(error);
            }

            console.log("✅ HTTP server closed");

            resolve();
          });
        })
      : Promise.resolve();

    /* STOP MEDIA CLEANUP SERVICE */

    await Promise.all([
      closeHttpServer,
      stopMediaCleanup(),
    ]);

    /* CLOSE MONGODB CONNECTION */

    await mongoose.disconnect();

    console.log("✅ MongoDB connection closed");

    console.log("✅ DevFolio-AI shutdown completed");

    clearTimeout(forceShutdown);

    process.exit(exitCode);

  } catch (error) {
    console.error("❌ Shutdown error:", error);

    clearTimeout(forceShutdown);

    process.exit(1);
  }
};

/* =====================================================
   PROCESS SIGNAL HANDLERS
===================================================== */

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});

/* =====================================================
   START SERVER
===================================================== */

startServer();