import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await 
        mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB se conecto");
    } catch(error) {
        console.log(" error al conectar", error );
        process.exit(1);
    }
}