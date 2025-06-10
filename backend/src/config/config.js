// read from .env file
import dotenv from 'dotenv';
dotenv.config();

export const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://snehayadav9361:%23Sneha39@cluster0.p8db5vx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
export const PORT = process.env.PORT;
