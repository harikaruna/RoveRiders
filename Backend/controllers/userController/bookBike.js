import crypto from "crypto";
import { db } from "../../connect.js";

const ALLOWED_PAYMENT_METHODS = new Set(["upi", "crc", "dbc"]);

const pad2 = (n) => String(n).padStart(2, "0");

const formatMySqlDateTime = (date) =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ` +
  `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;

/**
 * Computes rental total and 25% security deposit from bike rates and booking duration.
 */
export const calculateBookingPricing = (
  startDate,
  endDate,
  pricePerHour,
  pricePerDay,
) => {
  const totalMins = Math.floor((endDate - startDate) / 60000);
  const totalHours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  const hours = totalHours % 24;
  const days = Math.floor(totalHours / 24);

  const hourly = Number(pricePerHour);
  const daily = Number(pricePerDay);

  let rawPrice;
  if (days === 0 && hours === 0) {
    rawPrice = (hourly * 3) / 4;
  } else if (days === 0) {
    const extraMinCost = mins === 30 ? hourly / 4 : (hourly * mins) / 60;
    rawPrice = hours * hourly + extraMinCost;
  } else if (hours === 0) {
    const extraMinCost = mins === 30 ? hourly / 4 : (hourly * mins) / 60;
    rawPrice = days * daily + extraMinCost;
  } else {
    const extraMinCost = mins === 30 ? hourly / 4 : (hourly * mins) / 60;
    rawPrice = days * daily + (hours * hourly * 3) / 4 + extraMinCost;
  }

  const totalAmount = Math.floor(rawPrice);
  const securityDeposit = Math.floor((totalAmount * 25) / 100);
  return { totalAmount, securityDeposit };
};

export const bookBike = async (req, res) => {
  const { bike_id, start_datetime, end_datetime, payment_method } = req.body;

  const bikeId = Number(bike_id);
  if (!Number.isInteger(bikeId) || bikeId <= 0) {
    return res.status(400).json("Valid bike_id is required");
  }

  const startDate = new Date(start_datetime);
  const endDate = new Date(end_datetime);
  if (
    !start_datetime ||
    !end_datetime ||
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime()) ||
    endDate <= startDate
  ) {
    return res.status(400).json("Valid start_datetime and end_datetime are required");
  }

  if (startDate <= new Date()) {
    return res.status(400).json("Start time must be in the future");
  }

  if (!ALLOWED_PAYMENT_METHODS.has(payment_method)) {
    return res.status(400).json("Invalid payment_method");
  }

  const formattedStart = formatMySqlDateTime(startDate);
  const formattedEnd = formatMySqlDateTime(endDate);

  let conn;
  try {
    conn = await db.promise().getConnection();
    await conn.beginTransaction();

    const [users] = await conn.query(
      "SELECT user_verified FROM user WHERE user_id = ?",
      [req.id],
    );
    if (!users.length || Number(users[0].user_verified) !== 1) {
      await conn.rollback();
      return res
        .status(403)
        .json("Please verify your driving license before booking");
    }

    // Lock the bike row to serialize concurrent bookings for the same bike
    const [bikes] = await conn.query(
      "SELECT bike_id, price_per_hour, price_per_day, is_active FROM bike WHERE bike_id = ? FOR UPDATE",
      [bikeId],
    );
    if (!bikes.length) {
      await conn.rollback();
      return res.status(404).json("Bike not found");
    }

    const bike = bikes[0];
    if (Number(bike.is_active) !== 1) {
      await conn.rollback();
      return res.status(400).json("Bike is not available for booking");
    }

    const [overlaps] = await conn.query(
      `
        SELECT booking_id
        FROM booking
        WHERE bike_id = ?
          AND booking_status IN ('booked', 'picked')
          AND start_datetime <= DATE_ADD(?, INTERVAL 30 MINUTE)
          AND max_drop_time >= ?
        LIMIT 1
      `,
      [bikeId, formattedEnd, formattedStart],
    );

    if (overlaps.length) {
      await conn.rollback();
      return res
        .status(409)
        .json("Bike is already booked for the selected time slot");
    }

    const { totalAmount, securityDeposit } = calculateBookingPricing(
      startDate,
      endDate,
      bike.price_per_hour,
      bike.price_per_day,
    );

    const [bookingResult] = await conn.query(
      `
        INSERT INTO booking (
          user_id, bike_id, start_datetime, end_datetime,
          total_amount, security_deposit, booking_status, created_at, max_drop_time
        )
        VALUES (?, ?, ?, ?, ?, ?, 'booked', NOW(), DATE_ADD(?, INTERVAL 30 MINUTE))
      `,
      [
        req.id,
        bikeId,
        formattedStart,
        formattedEnd,
        totalAmount,
        securityDeposit,
        formattedEnd,
      ],
    );

    const transactionId = `${Date.now()}${crypto.randomInt(100000, 999999)}`;
    await conn.query(
      `
        INSERT INTO payment (
          booking_id, amount, payment_method, payment_type, transaction_id, is_completed
        )
        VALUES (?, ?, ?, 'SD', ?, 0)
      `,
      [bookingResult.insertId, securityDeposit, payment_method, transactionId],
    );

    await conn.commit();
    return res.status(200).json("Booking Success!");
  } catch (err) {
    if (conn) {
      try {
        await conn.rollback();
      } catch (_) {
        // Ignore rollback failure
      }
    }
    console.error("bookBike failed:", err);
    return res.status(500).json("Internal server error");
  } finally {
    if (conn) conn.release();
  }
};
