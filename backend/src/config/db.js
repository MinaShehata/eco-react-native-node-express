import {ENV} from "./env.js"
import mongoose from "mongoose";

export const connectDB = async() => {
    try {
        const conn = await mongoose.connect(ENV.DB_URL);
        console.log("connected to DB Successfully ${conn.connection.host}");
    } catch (error) {
        console.error("Error connecting to DB");
        process.exit(1);
    }
}