import { db } from "../../connect.js";


export const findAllBikes = (req,res)=>{
    const q = `
        SELECT
            b.*,
            active_booking.booking_id AS current_booking_id,
            active_booking.user_id AS current_user_id,
            active_booking.booking_status AS current_status
        FROM bike b
        LEFT JOIN (
            SELECT b1.bike_id, b1.booking_id, b1.user_id, b1.booking_status
            FROM booking b1
            INNER JOIN (
                SELECT bike_id, MAX(booking_id) AS max_booking_id
                FROM booking
                WHERE booking_status IN ('booked', 'picked')
                GROUP BY bike_id
            ) latest
                ON latest.max_booking_id = b1.booking_id
        ) active_booking
            ON active_booking.bike_id = b.bike_id
        WHERE b.hub_id = ?
        ORDER BY b.created_at DESC`;
    db.query(q,[req.id],(err,data)=>{
        if(err) return res.status(500).json(err)
        return res.status(200).json(data)
    })
}