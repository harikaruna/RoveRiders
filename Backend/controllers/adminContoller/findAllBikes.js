import { db } from "../../connect.js";


export const findAllBikes = (req,res)=>{
    const q = "Select * from bike where hub_id = ?";
    db.query(q,[req.id],(err,data)=>{
        if(err) return res.statu(500).json(err)
        return res.status(200).json(data)
    })
}