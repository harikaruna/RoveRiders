import express from "express";
import { registerUser } from "../controllers/userController/register.js";
import { loginUser } from "../controllers/userController/login.js";
import { verifyToken } from "../verifyToken.js";

const router = express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser);


export default router;

