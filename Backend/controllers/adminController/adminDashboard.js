import { db } from "../../connect.js";

export const inMaintenance = (req, res) => {
  const q =
    "SELECT COUNT(*) AS count FROM bike WHERE hub_id = ? AND is_active = 0";
  db.query(q, [req.id], (err, data) => {
    if (err) {
      console.error("inMaintenance failed:", err);
      return res.status(500).json("Internal server error");
    }
    return res.status(200).json(data[0]);
  });
};

export const currentlyPicked = (req, res) => {
  const q =
    "SELECT COUNT(*) AS count FROM bike INNER JOIN booking ON bike.bike_id = booking.bike_id WHERE bike.hub_id = ? AND booking.booking_status = 'picked'";
  db.query(q, [req.id], (err, data) => {
    if (err) {
      console.error("currentlyPicked failed:", err);
      return res.status(500).json("Internal server error");
    }
    return res.status(200).json(data[0]);
  });
};

export const availableBikes = (req, res) => {
  const q = `
    SELECT COUNT(*) AS count
    FROM bike
    WHERE hub_id = ?
      AND is_active = 1
      AND bike_id NOT IN (
        SELECT bike_id FROM booking WHERE booking_status IN ('picked', 'booked')
      )
  `;
  db.query(q, [req.id], (err, data) => {
    if (err) {
      console.error("availableBikes failed:", err);
      return res.status(500).json("Internal server error");
    }
    return res.status(200).json(data[0]);
  });
};

export const hubDetails = (req, res) => {
  const q = `
    SELECT hub.*, city.city_name
    FROM hub
    LEFT JOIN city ON hub.city_id = city.city_id
    WHERE hub.hub_id = ?
  `;
  db.query(q, [req.id], (err, data) => {
    if (err) {
      console.error("hubDetails failed:", err);
      return res.status(500).json("Internal server error");
    }
    return res.status(200).json(data);
  });
};
