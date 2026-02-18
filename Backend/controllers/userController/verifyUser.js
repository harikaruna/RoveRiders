import {db} from "../../connect.js"
export const verifyUser =(req,res) =>{
    const q = "Update user set user_verified = 1 where user_id = (?)";
    db.query(q,[req.user_id],(err,data)=>{
        if (err) return res.status(500).json(err)
        return res.status(200).json("User verified Successfully")
    })
}

// export const isVerified = (req,res) =>{
//     const q = ""
// }