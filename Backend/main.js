import express from "express";
import "dotenv/config"
import userRoute from "./routes/userRoute.js"
import adminRoute from "./routes/adminRoute.js"
import cookieParser from "cookie-parser";
import cors from "cors"
import { autoCancelExpiredBookings } from "./controllers/adminContoller/autoCancelExpired.js";



const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials : true,
}));

app.use("/user",userRoute)
app.use("/admin",adminRoute)

// Auto-cancel expired bookings every 5 minutes
setInterval(() => {
  autoCancelExpiredBookings();
}, 5 * 60 * 1000);

app.listen(process.env.PORT || 3000,()=>{
    console.log("Server is live")
})

