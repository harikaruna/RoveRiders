import { db } from "../../connect.js";

export const autoCancelExpiredBookings = (req, res) => {
  const hubId = req?.id;
  const q = hubId
    ? `
      UPDATE booking
      INNER JOIN bike ON booking.bike_id = bike.bike_id
      SET booking.booking_status = 'cancelled', booking.drop_time = NOW()
      WHERE booking.booking_status = 'booked'
        AND booking.start_datetime IS NOT NULL
        AND DATE_ADD(booking.start_datetime, INTERVAL 30 MINUTE) < NOW()
        AND bike.hub_id = ?
    `
    : `
      UPDATE booking
      SET booking_status = 'cancelled', drop_time = NOW()
      WHERE booking_status = 'booked'
        AND start_datetime IS NOT NULL
        AND DATE_ADD(start_datetime, INTERVAL 30 MINUTE) < NOW()
    `;

  const params = hubId ? [hubId] : [];
  db.query(q, params, (err, data) => {
    if (err) {
      console.log("Error auto-cancelling expired bookings:", err);
      return res ? res.status(500).json("Internal server error") : null;
    }
    const message = `${data.affectedRows} booking(s) auto-cancelled`;
    console.log(message);
    return res ? res.status(200).json(message) : null;
  });
};
