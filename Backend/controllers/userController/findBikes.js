import {db} from "../../connect.js"

export const findBikes = (req,res) =>{
    // const q = "select * from bike where hub_id = (?) and bike_id not in (select bike_id from booking where start_datetime <= (?) and end_datetime >= (?))";
    const q = "select * from bike";
    const values = [req.body.hub_id,req.body.start_datetime,req.body.end_datetime];
    db.query(q,values,(err,data)=>{
        if(err) return res.status(500).json(err)
        if(!data.length) return res.staus(404).json("No Bikes found")
        return res.status(200).json(data)
    })
}