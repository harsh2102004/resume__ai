import mongoose from "mongoose";

const connectDB = async () => {
    try{
        const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

        if (!mongoUri) {
            throw new Error("Missing MONGO_URI or MONGODB_URI in server/.env");
        }

        await mongoose.connect(mongoUri);
        console.log("MongoDB connected");
    }catch(error){
        console.error("MongoDB connection failed", error.message);
        process.exit(1);
    }
};

export default connectDB;
