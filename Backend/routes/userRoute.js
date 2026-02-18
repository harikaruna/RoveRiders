import express from "express";
import { registerUser } from "../controllers/userController/registerUser.js";
import { loginUser } from "../controllers/userController/loginUser.js";
import { verifyToken } from "../verifyToken.js";
import { logoutUser } from "../controllers/userController/logoutUser.js";
import { verifyUser } from "../controllers/userController/verifyUser.js";
import { cityDropdown, hubDropdown } from "../controllers/userController/findDropdown.js";
import { findBikes } from "../controllers/userController/findBikes.js";

const router = express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser);
router.post("/logout",logoutUser);
router.post("/verify",verifyToken,verifyUser);
router.post("/cityDropdown",cityDropdown);
router.post("/hubDropdown",hubDropdown);
router.post("/findBikes",findBikes);

export default router;

