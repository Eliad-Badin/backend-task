import mongoose from "mongoose";

export async function connectDB() {
    try{
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected: ${connection.connection.host}/${connection.connection.name}`);
    } catch (err){
        console.error("MongoDB connection error: ", err.message);
        process.exit(1);
    }
}