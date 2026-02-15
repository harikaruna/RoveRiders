import express from "express";
import "dotenv/config"
import userRoute from "./routes/userRoute.js"
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/user",userRoute)

app.listen(process.env.PORT || 3000,()=>{
    console.log("Server is live")
})

