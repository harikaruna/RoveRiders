import { db } from "../../connect.js"
export const makeBikeDropped =(req,res)=>{
        const q = "update booking set drop_time = Now() , booking_status = 'dropped' where booking_id = ?"
    db.query(q,[req.body.booking_id],(err,data)=>{
        if(err) return res.status(500).json(err)
        return res.status(200).json("Bike marked as Dropped!")
    })
}   