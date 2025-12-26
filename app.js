import express from "express";
import dotenv from "dotenv";
import dbConnect from "./dbConnect/dbConnection.js";

import userRouter from "./routes/userRoutes.js";
import bodyParser from "body-parser";

dotenv.config();
const app = express();

let port = process.env.PORT || 4009;
app.use(bodyParser.urlencoded({extended: false}));
app.use(express.json())


dbConnect();

app.use("/api", userRouter)


app.listen(port,()=>{
    console.log(`the server is running on port number ${port}`)
})