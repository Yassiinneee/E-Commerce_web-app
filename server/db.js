import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;
  const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/aura_boutique";
  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000, // short timeout so it doesn't hang if no mongo daemon is running
    });
    isConnected = true;
    console.log("Connected to MongoDB via Mongoose successfully.");
  } catch (error) {
    console.warn("MongoDB connection warning: Running in resilient fallback mode (in-memory data store).", error.message);
  }
}

export function getDbStatus() {
  return isConnected;
}
