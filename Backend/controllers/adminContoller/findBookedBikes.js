import { db } from "../../connect.js";

export const findBookedBikes = (req, res) => {
  const q = `
        SELECT bike.*,booking.*, user.* FROM bike INNER JOIN booking ON bike.bike_id = booking.bike_id INNER JOIN user ON booking.user_id = user.user_id WHERE bike.hub_id = ? AND booking.booking_status = 'booked'`;
  db.query(q, [req.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.status(200).json(data || []);
  });
};

