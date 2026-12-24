import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("conected to mongoDB");
  } catch (error) {
    console.error("mongDB connction error", error);
    process.exit(1);
  }
};

export default connectDB;
