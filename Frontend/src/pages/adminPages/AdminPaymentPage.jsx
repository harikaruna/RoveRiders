import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router";
import AdminNavbar from "../components/AdminNavbar";

const API = import.meta.env.VITE_API_URL;

const formatDateTime = (value) => {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "-";
  return parsed.toLocaleString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const AdminPaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const booking = location.state?.booking || null;

  const [finalAmount, setFinalAmount] = useState(booking?.total_amount || 0);
  const [extraCharges, setExtraCharges] = useState(0);
  const [reason, setReason] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  const endTime = booking?.end_datetime ? new Date(booking.end_datetime) : null;
  const now = new Date();
  const delayMinutes = endTime ? Math.floor((now - endTime) / (1000 * 60)) : 0;
  const isLate = delayMinutes > 0;

  useEffect(() => {
    const baseAmount = Number(booking?.total_amount) || 0;
    const charges = Number(extraCharges) || 0;
    setFinalAmount(baseAmount + charges);
  }, [extraCharges, booking?.total_amount]);

  if (!booking) {
    return (
      <>
        <AdminNavbar />
        <div className="app-shell min-h-screen py-10">
          <div className="page-wrap">
            <div className="modern-panel p-8 text-center">
              <h2 className="text-2xl font-bold text-slate-900">No Booking Data Found</h2>
              <p className="mt-2 text-slate-600">
                Click "Mark as Dropped" on a bike card to access billing.
              </p>
              <button
                className="btn-modern btn-modern-primary mt-5"
                onClick={() => navigate("/admin/picked")}
              >
                Back to Active Rentals
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  const handleConfirmPayment = async () => {
    if (!booking?.booking_id) return;

    setIsProcessing(true);
    try {
      await axios.post(
        `${API}/admin/finalizeDropped`,
        {
          booking_id: booking.booking_id,
          final_amount: finalAmount,
          extra_charges: extraCharges,
          charge_reason: reason,
          payment_method: paymentMethod,
          payment_type: "FP",
        },
        { withCredentials: true },
      );

      toast.success("Bike dropped and payment finalized.");
      navigate("/admin/picked");
    } catch (err) {
      console.log(err);
      toast.error("Failed to finalize payment");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <AdminNavbar />
      <div className="app-shell min-h-screen py-8 md:py-10">
        <div className="page-wrap">
          <div className="mb-7 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Billing & Drop-off
              </p>
              <h1 className="modern-title mt-1 text-4xl text-slate-900 sm:text-5xl">Complete Payment</h1>
            </div>
            <button className="btn-modern btn-modern-ghost" onClick={() => navigate(-1)}>
              Back
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-5">
              <div className="modern-panel p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Booking Summary</h3>

                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-slate-600 font-bold">Bike</p>
                    <p className="font-semibold text-slate-900">{booking.brand} {booking.model}</p>
                  </div>
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-slate-600 font-bold">Customer</p>
                    <p className="font-semibold text-slate-900">{booking.user_name}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-slate-600 font-bold">Booking Period</p>
                    <div className="text-sm text-slate-900 flex flex-col items-center gap-3">
                      <span className="font-semibold">{formatDateTime(booking.start_datetime)}</span>
                      <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold">
                        to
                      </div>
                      <span className="font-semibold">{formatDateTime(booking.end_datetime)}</span>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 pt-3 space-y-3">
                    <div className="flex justify-between items-start">
                      <p className="text-sm text-slate-600 font-bold">Original Amount</p>
                      <p className="font-semibold text-slate-900">₹{booking.total_amount?.toLocaleString("en-IN") || 0}</p>
                    </div>
                    <div className="flex justify-between items-start">
                      <p className="text-sm text-slate-600 font-bold">Delay</p>
                      <p className="font-semibold text-slate-900">
                        {delayMinutes > 0 ? `${delayMinutes} minutes` : "No"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {isLate && (
                <div className="modern-panel p-6 border-l-4 border-amber-500 bg-amber-50">
                  <h3 className="font-bold text-amber-900 mb-2">Late Return</h3>
                  <p className="text-sm text-amber-800">
                    This bike was returned <span className="font-bold">{delayMinutes} minutes late</span> from the scheduled drop-off time.
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-5">
              <div className="modern-panel p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Adjust Charges</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Additional Charges (₹)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={extraCharges === 0 ? '' : extraCharges}
                      onChange={(e) => {
                        if (e.target.value === '') {
                          setExtraCharges(0);
                        } else {
                          const val = parseFloat(e.target.value);
                          setExtraCharges(isNaN(val) ? 0 : val);
                        }
                      }}
                      className="input-modern [&::-webkit-outer-spin-button]:hidden [&::-webkit-inner-spin-button]:hidden [-moz-appearance:textfield]"
                      placeholder="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Reason for Extra Charges
                    </label>
                    <textarea
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="input-modern h-24"
                      placeholder="e.g., Damage, late return, etc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Payment Method
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          value="upi"
                          checked={paymentMethod === "upi"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-slate-700">UPI</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          value="credit_card"
                          checked={paymentMethod === "credit_card"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-slate-700">Credit Card</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          value="debit_card"
                          checked={paymentMethod === "debit_card"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-slate-700">Debit Card</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          value="cash"
                          checked={paymentMethod === "cash"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-slate-700">Cash</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modern-panel p-6 bg-linear-to-br from-slate-50 to-slate-100">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-slate-600">Base Rental</p>
                    <p className="font-semibold text-slate-900">₹{booking.total_amount?.toLocaleString("en-IN") || 0}</p>
                  </div>
                  {extraCharges > 0 && (
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-amber-600 font-semibold">Extra Charges</p>
                      <p className="font-semibold text-amber-600">+ ₹{Math.round(extraCharges).toLocaleString("en-IN")}</p>
                    </div>
                  )}
                  <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
                    <p className="text-lg font-bold text-slate-900">Final Amount</p>
                    <p className="text-2xl font-bold text-cyan-600">₹{Math.round(finalAmount).toLocaleString("en-IN")}</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-modern btn-modern-primary w-full mt-5"
                  onClick={handleConfirmPayment}
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : "Complete Drop-off & Payment"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminPaymentPage;
