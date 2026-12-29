import { db } from "../../connect.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { normalizeIndianPhone } from "../../utils/validatePhone.js";
import { getAuthCookieOptions, JWT_EXPIRES_IN } from "../../utils/authCookie.js";

export const loginUser = (req, res) => {
  const normalizedPhone = normalizeIndianPhone(req.body.user_phone);
  if (!normalizedPhone) {
    return res
      .status(400)
      .json("Please enter a valid 10-digit Indian phone number.");
  }
  if (!req.body.user_password || typeof req.body.user_password !== "string") {
    return res.status(400).json("Password is required.");
  }

  const q = "SELECT * FROM user WHERE user_phone = ?";
  db.query(q, [normalizedPhone], (err, data) => {
    if (err) {
      console.error("User login query failed:", err);
      return res.status(500).json("Unable to sign in right now.");
    }
    if (!data.length) return res.status(401).json("Invalid phone or password");
    const matchPass = bcrypt.compareSync(
      req.body.user_password,
      data[0].user_password,
    );
    if (!matchPass) return res.status(401).json("Invalid phone or password");
    const token = jwt.sign(
      { id: data[0].user_id, role: "user" },
      process.env.JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN },
    );
    return res
      .cookie("accessToken", token, getAuthCookieOptions())
      .status(200)
      .json({
        user_id: data[0].user_id,
        user_name: data[0].user_name,
        user_verified: data[0].user_verified,
      });
  });
};
