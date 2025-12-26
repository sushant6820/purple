import mongoose from "mongoose";;
import dotenv from "dotenv";

dotenv.config();

const mongourl = process.env.MONGO_URL;


let dbConnect =async(req, res)=>{
    try {
        await mongoose.connect(mongourl);
        console.log("connected to database")
    } catch (error) {
        console.log("error while connecting to database")
    }
}

export default dbConnect;