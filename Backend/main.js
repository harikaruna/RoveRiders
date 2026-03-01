import express from "express";
import "dotenv/config"
import userRoute from "./routes/userRoute.js"
import adminRoute from "./routes/adminRoute.js"
import cookieParser from "cookie-parser";
import cors from "cors"



const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://10.51.91.115:5173",
    credentials : true,
}));

app.use("/user",userRoute)
app.use("/admin",adminRoute)

app.listen(process.env.PORT || 3000,()=>{
    console.log("Server is live")
})

