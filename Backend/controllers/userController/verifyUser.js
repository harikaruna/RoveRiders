import { db } from "../../connect.js";
import { normalizeIndianLicense } from "../../utils/validateLicense.js";

export const verifyUser = (req, res) => {
  const normalizedLicense = normalizeIndianLicense(req.body?.license_number);
  if (!normalizedLicense) {
    return res
      .status(400)
      .json("Please enter a valid Indian driving license number (e.g. MH1420110062821).");
  }

  const q = "UPDATE user SET user_verified = 1 WHERE user_id = ?";
  db.query(q, [req.id], (err) => {
    if (err) {
      console.error("User verification failed:", err);
      return res.status(500).json("Internal server error");
    }
    return res.status(200).json("User verified Successfully");
  });
};

export const getUserProfile = (req, res) => {
  const q =
    "SELECT user_id, user_name, user_verified FROM user WHERE user_id = ?";
  db.query(q, [req.id], (err, data) => {
    if (err) {
      console.error("Profile lookup failed:", err);
      return res.status(500).json("Internal server error");
    }
    if (!data.length) return res.status(404).json("User not found");
    return res.status(200).json(data[0]);
  });
};
