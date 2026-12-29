import express from "express";
import { adminLogin } from "../controllers/adminController/loginAdmin.js";
import { adminRegister } from "../controllers/adminController/registerAdmin.js";
import { cityDropdown, hubDropdown } from "../controllers/commonController/findDropdown.js";
import { logout } from "../controllers/commonController/logout.js";
import {
  authorizeAdminRegister,
  requireAdmin,
  verifyToken,
} from "../controllers/commonController/verifyToken.js";
import { verifyAdminLogin } from "../controllers/adminController/verifyAdminLogin.js";
import { findBookedBikes } from "../controllers/adminController/findBookedBikes.js";
import { makeBikePicked } from "../controllers/adminController/makeBikePicked.js";
import { findPickedBikes } from "../controllers/adminController/findPickedBikes.js";
import { findAllBikes } from "../controllers/adminController/findAllBikes.js";
import { inMaintenance, currentlyPicked, availableBikes, hubDetails } from "../controllers/adminController/adminDashboard.js";
import { toggleBikeMaintenance } from "../controllers/adminController/toggleBikeMaintenance.js";
import { autoCancelExpiredBookings } from "../controllers/adminController/autoCancelExpired.js";
import { finalizeDropped } from "../controllers/adminController/finalizeDropped.js";
import { createRateLimiter } from "../middleware/rateLimit.js";

const router = express.Router();
const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: "Too many authentication attempts. Please try again later.",
});

router.post("/login", authRateLimiter, adminLogin);
router.post("/register", authRateLimiter, authorizeAdminRegister, adminRegister);
router.post("/logout", logout);
router.post("/cityDropDown", cityDropdown);
router.post("/hubDropDown", hubDropdown);

router.post("/allBikes", verifyToken, requireAdmin, findAllBikes);
router.post("/toggleBikeMaintenance", verifyToken, requireAdmin, toggleBikeMaintenance);
router.post("/verify", verifyToken, requireAdmin, verifyAdminLogin);
router.post("/bookedBikes", verifyToken, requireAdmin, findBookedBikes);
router.post("/pickedBikes", verifyToken, requireAdmin, findPickedBikes);
router.post("/makeBikePicked", verifyToken, requireAdmin, makeBikePicked);
router.post("/finalizeDropped", verifyToken, requireAdmin, finalizeDropped);
router.post("/autoCancelExpired", verifyToken, requireAdmin, autoCancelExpiredBookings);

// Dashboard
router.post("/inMaintenance", verifyToken, requireAdmin, inMaintenance);
router.post("/currentlyPicked", verifyToken, requireAdmin, currentlyPicked);
router.post("/availableBikes", verifyToken, requireAdmin, availableBikes);
router.post("/hubDetails", verifyToken, requireAdmin, hubDetails);

export default router;
