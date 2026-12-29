import { db } from "../../connect.js";

const pad2 = (n) => String(n).padStart(2, "0");

const formatMySqlDateTime = (date) =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ` +
  `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;

export const findBikes = (req, res) => {
  const hubId = Number(req.body.hub_id);
  const startDate = new Date(req.body.start_datetime);
  const endDate = new Date(req.body.end_datetime);

  if (!Number.isInteger(hubId) || hubId <= 0) {
    return res.status(400).json("Valid hub_id is required");
  }
  if (
    !req.body.start_datetime ||
    !req.body.end_datetime ||
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime()) ||
    endDate <= startDate
  ) {
    return res.status(400).json("Valid start_datetime and end_datetime are required");
  }

  const q = `
    SELECT * FROM bike
    WHERE hub_id = ?
      AND is_active = 1
      AND bike_id NOT IN (
        SELECT bike_id FROM booking
        WHERE start_datetime <= ?
          AND max_drop_time >= ?
          AND booking_status IN ('booked', 'picked')
      )
  `;

  const values = [
    hubId,
    formatMySqlDateTime(endDate),
    formatMySqlDateTime(startDate),
  ];
  db.query(q, values, (err, data) => {
    if (err) {
      console.error("findBikes failed:", err);
      return res.status(500).json("Internal server error");
    }
    return res.status(200).json(data || []);
  });
};
