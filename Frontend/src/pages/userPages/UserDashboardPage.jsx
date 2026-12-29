import React, { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import { AuthContext } from "../../../context/Authcontext";
import axios from "axios";
import toast from "react-hot-toast";
import { createPortal } from "react-dom";

const API = import.meta.env.VITE_API_URL;

const UserDashboardPage = () => {
  const { currentUser } = useContext(AuthContext);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [cancelLoadingId, setCancelLoadingId] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelBookingId, setCancelBookingId] = useState(null);
  const [pastSearch, setPastSearch] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [currentBookings, setCurrentBookings] = useState([]);
  const [pastBookings, setPastBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      setLoadingBookings(true);
      const res = await axios.post(
        `${API}/user/bookings`,
        {},
        { withCredentials: true },
      );
      setCurrentBookings(res.data?.currentBookings || []);
      setPastBookings(res.data?.pastBookings || []);
    } catch (err) {
      console.log(err);
      toast.error("Unable to load bookings");
      setCurrentBookings([]);
      setPastBookings([]);
    } finally {
      setLoadingBookings(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const totalBookings = useMemo(
    () => currentBookings.length + pastBookings.length,
    [currentBookings.length, pastBookings.length],
  );

  const displayStatus = (booking) => {
    const status = String(booking?.booking_status || "").toLowerCase();
    return status || "-";
  };

  const filteredPastBookings = useMemo(() => {
    const q = pastSearch.trim().toLowerCase();
    if (!q) return pastBookings;

    return pastBookings.filter((booking) => {
      const bikeName = `${booking.brand || ""} ${booking.model || ""}`.toLowerCase();
      const cityHub = `${booking.city_name || ""} ${booking.hub_name || ""}`.toLowerCase();
      const status = String(displayStatus(booking)).toLowerCase();
      const bookingId = String(booking.booking_id || "").toLowerCase();
      return (
        bikeName.includes(q) ||
        cityHub.includes(q) ||
        status.includes(q) ||
        bookingId.includes(q)
      );
    });
  }, [pastBookings, pastSearch]);

  const formatDateTime = (dateTime, emptyText = "-") => {
    if (!dateTime) return emptyText;
    const dt = new Date(dateTime);
    const datePart = dt.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const timePart = dt.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    return `${datePart}, ${timePart}`;
  };

  const handleOpenVerifyModal = () => {
    window.dispatchEvent(new Event("open-verify-license-modal"));
  };

  const confirmCancelBooking = async () => {
    if (!cancelBookingId) return;
    try {
      setCancelLoadingId(cancelBookingId);
      await axios.post(
        `${API}/user/cancelBooking`,
        { booking_id: cancelBookingId },
        { withCredentials: true },
      );
      toast.success("Booking cancelled");
      setShowCancelModal(false);
      setCancelBookingId(null);
      await fetchBookings();
    } catch (err) {
      console.log(err);
      toast.error("Unable to cancel booking");
    } finally {
      setCancelLoadingId(null);
    }
  };

  const openCancelModal = (bookingId) => {
    setCancelBookingId(bookingId);
    setShowCancelModal(true);
  };

  return (
    <>
      <Navbar />
      <div className="app-shell">
        <div className="page-wrap app-section">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Rider Dashboard</p>
            <h1 className="modern-title text-5xl text-slate-900">
              Welcome back, {currentUser?.user_name || "Rider"}
            </h1>
          </div>

          <div className="modern-panel mb-8 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-600">Total Bookings</p>
                <h3 className="mt-1 text-4xl font-bold text-slate-900">
                  {totalBookings}
                </h3>
              </div>
              <div className="flex gap-3 flex-wrap">
                <Link to="/user/booking" className="btn-modern btn-modern-primary">
                  Go to Booking
                </Link>
                {!currentUser?.is_verified && (
                  <button onClick={handleOpenVerifyModal} className="btn-modern btn-modern-ghost">
                    Verify
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="modern-panel p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900">
                  Current Bookings
                </h3>
                <span className="badge-soft badge-soft-cyan">
                  {currentBookings.length}
                </span>
              </div>

              {loadingBookings ? (
                <p className="text-slate-600">Loading...</p>
              ) : currentBookings.length === 0 ? (
                <p className="text-slate-600">No current bookings.</p>
              ) : (
                <div className="space-y-4">
                  {currentBookings.map((booking) => (
                    <div
                      key={booking.booking_id}
                      className="lift-hover cursor-pointer rounded-xl border border-slate-200 bg-white p-4"
                      onClick={() => setSelectedBooking(booking)}
                    >
                      <p className="font-bold text-slate-900">
                        {booking.brand} {booking.model}
                      </p>
                      <p className="text-sm text-slate-600">
                        {booking.city_name || "-"} {booking.hub_name ? `• ${booking.hub_name}` : ""}
                      </p>
                      <p className="mt-2 text-sm text-slate-800">
                        Start: {formatDateTime(booking.start_datetime)}
                      </p>
                      <p className="text-sm text-slate-800">
                        End: {formatDateTime(booking.end_datetime)}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-cyan-700">
                        Status: {displayStatus(booking)}
                      </p>
                      {String(booking.booking_status || "").toLowerCase() === "booked" && (
                        <button
                          className="btn btn-danger mt-3"
                          disabled={cancelLoadingId === booking.booking_id}
                          onClick={(e) => {
                            e.stopPropagation();
                            openCancelModal(booking.booking_id);
                          }}
                        >
                          {cancelLoadingId === booking.booking_id ? "Cancelling..." : "Cancel Booking"}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="modern-panel p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900">
                  Past Bookings
                </h3>
                <span className="badge-soft badge-soft-amber">
                  {filteredPastBookings.length}
                </span>
              </div>

              <input
                type="text"
                value={pastSearch}
                onChange={(e) => setPastSearch(e.target.value)}
                placeholder="Search past bookings"
                className="input-modern mb-4"
              />

              {loadingBookings ? (
                <p className="text-slate-600">Loading...</p>
              ) : filteredPastBookings.length === 0 ? (
                <p className="text-slate-600">No past bookings.</p>
              ) : (
                <div className="space-y-4">
                  {filteredPastBookings.map((booking) => (
                    <div
                      key={booking.booking_id}
                      className="lift-hover cursor-pointer rounded-xl border border-slate-200 bg-white p-4"
                      onClick={() => setSelectedBooking(booking)}
                    >
                      <p className="font-bold text-slate-900">
                        {booking.brand} {booking.model}
                      </p>
                      <p className="text-sm text-slate-600">
                        {booking.city_name || "-"} {booking.hub_name ? `• ${booking.hub_name}` : ""}
                      </p>
                      <p className="mt-2 text-sm text-slate-800">
                        Start: {formatDateTime(booking.start_datetime)}
                      </p>
                      <p className="text-sm text-slate-800">
                        End: {formatDateTime(booking.end_datetime)}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-cyan-700">
                        Status: {displayStatus(booking)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {showCancelModal && createPortal(
            <div
              className="fixed inset-0 z-70 flex items-center justify-center bg-slate-900/20 backdrop-blur-[2px] p-4"
              onClick={() => {
                if (!cancelLoadingId) {
                  setShowCancelModal(false);
                  setCancelBookingId(null);
                }
              }}
            >
              <div
                className="modern-panel w-full max-w-md p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold text-slate-900">Cancel Booking</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Security deposit will not be refunded. Do you want to cancel this booking?
                </p>

                <div className="mt-5 flex justify-end gap-3">
                  <button
                    type="button"
                    className="btn-modern btn-modern-ghost"
                    onClick={() => {
                      setShowCancelModal(false);
                      setCancelBookingId(null);
                    }}
                    disabled={Boolean(cancelLoadingId)}
                  >
                    Keep Booking
                  </button>
                  <button
                    type="button"
                    className="btn-modern btn-danger"
                    onClick={confirmCancelBooking}
                    disabled={Boolean(cancelLoadingId)}
                  >
                    {cancelLoadingId ? "Cancelling..." : "Confirm Cancel"}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )}

          {selectedBooking && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              style={{ backgroundColor: "rgba(15, 23, 42, 0.45)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)" }}
              onClick={() => setSelectedBooking(null)}
            >
              <div
                className="modern-panel w-full max-w-2xl p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-slate-900">
                    Booking Details
                  </h3>
                  <button className="btn-modern btn-modern-ghost" onClick={() => setSelectedBooking(null)}>
                    Close
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-sm text-slate-600">Bike</p>
                    <p className="font-bold text-slate-900">
                      {selectedBooking.brand} {selectedBooking.model}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-sm text-slate-600">Status</p>
                    <p className="font-bold text-slate-900">
                      {displayStatus(selectedBooking)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-sm text-slate-600">Registration Number</p>
                    <p className="font-bold text-slate-900">
                      {selectedBooking.registration_number || "-"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-sm text-slate-600">Location</p>
                    <p className="font-bold text-slate-900">
                      {selectedBooking.city_name || "-"} {selectedBooking.hub_name ? `• ${selectedBooking.hub_name}` : ""}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-sm text-slate-600">Start</p>
                    <p className="font-bold text-slate-900">
                      {formatDateTime(selectedBooking.start_datetime)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-sm text-slate-600">End</p>
                    <p className="font-bold text-slate-900">
                      {formatDateTime(selectedBooking.end_datetime)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-sm text-slate-600">Pickup Time</p>
                    <p className="font-bold text-slate-900">
                      {formatDateTime(selectedBooking.pickup_time, "Not picked up yet")}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-sm text-slate-600">Drop Time</p>
                    <p className="font-bold text-slate-900">
                      {formatDateTime(selectedBooking.drop_time, "Not dropped yet")}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4 col-span-full">
                    <p className="text-sm text-slate-600 mb-3">Payment Breakdown</p>
                    {(() => {
                      const extraCharges = Number(selectedBooking.extra_charges) || 0;
                      const finalRentalAmount = Number(selectedBooking.total_amount) || 0;
                      const securityDeposit = Number(selectedBooking.security_deposit) || 0;
                      const baseRentalAmount = Math.max(finalRentalAmount - extraCharges, 0);
                      const totalPaid = baseRentalAmount + securityDeposit + extraCharges;

                      return (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-700">Base Rental:</span>
                        <span className="font-bold text-slate-900">₹{baseRentalAmount.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-700">Security Deposit:</span>
                        <span className="font-bold text-slate-900">₹{securityDeposit.toLocaleString('en-IN')}</span>
                      </div>
                      {extraCharges > 0 && (
                        <div className="flex flex-col gap-1 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-amber-800 font-semibold">Additional Charges:</span>
                            <span className="font-bold text-amber-800">₹{extraCharges.toLocaleString('en-IN')}</span>
                          </div>
                          <p className="text-xs text-amber-700 mt-1">
                            <span className="font-semibold">Reason:</span> {selectedBooking.charge_reason || "-"}
                          </p>
                        </div>
                      )}
                      <div className="border-t border-slate-200 pt-2 mt-2 flex justify-between items-center">
                        <span className="text-sm font-semibold text-slate-900">Total Paid:</span>
                        <span className="font-bold text-lg text-cyan-600">₹{totalPaid.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default UserDashboardPage;