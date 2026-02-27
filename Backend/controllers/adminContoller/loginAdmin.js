import { db } from "../../connect.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const adminLogin = (req, res) => {
  const q = "select * from admin where hub_id = (?)";
  db.query(q, [req.body.hub_id], (err, data) => {
    if (err) return res.status(500).json(err);
    if (!data.length) return res.status(401).json("Admin Not Found");
    const passwordMatch = bcrypt.compareSync(
      req.body.password,
      data[0].password,
    );
    if (!passwordMatch) return res.status(401).json("Wrong Password!");
    const token = jwt.sign({id : data[0].hub_id}, "Secretkey");
    return res.cookie("accessToken", token, {
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      httpOnly: true,
      secure: false,
    }).status(200).json("Successfully Logged in as a Admin");
  });
};

