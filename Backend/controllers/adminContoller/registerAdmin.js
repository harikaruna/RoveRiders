import { db } from "../../connect.js";
import bycrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const adminRegister = (req, res) => {
  const q = "select * from hub where hub_name = (?)";
  db.query(q, [req.body.hub_name], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length) return res.status(409).json("Hub already exists!");
    db.beginTransaction((txtErr) => {
      if (txtErr) return res.status(500).json(txtErr);
      const q1 =
        "Insert into hub (city_id, hub_name, hub_address, contact_number, active, created_at) values (?,?,?,?,1,Now());";
      const values = [
        req.body.city_id,
        req.body.hub_name,
        req.body.hub_address,
        req.body.contact_number,
      ];

      db.query(q1, values, (err, data) => {
        if (err) {
          return db.rollback(() => res.status(500).json(err));
        }
        const hubId = data.insertId;

        const q2 = "Insert into admin (hub_id,password) values (?,?);";
        const salt = bycrypt.genSaltSync(10);
        const hashedPassword = bycrypt.hashSync(req.body.password, salt);
        const insertvalues = [hubId, hashedPassword];
        db.query(q2, insertvalues, (err, data) => {
          if (err) {
            return db.rollback(() => res.status(500).json(err));
          }
          db.commit((err) => {
            if (err) return db.rollback(() => res.status(500).json(err));
            const token = jwt.sign({ id: data.insertId }, "Secretkey");
            return res.cookie("accessToken", token, {
              maxAge: 30 * 24 * 60 * 60 * 1000,
              sameSite: "strict",
              httpOnly: true,
              secure: false,
            }).status(200).json("Admin Created Successfully");
          });
        });
      });
    });
  });
};


