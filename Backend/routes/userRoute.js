import express from "express";
import { registerUser } from "../controllers/userController/registerUser.js";
import { loginUser } from "../controllers/userController/loginUser.js";
import { requireUser, verifyToken } from "../controllers/commonController/verifyToken.js";
import { logout } from "../controllers/commonController/logout.js";
import { getUserProfile, verifyUser } from "../controllers/userController/verifyUser.js";
import { cityDropdown, hubDropdown } from "../controllers/commonController/findDropdown.js";
import { findBikes } from "../controllers/userController/findBikes.js";
import { bookBike } from "../controllers/userController/bookBike.js";
import { bikeDetails } from "../controllers/userController/bikeDetails.js";
import { findUserBookings } from "../controllers/userController/findUserBookings.js";
import { cancelUserBooking } from "../controllers/userController/cancelUserBooking.js";
import { createRateLimiter } from "../middleware/rateLimit.js";

const router = express.Router();
const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: "Too many authentication attempts. Please try again later.",
});

router.post("/register", authRateLimiter, registerUser);
router.post("/login", authRateLimiter, loginUser);
router.post("/logout", logout);

router.get("/me", verifyToken, requireUser, getUserProfile);
router.post("/verify", verifyToken, requireUser, verifyUser);
router.post("/cityDropdown", verifyToken, requireUser, cityDropdown);
router.post("/hubDropdown", verifyToken, requireUser, hubDropdown);
router.post("/findBikes", verifyToken, requireUser, findBikes);
router.post("/bookBike", verifyToken, requireUser, bookBike);
router.post("/bike/", verifyToken, requireUser, bikeDetails);
router.post("/bookings", verifyToken, requireUser, findUserBookings);
router.post("/cancelBooking", verifyToken, requireUser, cancelUserBooking);

export default router;
