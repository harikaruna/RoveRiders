import { db } from "../../connect.js";

export const findUserBookings = (req, res) => {
  const q = `
    SELECT
      booking.booking_id,
      booking.start_datetime,
      booking.end_datetime,
      booking.total_amount,
      booking.security_deposit,
      booking.booking_status,
      booking.created_at,
      booking.pickup_time,
      booking.drop_time,
      booking.extra_charges,
      booking.charge_reason,
      bike.bike_id,
      bike.brand,
      bike.model,
      bike.image_url,
      bike.registration_number,
      hub.hub_name,
      city.city_name
    FROM booking
    INNER JOIN bike ON booking.bike_id = bike.bike_id
    LEFT JOIN hub ON bike.hub_id = hub.hub_id
    LEFT JOIN city ON hub.city_id = city.city_id
    WHERE booking.user_id = ?
    ORDER BY booking.created_at DESC
  `;

  db.query(q, [req.id], (err, data) => {
    if (err) {
      console.error("findUserBookings failed:", err);
      return res.status(500).json("Internal server error");
    }

    const rows = data || [];
    const currentBookings = rows.filter((b) =>
      ["booked", "picked"].includes((b.booking_status || "").toLowerCase()),
    );
    const pastBookings = rows.filter((b) => {
      const status = (b.booking_status || "").toLowerCase();
      return !["booked", "picked"].includes(status);
    });

    return res.status(200).json({
      currentBookings,
      pastBookings,
    });
  });
};
