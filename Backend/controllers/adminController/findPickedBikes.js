import { db } from "../../connect.js";

export const findPickedBikes = (req, res) => {
  const q = `
    SELECT bike.*, booking.*, user.user_name, user.user_phone, user.user_verified
    FROM bike
    INNER JOIN booking ON bike.bike_id = booking.bike_id
    INNER JOIN user ON booking.user_id = user.user_id
    WHERE bike.hub_id = ? AND booking.booking_status = 'picked'
  `;
  db.query(q, [req.id], (err, data) => {
    if (err) {
      console.error("findPickedBikes failed:", err);
      return res.status(500).json("Internal server error");
    }
    if (!data.length) return res.status(404).json("No bikes found");
    return res.status(200).json(data);
  });
};
