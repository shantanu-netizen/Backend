import express from 'express'
import router from './src/route.mjs';
import mongoose from 'mongoose';
const app = express();
app.use(express.json());
mongoose.connect("mongodb+srv://shantanupratap58_db_user:shantanumongo05@cluster0.6t87wgg.mongodb.net/Day4").then(()=>console.log("connect to database")).catch((err)=>console.log(err))
app.use('/',router);
app.listen(8080, () => {
    console.log("server started at port 8080")
})