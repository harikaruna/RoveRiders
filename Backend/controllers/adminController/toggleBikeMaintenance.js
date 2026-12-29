import { db } from "../../connect.js";

export const toggleBikeMaintenance = (req, res) => {
  const { bike_id, is_active } = req.body;

  if (!bike_id || (is_active !== 0 && is_active !== 1)) {
    return res.status(400).json("bike_id and is_active (0 or 1) are required");
  }

  const q =
    is_active === 1
      ? "UPDATE bike SET is_active = ?, last_service_date = CURDATE(), updated_at = NOW() WHERE bike_id = ? AND hub_id = ?"
      : "UPDATE bike SET is_active = ?, updated_at = NOW() WHERE bike_id = ? AND hub_id = ?";

  db.query(q, [is_active, bike_id, req.id], (err, data) => {
    if (err) {
      console.error("toggleBikeMaintenance failed:", err);
      return res.status(500).json("Internal server error");
    }
    if (data.affectedRows === 0) {
      return res.status(404).json("Bike not found or unauthorized");
    }
    return res.status(200).json("Bike status updated successfully");
  });
};
