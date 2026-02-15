import { db } from "../../connect.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const registerUser = (req, res) => {
  const q = "Select * from user where user_phone = (?)";
  db.query(q, [req.body.user_phone], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length) return res.status(409).json("User already exists!");

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(req.body.user_password,salt);

    const q = "Insert into user(user_name,user_phone,user_password,user_created_at) values(?,?,?,Now()) ";
    const values = [req.body.user_name, req.body.user_phone,hashedPassword];
    db.query(q,values,(err,data)=>{
        if (err) return res.status(500).json(err);
        const token = jwt.sign({ id: data[0].user_id }, "Secretkey");
            res
              .cookie("accessToken", token, {
                httpOnly: true,
              })
              .status(200)
              .json({
                user_name: data[0].user_name,
                user_id: data[0].user_id,
              });
        return res.status(200).json("User created sucessfully!");
    });
  });
};


