import mongoose from "mongoose";

const Connection = async () => {
  try {
    const mongoURL = process.env.MONGOURL;

    if (!mongoURL) {
      console.error("❌ MONGOURL not found in environment");
      process.exit(1);
    }

    console.log("🔗 Connecting to MongoDB...");
    await mongoose.connect(mongoURL);
    console.log("✅ MongoDB connected");

  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); 
  }
};

export default Connection;
