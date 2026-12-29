import { db } from "../../connect.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { getAuthCookieOptions, JWT_EXPIRES_IN } from "../../utils/authCookie.js";

export const adminLogin = (req, res) => {
  const hubId = Number(req.body.hub_id);
  if (!Number.isInteger(hubId) || hubId <= 0) {
    return res.status(400).json("Valid hub_id is required");
  }
  if (!req.body.password || typeof req.body.password !== "string") {
    return res.status(400).json("Password is required");
  }

  const q = "SELECT * FROM admin WHERE hub_id = ?";
  db.query(q, [hubId], (err, data) => {
    if (err) {
      console.error("Admin login query failed:", err);
      return res.status(500).json("Internal server error");
    }
    if (!data.length) return res.status(401).json("Admin Not Found");
    const passwordMatch = bcrypt.compareSync(
      req.body.password,
      data[0].password,
    );
    if (!passwordMatch) return res.status(401).json("Wrong Password!");
    const token = jwt.sign(
      { id: data[0].hub_id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN },
    );
    return res
      .cookie("accessToken", token, getAuthCookieOptions())
      .status(200)
      .json("Successfully Logged in as a Admin");
  });
};
