import { db } from "../../connect.js";


export const findAllBikes = (req,res)=>{
    const q = `SELECT 
    b.*,
    bk.booking_id AS current_booking_id,
    bk.user_id AS current_user_id,
    bk.booking_status AS current_status
FROM bike b
LEFT JOIN booking bk
ON bk.booking_id = (
    SELECT MAX(booking_id)
    FROM booking
    WHERE bike_id = b.bike_id
    AND booking_status IN ('booked', 'picked')
)
WHERE b.hub_id = ?
ORDER BY b.created_at DESC;`;
    db.query(q,[req.id],(err,data)=>{
        if(err) {
            console.error("findAllBikes failed:", err);
            return res.status(500).json("Internal server error");
        }
        return res.status(200).json(data)
    })
}