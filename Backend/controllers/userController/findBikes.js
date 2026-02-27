import {db} from "../../connect.js"

export const findBikes = (req,res) =>{
    const q = "select * from bike where hub_id = (?) and bike_id not in (select bike_id from booking where start_datetime <= ? and max_drop_time >=  DATE_ADD(?, INTERVAL 30 MINUTE))";

    // const q = "select * from bike";
    const values = [req.body.hub_id,req.body.end_datetime,req.body.start_datetime];
    db.query(q,values,(err,data)=>{
        if(err) return res.status(500).json(err)
        if(!data.length) return res.status(404).json("No Bikes found")
        return res.status(200).json(data)
    })
}

