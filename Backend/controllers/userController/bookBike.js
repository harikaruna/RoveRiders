import { db } from "../../connect.js";

export const bookBike = (req, res) => {
    db.beginTransaction((txtErr) => {
  if (txtErr) return res.status(500).json(txtErr);
  const q1 =
    "Insert into booking (user_id, bike_id, start_datetime, end_datetime, total_amount, security_deposit, booking_status, created_at, max_drop_time) values (?,?,?,?,?,?,'booked',Now(),DATE_ADD(?, INTERVAL 30 MINUTE))";
  const values1 = [
    req.id,
    req.body.bike_id,
    req.body.start_datetime,
    req.body.end_datetime,
    req.body.total_amount,
    req.body.security_deposit,
    req.body.end_datetime,
  ];
  db.query(q1, values1, (err, data) => {
    if (err) {
     return db.rollback(() => res.status(500).json(err));
    }
    const q2 =
      "Insert into payment (booking_id, amount, payment_method, payment_type, transaction_id,is_completed) values(?,?,?,?,?,?)";
    const transaction_id =
      Date.now() + "" + Math.floor(Math.random() * 1000000);
    const values2 = [
      data.insertId,
      req.body.security_deposit,
      req.body.payment_method,
      req.body.payment_type,
      transaction_id,
      req.body.is_completed,
    ];
    db.query(q2, values2, (err, data) => {
      if (err) {return db.rollback(()=>res.status(500).json(err)) };
      db.commit((err)=>{
        if(err) {return db.rollback(()=>res.status(500).json(err))};
        return res.status(200).json("Booking Success!")
      })
      });
  });
});

};

