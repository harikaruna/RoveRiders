import { db } from "../../connect.js";

export const finalizeDropped = (req, res) => {
  const { booking_id, final_amount, extra_charges, charge_reason, payment_method, payment_type } = req.body;

  if (!booking_id || final_amount === undefined || final_amount === null) {
    return res.status(400).json("booking_id and final_amount are required");
  }

  const q = `
    UPDATE booking
    SET 
      booking_status = 'dropped',
      drop_time = NOW(),
      total_amount = ?,
      extra_charges = ?,
      charge_reason = ?
    WHERE booking_id = ?
  `;

  db.query(q, [final_amount, extra_charges || 0, charge_reason || '', booking_id], (err, data) => {
    if (err) {
      console.log("Error finalizing drop:", err);
      return res.status(500).json(err);
    }
    if (data.affectedRows === 0) {
      return res.status(404).json("Booking not found");
    }
    return res.status(200).json({
      message: "Bike dropped and payment finalized",
      booking_id,
      final_amount,
      extra_charges: extra_charges || 0,
      charge_reason: charge_reason || '',
      payment_method: payment_method || 'upi',
      payment_type: payment_type || 'FP',
    });
  });
};
