import React from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router";
import AdminNavbar from "../components/AdminNavbar";
import ConfirmModal from "../components/ConfirmModal";

const API = import.meta.env.VITE_API_URL;

const formatDateTime = (value, emptyText = "Not available") => {
  if (!value) return emptyText;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return emptyText;
  return parsed.toLocaleString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const formatCurrency = (value, emptyText = "Not available") => {
  const amount = Number(value);
  if (Number.isNaN(amount)) return emptyText;
  return `Rs ${amount.toLocaleString("en-IN")}`;
};

const formatStatus = (value) => {
  const status = String(value || "").trim().toLowerCase();
  if (!status) return "Unknown";
  return status.charAt(0).toUpperCase() + status.slice(1);
};

const AdminBookingDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [booking, setBooking] = React.useState(location.state?.booking || null);
  const [actionLoading, setActionLoading] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);

  const normalizedStatus = String(booking?.booking_status || "").trim().toLowerCase();
  const canMarkPicked = normalizedStatus === "booked";
  const canMarkDropped = normalizedStatus === "picked";
  const actionLabel = canMarkPicked
    ? "Mark as Picked"
    : canMarkDropped
      ? "Mark as Dropped"
      : "";

  const handleConfirmAction = async () => {
    if (!booking?.booking_id || actionLoading || !canMarkPicked) return;

    const startTime = new Date(booking.start_datetime);
    const now = new Date();

    // if (now < startTime) {
    //   toast.error(`Cannot pick up before ${startTime.toLocaleString()}`);
    //   setShowConfirm(false);
    //   return;
    // }

    setActionLoading(true);
    const targetEndpoint = "/admin/makeBikePicked/";

    try {
      await axios.post(
        `${API}${targetEndpoint}`,
        { booking_id: booking.booking_id },
        { withCredentials: true },
      );

      const nowIso = new Date().toISOString();
      setBooking((prev) => {
        if (!prev) return prev;
        return { ...prev, booking_status: "picked", pickup_time: prev.pickup_time || nowIso };
      });
      setShowConfirm(false);
      toast.success("Booking marked as picked.");
      navigate("/admin/picked")
    } catch (error) {
      console.log(error);
      toast.error("Failed to update booking status");
    } finally {
      setActionLoading(false);
    }
  };

  if (!booking) {
    return (
      <>
        <AdminNavbar />
        <div className="app-shell min-h-screen py-10">
          <div className="page-wrap">
            <div className="modern-panel p-8 text-center">
              <h2 className="text-2xl font-bold text-slate-900">No Booking Data Found</h2>
              <p className="mt-2 text-slate-600">
                Open this page by clicking a bike card from Booked or Active Rentals.
              </p>
              <button
                className="btn-modern btn-modern-primary mt-5"
                onClick={() => navigate("/admin/home")}
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <AdminNavbar />
      <div className="app-shell min-h-screen py-8 md:py-10">
        <div className="page-wrap">
          <div className="mb-7 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Booking Overview
              </p>
              <h1 className="modern-title mt-1 text-4xl text-slate-900 sm:text-5xl">Booking Details</h1>
            </div>
            <button className="btn-modern btn-modern-ghost" onClick={() => navigate(-1)}>
              Back
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1.08fr]">
            <div className="modern-panel flex items-center justify-center p-7">
              <img
                src={booking.image_url}
                alt={`${booking.brand || "Bike"} ${booking.model || ""}`}
                className="h-auto w-full max-w-lg object-contain"
              />
            </div>

            <div className="space-y-5">
              <div className="modern-panel p-6">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Bike</p>
                  <span className="status-pill status-pill-yellow">{formatStatus(booking.booking_status)}</span>
                </div>
                <h2 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">
                  {`${booking.brand || ""} ${booking.model || ""}`.trim() || "Bike"}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Registration No:{" "}
                  <span className="font-semibold text-slate-900">{booking.registration_number || "-"}</span>
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Booking ID: <span className="font-semibold text-slate-900">{booking.booking_id || "-"}</span>
                </p>

                {(canMarkPicked || canMarkDropped) && (
                  <div className="mt-5">
                    <button
                      type="button"
                      className="btn-modern btn-modern-primary"
                      onClick={() => {
                        if (canMarkDropped) {
                          navigate("/admin/payment", { state: { booking: booking } });
                        } else {
                          setShowConfirm(true);
                        }
                      }}
                      disabled={actionLoading}
                    >
                      {actionLoading ? "Updating..." : actionLabel}
                    </button>
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Customer</p>
                  <p className="mt-1 font-semibold text-slate-900">{booking.user_name || "N/A"}</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Phone</p>
                  <p className="mt-1 font-semibold text-slate-900">{booking.user_phone || "Not provided"}</p>
                </div>
              </div>

              <div className="modern-panel p-6">
                <h3 className="text-lg font-bold text-slate-900">Trip Schedule</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Start</p>
                    <p className="mt-1 font-semibold text-slate-900">{formatDateTime(booking.start_datetime)}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">End</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {formatDateTime(booking.end_datetime || booking.to_datetime)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Pick Time</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {formatDateTime(booking.pickup_time || booking.pick_time, "Not picked yet")}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Drop Time</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {formatDateTime(booking.drop_time, "Not dropped yet")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="modern-panel p-6">
                <h3 className="text-lg font-bold text-slate-900">Payment</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Total Price</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {formatCurrency(booking.total_amount || booking.total_price, "Pending")}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Security Deposit</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {formatCurrency(booking.security_deposit, "Not available")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {canMarkPicked && (
            <ConfirmModal
              open={showConfirm}
              title="Confirm Pickup"
              message="Mark this booking as picked?"
              confirmText="Yes, Mark Picked"
              onConfirm={handleConfirmAction}
              onCancel={() => setShowConfirm(false)}
              loading={actionLoading}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default AdminBookingDetail;
