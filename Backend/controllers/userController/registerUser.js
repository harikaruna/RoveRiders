import { db } from "../../connect.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { normalizeIndianPhone } from "../../utils/validatePhone.js";
import { getAuthCookieOptions, JWT_EXPIRES_IN } from "../../utils/authCookie.js";

const MIN_PASSWORD_LENGTH = 6;

export const registerUser = (req, res) => {
  const userName = String(req.body.user_name || "").trim();
  const normalizedPhone = normalizeIndianPhone(req.body.user_phone);
  const password = req.body.user_password;

  if (!userName) {
    return res.status(400).json("Name is required.");
  }
  if (!normalizedPhone) {
    return res
      .status(400)
      .json("Please enter a valid 10-digit Indian phone number.");
  }
  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    return res
      .status(400)
      .json(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
  }

  const q = "SELECT user_id FROM user WHERE user_phone = ?";
  db.query(q, [normalizedPhone], (err, data) => {
    if (err) {
      console.error("User lookup failed:", err);
      return res.status(500).json("Unable to create account right now.");
    }
    if (data.length) return res.status(409).json("User already exists!");

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const insertSql =
      "INSERT INTO user (user_name, user_phone, user_password, user_created_at) VALUES (?, ?, ?, NOW())";
    const values = [userName, normalizedPhone, hashedPassword];
    db.query(insertSql, values, (err, data) => {
      if (err) {
        console.error("User insert failed:", err);
        if (err?.errno === 1062) return res.status(409).json("User already exists!");
        return res.status(500).json("Unable to create account right now.");
      }
      const token = jwt.sign(
        { id: data.insertId, role: "user" },
        process.env.JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN },
      );
      return res
        .cookie("accessToken", token, getAuthCookieOptions())
        .status(200)
        .json({
          user_name: userName,
          user_id: data.insertId,
          user_verified: 0,
        });
    });
  });
};
