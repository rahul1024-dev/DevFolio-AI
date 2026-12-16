import mongoose from "mongoose";
import dns from "dns";

// =========================================================
// DNS FIX FOR MONGODB ATLAS
// =========================================================

dns.setServers([
  "8.8.8.8",
  "1.1.1.1",
]);

// =========================================================
// CONNECT TO MONGODB
// =========================================================

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");

    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error("MONGO_URI is missing from the .env file");
    }

    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:");
    console.error(error);

    // Stop the server because MongoDB is required
    process.exit(1);
  }
};

export default connectDB;