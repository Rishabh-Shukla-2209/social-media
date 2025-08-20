import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "social_media" });
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.log("❌ database connection unsuccessful", error);
    process.exit(1);
  }
};

export default connectDB;
