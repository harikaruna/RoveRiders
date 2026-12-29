import { db } from "../../connect.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { normalizeIndianPhone } from "../../utils/validatePhone.js";
import { getAuthCookieOptions, JWT_EXPIRES_IN } from "../../utils/authCookie.js";

const MIN_PASSWORD_LENGTH = 6;

export const adminRegister = async (req, res) => {
  const { city_id, hub_name, hub_address, contact_number, password } = req.body;
  if (!city_id || !hub_name || !hub_address || !contact_number || !password) {
    return res
      .status(400)
      .json("city_id, hub_name, hub_address, contact_number, and password are required");
  }

  const normalizedPhone = normalizeIndianPhone(contact_number);
  if (!normalizedPhone) {
    return res
      .status(400)
      .json("Please enter a valid 10-digit Indian phone number for contact_number.");
  }
  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    return res
      .status(400)
      .json(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
  }

  let conn;
  try {
    conn = await db.promise().getConnection();
    const [existing] = await conn.query(
      "SELECT hub_id FROM hub WHERE hub_name = ?",
      [hub_name],
    );
    if (existing.length) {
      return res.status(409).json("Hub already exists!");
    }

    await conn.beginTransaction();

    const [hubResult] = await conn.query(
      "INSERT INTO hub (city_id, hub_name, hub_address, contact_number, active, created_at) VALUES (?,?,?,?,1,NOW())",
      [city_id, hub_name, hub_address, normalizedPhone],
    );
    const hubId = hubResult.insertId;

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);
    await conn.query("INSERT INTO admin (hub_id, password) VALUES (?,?)", [
      hubId,
      hashedPassword,
    ]);

    await conn.commit();

    const token = jwt.sign(
      { id: hubId, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN },
    );
    return res
      .cookie("accessToken", token, getAuthCookieOptions())
      .status(200)
      .json("Admin Created Successfully");
  } catch (err) {
    if (conn) {
      try {
        await conn.rollback();
      } catch (_) {
        // Ignore rollback failure
      }
    }
    console.error("Admin register failed:", err);
    return res.status(500).json("Internal server error");
  } finally {
    if (conn) conn.release();
  }
};
