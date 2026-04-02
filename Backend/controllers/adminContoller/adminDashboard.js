import { db } from "../../connect.js";

export const inMaintenance = (req, res) => {
  const q =
    "	SELECT count(*) FROM roveriders.bike where hub_id = ? and is_active = 0;";
  db.query(q, [req.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.status(200).json(data[0]);
  });
};

export const currentlyPicked = (req, res) => {
  const q =
    "	SELECT count(*) FROM bike join booking on bike.bike_id = booking.bike_id where hub_id = ? and booking_status = 'picked';";
  db.query(q, [req.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.status(200).json(data[0]);
  });
};

export const availableBikes = (req, res) => {
  const q =
    "SELECT count(*) FROM bike where hub_id = ? and bike_id not in (select bike_id from booking where booking_status in('picked' , 'booked') );";
  db.query(q,[req.id],(err,data)=>{
    if (err) return res.status(500).json(err);
    return res.status(200).json(data[0]);
  });
};

export const hubDetails = (req,res)=>{
    const q = "select * from hub where hub_id = ?;"
    db.query(q,[req.id],(err,data)=>{
    if (err) return res.status(500).json(err);
    return res.status(200).json(data);
  });
    
}
