import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { BookBike } from "../../Services/BookBike.js";
import Counter from "../components/Counter.jsx";
import Navbar from "../components/Navbar";

const API = import.meta.env.VITE_API_URL;

const PaymentsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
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
    <>
      <Navbar />
      <div className="app-shell min-h-screen py-8">
        <div className="page-wrap">
          <div className="mb-7 text-center">
            <h1 className="modern-title mt-1 text-4xl text-slate-900 sm:text-5xl">Complete Payment</h1>
            <p className="mt-2 text-slate-600">Finish your booking by paying the refundable security deposit</p>
          </div>

          <div className="mx-auto grid w-full max-w-4xl gap-6 lg:grid-cols-[0.95fr_1.15fr]">
            <aside className="modern-panel bg-slate-900 p-6 text-slate-50">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-200">Security Deposit</p>
              <div className="mt-3 text-5xl font-bold">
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
              <p className="mt-3 text-sm text-slate-300">
                Refundable after successful trip completion
              </p>

              <div className="mt-5 rounded-xl border border-slate-700 bg-slate-800/70 p-4 text-sm">
                <p className="mb-2 text-slate-200">Booking Summary</p>
                <p className="text-slate-300">Total Rental: ₹{total_amount}</p>
                <p className="text-slate-300">Deposit: ₹{security_deposit}</p>
              </div>
            </aside>

            <section className="modern-panel p-6 md:p-8">
              <h3 className="text-lg font-bold text-slate-900">Select Payment Method</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {paymentMethods.map((method) => {
                  const isActive = paymentMethod === method.id;
                  return (
                    <label
                      key={method.id}
                      className={`relative cursor-pointer rounded-xl border p-4 text-center transition ${
                        isActive
                          ? "border-cyan-500 bg-cyan-50"
                          : "border-slate-200 bg-white hover:border-cyan-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={isActive}
                        onChange={handlePaymentMethodChange}
                        className="absolute opacity-0"
                      />
                      <p className="text-base font-semibold text-slate-900">{method.name}</p>
                      <p className="mt-1 text-xs text-slate-600">{method.desc}</p>
                      {isActive && (
                        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-cyan-700">
                          Selected
                        </p>
                      )}
                    </label>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl bg-slate-50 p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1"
                    defaultChecked
                  />
                  <span className="text-sm text-slate-700">
                    I agree to the terms and conditions. The security deposit will be refunded within 7 days after bike return inspection.
                  </span>
                </label>
              </div>

              <button
                className="btn-modern btn-modern-primary mt-6 w-full py-4 text-base"
                onClick={handlePayClick}
                disabled={loading}
              >
                {loading ? "Processing Payment..." : `Complete Payment (₹${security_deposit})`}
              </button>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentsPage;
