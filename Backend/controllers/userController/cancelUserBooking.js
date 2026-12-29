import { db } from "../../connect.js";

export const cancelUserBooking = (req, res) => {
  const bookingId = req.body.booking_id;

  if (!bookingId) {
    return res.status(400).json("booking_id is required");
  }

  const q = `
    UPDATE booking
    SET booking_status = 'cancelled',
        drop_time = NOW()
    WHERE booking_id = ?
      AND user_id = ?
      AND booking_status = 'booked'
  `;

  db.query(q, [bookingId, req.id], (err, data) => {
    if (err) {
      console.error("cancelUserBooking failed:", err);
      return res.status(500).json("Internal server error");
    }
    if (!data.affectedRows) {
      return res.status(400).json("Unable to cancel this booking");
    }
    return res.status(200).json("Booking cancelled successfully");
  });
};
