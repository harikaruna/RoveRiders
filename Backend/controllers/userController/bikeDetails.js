import { db } from "../../connect.js";

export const bikeDetails = (req, res) => {
  const bikeId = Number(req.body.bike_id);
  if (!Number.isInteger(bikeId) || bikeId <= 0) {
    return res.status(400).json("Valid bike_id is required");
  }

  const q = "SELECT * FROM bike WHERE bike_id = ?";
  db.query(q, [bikeId], (err, data) => {
    if (err) {
      console.error("bikeDetails failed:", err);
      return res.status(500).json("Internal server error");
    }
    return res.status(200).json(data);
  });
};
