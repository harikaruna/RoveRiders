import "dotenv/config";
import express from "express";
import userRoute from "./routes/userRoute.js";
import adminRoute from "./routes/adminRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { autoCancelExpiredBookings } from "./controllers/adminController/autoCancelExpired.js";

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is required");
}
if (!process.env.DB_PASSWORD) {
  throw new Error("DB_PASSWORD environment variable is required");
}

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/user", userRoute);
app.use("/admin", adminRoute);

// Auto-cancel expired bookings every 5 minutes
setInterval(() => {
  autoCancelExpiredBookings();
}, 5 * 60 * 1000);

app.listen(process.env.PORT || 3000, () => {
  console.log("Server is live");
});
