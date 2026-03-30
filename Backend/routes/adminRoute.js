import express from "express";
import { adminLogin } from "../controllers/adminContoller/loginAdmin.js";
import { adminRegister } from "../controllers/adminContoller/registerAdmin.js";
import { cityDropdown, hubDropdown } from "../controllers/commonContoller/findDropdown.js";
import { logout } from "../controllers/commonContoller/logout.js";
import { verifyToken } from "../controllers/commonContoller/verifyToken.js";
import { verifyAdminLogin } from "../controllers/adminContoller/verifyAdminLogin.js";
import { findBookedBikes } from "../controllers/adminContoller/findBookedBikes.js";
import { makeBikePicked } from "../controllers/adminContoller/makeBikePicked.js";
import { findPickedBikes } from "../controllers/adminContoller/findPickedBikes.js";
import { makeBikeDropped } from "../controllers/adminContoller/makeBikeDropped.js";
import { findAllBikes } from "../controllers/adminContoller/findAllBikes.js";
import { inMaintenance , currentlyPicked , availableBikes , hubDetails} from "../controllers/adminContoller/adminDashboard.js";
import { toggleBikeMaintenance } from "../controllers/adminContoller/toggleBikeMaintenance.js";
import { autoCancelExpiredBookings } from "../controllers/adminContoller/autoCancelExpired.js";
import { finalizeDropped } from "../controllers/adminContoller/finalizeDropped.js";

const router = express.Router();


router.post("/login",adminLogin);
router.post("/register",adminRegister);
router.post("/logout",logout)
router.post("/cityDropDown",cityDropdown)
router.post("/hubDropDown",hubDropdown)

router.post("/allBikes",verifyToken,findAllBikes)
router.post("/toggleBikeMaintenance",verifyToken,toggleBikeMaintenance)
router.post("/verify",verifyToken,verifyAdminLogin)
router.post("/bookedBikes",verifyToken,findBookedBikes)
router.post("/pickedBikes",verifyToken,findPickedBikes)
router.post("/makeBikePicked",verifyToken,makeBikePicked)
router.post("/makeBikeDropped",verifyToken,makeBikeDropped)
router.post("/finalizeDropped",verifyToken,finalizeDropped)
router.post("/autoCancelExpired",autoCancelExpiredBookings)


//Dashboard
router.post("/inMaintenance",verifyToken,inMaintenance)
router.post("/currentlyPicked",verifyToken,currentlyPicked)
router.post("/availableBikes",verifyToken,availableBikes)
router.post("/hubDetails",verifyToken,hubDetails)



export default router;  