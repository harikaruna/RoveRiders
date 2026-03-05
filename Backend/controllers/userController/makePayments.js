import { db } from "../../connect.js";
export const makePayment = (req,res)=>{
    const q = "select * from booking join payment on booking.booking_id = payment.booking_id where booking.user_id = ? and is_completed = 0";
    db.query(q,[req.id],(err,data)=>{
        if(err) return res.status(500).json(err)
        return res.status(200).json(data)
    })
}

