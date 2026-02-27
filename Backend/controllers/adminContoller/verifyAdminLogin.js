import jwt from "jsonwebtoken"
import {db} from "../../connect.js";

export const verifyAdminLogin = (req,res) =>{
  return res.status(200).json({
    hub_id : req.id
  })
}

