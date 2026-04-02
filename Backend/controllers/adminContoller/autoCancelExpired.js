import { db } from "../../connect.js";

export const autoCancelExpiredBookings = (req, res) => {
  const q = `
    UPDATE booking
    SET booking_status = 'cancelled', drop_time = NOW()
    WHERE booking_status = 'booked'
    AND start_datetime IS NOT NULL
    AND DATE_ADD(start_datetime, INTERVAL 30 MINUTE) < NOW()
  `;

  db.query(q, (err, data) => {
    if (err) {
      console.log("Error auto-cancelling expired bookings:", err);
      return res ? res.status(500).json(err) : null;
    }
    const message = `${data.affectedRows} booking(s) auto-cancelled`;
    console.log(message);
    return res ? res.status(200).json(message) : null;
  });
};
