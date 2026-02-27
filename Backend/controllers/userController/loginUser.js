import { db } from "../../connect.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const loginUser = (req, res) => {
  const q = "Select * from user where user_phone = (?)";
  db.query(q, [req.body.user_phone], (err, data) => {
    if (err) return res.status(500).json(err);
    if (!data.length) return res.status(404).json("User not found");
    const matchPass = bcrypt.compareSync(
      req.body.user_password,
      data[0].user_password,
    );
    if (!matchPass) return res.status(401).json("Wrong password!");
    const token = jwt.sign({ id: data[0].user_id }, "Secretkey");
    res
      .cookie("accessToken", token, {
        maxAge: 30*24*60*60*1000,
        sameSite: "strict",
        httpOnly: true,
        secure: false
      })
      .status(200)
      .json({
        user_id: data[0].user_id,
        user_name: data[0].user_name,
        user_verified: data[0].user_verified
      });
  });
};


