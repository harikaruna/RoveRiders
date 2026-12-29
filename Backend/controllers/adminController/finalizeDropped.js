import crypto from "crypto";
import { db } from "../../connect.js";

const ALLOWED_FINAL_PAYMENT_METHODS = new Set([
  "upi",
  "credit_card",
  "debit_card",
  "cash",
]);

export const finalizeDropped = async (req, res) => {
  const { booking_id, extra_charges, charge_reason, payment_method } = req.body;

  const bookingId = Number(booking_id);
  if (!Number.isInteger(bookingId) || bookingId <= 0) {
    return res.status(400).json("Valid booking_id is required");
  }

  const parsedExtraCharges = Number(extra_charges || 0);
  if (!Number.isFinite(parsedExtraCharges) || parsedExtraCharges < 0) {
    return res.status(400).json("Invalid extra_charges");
  }

  const method = payment_method || "upi";
  if (!ALLOWED_FINAL_PAYMENT_METHODS.has(method)) {
    return res.status(400).json("Invalid payment_method");
  }

  const sanitizedReason = String(charge_reason || "").trim().slice(0, 500);

  let conn;
  try {
    conn = await db.promise().getConnection();
    await conn.beginTransaction();

    const [bookings] = await conn.query(
      `
        SELECT booking.booking_id, booking.total_amount
        FROM booking
        INNER JOIN bike ON booking.bike_id = bike.bike_id
        WHERE booking.booking_id = ?
          AND bike.hub_id = ?
          AND booking.booking_status = 'picked'
        FOR UPDATE
      `,
      [bookingId, req.id],
    );

    if (!bookings.length) {
      await conn.rollback();
      return res.status(404).json("Booking not found or unauthorized");
    }

    const baseAmount = Number(bookings[0].total_amount) || 0;
    const finalAmount = Math.round(baseAmount + parsedExtraCharges);

    await conn.query(
      `
        UPDATE booking
        SET
          booking_status = 'dropped',
          drop_time = NOW(),
          total_amount = ?,
          extra_charges = ?,
          charge_reason = ?
        WHERE booking_id = ?
      `,
      [finalAmount, parsedExtraCharges, sanitizedReason, bookingId],
    );

    const transactionId = `${Date.now()}${crypto.randomInt(100000, 999999)}`;
    await conn.query(
      `
        INSERT INTO payment (
          booking_id, amount, payment_method, payment_type, transaction_id, is_completed
        )
        VALUES (?, ?, ?, 'FP', ?, 1)
      `,
      [bookingId, finalAmount, method, transactionId],
    );

    await conn.commit();
    return res.status(200).json({
      message: "Bike dropped and payment finalized",
      booking_id: bookingId,
      final_amount: finalAmount,
      extra_charges: parsedExtraCharges,
      charge_reason: sanitizedReason,
      payment_method: method,
      payment_type: "FP",
    });
  } catch (err) {
    if (conn) {
      try {
        await conn.rollback();
      } catch (_) {
        // Ignore rollback failure
      }
    }
    console.error("Error finalizing drop:", err);
    return res.status(500).json("Internal server error");
  } finally {
    if (conn) conn.release();
  }
};
