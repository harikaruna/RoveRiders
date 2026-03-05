import { db } from "../../connect.js";

export const bikeDetails = (req, res) => {
  const q = "select * from bike where bike_id = ?";
  db.query(q, req.body.bike_id, (err, data)=>{
    if(err) return res.status(500).json(err)
    return res.status(200).json(data)
  });
};


