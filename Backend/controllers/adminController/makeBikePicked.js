import { db } from "../../connect.js";

export const makeBikePicked = (req, res) => {
  const { booking_id } = req.body;
  if (!booking_id) {
    return res.status(400).json("booking_id is required");
  }

  const q = `
    UPDATE booking
    INNER JOIN bike ON booking.bike_id = bike.bike_id
    SET booking.pickup_time = NOW(), booking.booking_status = 'picked'
    WHERE booking.booking_id = ?
      AND bike.hub_id = ?
      AND booking.booking_status = 'booked'
  `;

  db.query(q, [booking_id, req.id], (err, data) => {
    if (err) {
      console.error("makeBikePicked failed:", err);
      return res.status(500).json("Internal server error");
    }
    if (data.affectedRows === 0) {
      return res.status(404).json("Booking not found or unauthorized");
    }
    return res.status(200).json("Bike marked as Picked Up!");
  });
};
