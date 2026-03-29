import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { BookBike } from "../../Services/BookBike.js";
import Counter from "../components/Counter.jsx";

const API = import.meta.env.VITE_API_URL;

const PaymentsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingId, setBookingId] = useState();
  const [loading, setLoading] = useState(false);
  const {
    security_deposit,
    is_completed,
    payment_type,
    bike_id,
    from_date,
    from_time,
    to_date,
    to_time,
    total_amount,
  } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState("upi");

  const bookingFingerprint = useMemo(() => {
    if (!bike_id || !from_date || !from_time || !to_date || !to_time) return "";
    return `${bike_id}_${from_date}_${from_time}_${to_date}_${to_time}`;
  }, [bike_id, from_date, from_time, to_date, to_time]);

  useEffect(() => {
    if (!bookingFingerprint || !security_deposit || !total_amount) {
      navigate("/user/booking", { replace: true });
      return;
    }

    const key = `booking_paid_${bookingFingerprint}`;
    if (sessionStorage.getItem(key) === "1") {
      toast.error("This booking is already completed.");
      navigate("/user/home", { replace: true });
    }
  }, [bookingFingerprint, security_deposit, total_amount, navigate]);

  const handlePaymentMethodChange = (e) => {
    const value = e.target.value;
    setPaymentMethod(value);
  };

  const handlePayClick = async () => {
    setLoading(true);
    try {
      await BookBike(
        bike_id,
        from_date,
        from_time,
        to_date,
        to_time,
        total_amount,
        paymentMethod,
        payment_type,
        is_completed,
        security_deposit
      );
      if (bookingFingerprint) {
        sessionStorage.setItem(`booking_paid_${bookingFingerprint}`, "1");
      }
      navigate("/user/home", { replace: true });
    } catch (err) {
      console.log(err.response);
      toast.error("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = [
    { id: "upi", name: "UPI", desc: "Pay using any UPI app" },
    { id: "crc", name: "Credit Card", desc: "Visa, Mastercard, Amex" },
    { id: "dbc", name: "Debit Card", desc: "Your debit card" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center py-8 px-4" style={{ backgroundColor: "#222831" }}>
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-2" style={{ color: "#EEEEEE" }}>Payment</h1>
          <p style={{ color: "#00ADB5" }}>Complete your bike rental booking</p>
        </div>

        {/* Payment Card */}
        <div className="card bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Amount Section */}
          <div className="p-8 md:p-10 text-center" style={{ backgroundColor: "#393E46", color: "#EEEEEE" }}>
            <p className="text-sm mb-2" style={{ color: "#00ADB5" }}>Security Deposit Amount</p>
            <div className="text-5xl md:text-6xl font-bold mb-3">
              ₹
              <Counter
                from={0}
                to={security_deposit}
                separator=","
                direction="up"
                duration={0.1}
                className="count-up-text"
                startCounting
              />
            </div>
            <p className="text-sm mb-4" style={{ color: "#EEEEEE" }}>
              Refundable after successful trip completion
            </p>
            <div className="rounded-lg p-3 mt-4 border" style={{ backgroundColor: "#222831", borderColor: "#00ADB5" }}>
              <p className="text-xs" style={{ color: "#EEEEEE" }}>
                <span className="font-semibold">Total Rental:</span> ₹{total_amount} | 
                <span className="font-semibold ml-2">Deposit:</span> ₹{security_deposit}
              </p>
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="p-8 md:p-10 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Select Payment Method
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className={`relative cursor-pointer transition-all rounded-2xl p-4 border ${
                      paymentMethod === method.id
                        ? ""
                        : ""
                    }`}
                    style={{
                      borderColor: paymentMethod === method.id ? "#00ADB5" : "#393E46",
                      backgroundColor: paymentMethod === method.id ? "#EEEEEE" : "#FFFFFF",
                    }}
                  >
                    <div className="h-full flex flex-col items-center justify-center py-4">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={handlePaymentMethodChange}
                        className="absolute opacity-0"
                      />
                      <p className="font-semibold text-center text-lg" style={{ color: "#222831" }}>
                        {method.name}
                      </p>
                      <p className="text-xs text-center mt-1" style={{ color: "#393E46" }}>
                        {method.desc}
                      </p>
                    </div>
                    {paymentMethod === method.id && (
                      <div className="absolute top-2 right-3 text-sm font-semibold" style={{ color: "#00ADB5" }}>
                        Selected
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </div>
            {/* Terms */}
            <div className="bg-gray-50 rounded-lg p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1"
                  defaultChecked
                />
                <span className="text-sm text-gray-700">
                  I agree to the terms and conditions. The security deposit will be
                  refunded within 7 days after bike return inspection.
                </span>
              </label>
            </div>

            {/* Pay Button */}
            <button
              className="btn btn-primary w-full py-4 text-lg font-semibold"
              onClick={handlePayClick}
              disabled={loading}
            >
              {loading ? (
                <>
                  Processing Payment...
                </>
              ) : (
                <>Complete Payment (₹{security_deposit})</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentsPage;
