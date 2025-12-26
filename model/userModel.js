import mongoose from "mongoose";
import { type } from "os";

let userSchema = mongoose.Schema({
    name : {type: String, required : true},
    email : {type: String, required : true, unique: true},
    password : {type: String, required : true},

})

let User = new mongoose.model("User", userSchema);
export default User;