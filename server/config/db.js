import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error("Missing MONGO_URI or MONGODB_URI in server/.env");
    }

    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("MongoDB connected");
  } catch (error) {
    const atlasNetworkHint =
      "If this is MongoDB Atlas, add your current IP address in Atlas Network Access or use a reachable local MongoDB URI.";

    throw new Error(
      `MongoDB connection failed: ${error.message}. ${atlasNetworkHint}`
    );
  }
};

export default connectDB;
