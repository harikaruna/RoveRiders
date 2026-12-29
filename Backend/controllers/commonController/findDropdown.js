import {db} from "../../connect.js"

export const cityDropdown = (req,res) =>{
    const q="select city_id , city_name from city";
    db.query(q,[],(err,data)=>{
        if(err) {
            console.error("cityDropdown failed:", err);
            return res.status(500).json("Internal server error");
        }
        return res.status(200).json(data)
    })
}


export const hubDropdown = (req,res) =>{
    const q = "select hub_id , hub_name from hub where city_id = (?)"
    db.query(q,[req.body.city_id],(err,data)=>{
        if(err) {
            console.error("hubDropdown failed:", err);
            return res.status(500).json("Internal server error");
        }
        return res.status(200).json(data)
    })
} 