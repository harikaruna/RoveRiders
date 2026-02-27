import { db } from "../../connect.js";

export const bookBike = (req,res) =>{
    const q ="Insert into booking (user_id, bike_id, start_datetime, end_datetime, total_amount, security_deposit, booking_status, created_at, max_drop_time) values (?,?,?,?,?,?,'booked',Now(),DATE_ADD(?, INTERVAL 30 MINUTE))"
    const values = [req.id,req.body.bike_id,req.body.start_datetime,req.body.end_datetime,req.body.total_amount,req.body.security_deposit,req.body.end_datetime];
    db.query(q,values,(err,data)=>{
        if(err) return res.status(500).json(err)
        return res.status(200).json("Booking Success!")
    })
}

