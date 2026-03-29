import express from "express";
import { registerUser } from "../controllers/userController/registerUser.js";
import { loginUser } from "../controllers/userController/loginUser.js";
import { verifyToken } from "../controllers/commonContoller/verifyToken.js";
import {logout} from "../controllers/commonContoller/logout.js";
import { verifyUser } from "../controllers/userController/verifyUser.js";
import { cityDropdown, hubDropdown } from "../controllers/commonContoller/findDropdown.js";
import { findBikes } from "../controllers/userController/findBikes.js";
import { bookBike } from "../controllers/userController/bookBike.js";
import { bikeDetails } from "../controllers/userController/bikeDetails.js";
import { makePayment } from "../controllers/userController/makePayments.js";
import { findUserBookings } from "../controllers/userController/findUserBookings.js";
import { cancelUserBooking } from "../controllers/userController/cancelUserBooking.js";

const router = express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser);
router.post("/logout",logout);

router.post("/verify",verifyToken,verifyUser);
router.post("/cityDropdown",verifyToken,cityDropdown);
router.post("/hubDropdown",verifyToken,hubDropdown);
router.post("/findBikes",verifyToken,findBikes);
router.post("/bookBike",verifyToken,bookBike)
router.post("/bike/",verifyToken,bikeDetails)
router.post("/payment/",verifyToken,makePayment)
router.post("/bookings",verifyToken,findUserBookings)
router.post("/cancelBooking",verifyToken,cancelUserBooking)

export default router;

