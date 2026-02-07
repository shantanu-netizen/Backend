import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: String,
    password: String,
    email: String,
    age: Number,
    phone:String
})
const user = mongoose.model('user', userSchema);
export default user