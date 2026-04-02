import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router";
import AdminNavbar from "../components/AdminNavbar";
import ConfirmModal from "../components/ConfirmModal";

const API = import.meta.env.VITE_API_URL;

const formatDate = (value) => {
  if (!value) return "N/A";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "N/A";
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const AdminBikeDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bikeDetails, setBikeDetails] = useState(location.state?.bike || null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  if (!bikeDetails) {
    return (
      <>
        <AdminNavbar />
        <div className="app-shell min-h-screen py-10">
          <div className="page-wrap">
            <div className="modern-panel p-8 text-center">
              <h2 className="text-2xl font-bold text-slate-900">No Bike Data Found</h2>
              <p className="mt-2 text-slate-600">Open bike details from the All Bikes page.</p>
              <button
                className="btn-modern btn-modern-primary mt-5"
                onClick={() => navigate("/admin/all")}
              >
                Back to All Bikes
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  const normalizedStatus = String(bikeDetails.current_status || "").trim().toLowerCase();
  const statusLabel =
    normalizedStatus === "picked"
      ? "Picked"
      : normalizedStatus === "booked"
        ? "Booked"
        : Number(bikeDetails.is_active) === 1
          ? "Available"
          : "In Maintenance";

  const statusClass =
    statusLabel === "Available"
      ? "status-pill status-pill-green"
      : statusLabel === "Booked" || statusLabel === "Picked"
        ? "status-pill status-pill-yellow"
        : "status-pill status-pill-red";

  const isPickedOrBooked = statusLabel === "Picked" || statusLabel === "Booked";
  const canToggleMaintenance = !isPickedOrBooked;
  const nextIsActive = Number(bikeDetails.is_active) === 1 ? 0 : 1;
  const maintenanceActionLabel = Number(bikeDetails.is_active) === 1 ? "Start Maintenance" : "Mark as Available";

  const handleToggleMaintenance = async () => {
    if (!canToggleMaintenance || isUpdating) return;

    try {
      setIsUpdating(true);
      await axios.post(
        `${API}/admin/toggleBikeMaintenance`,
        { bike_id: bikeDetails.bike_id, is_active: nextIsActive },
        { withCredentials: true },
      );
      setBikeDetails((prev) => ({
        ...prev,
        is_active: nextIsActive,
        last_service_date:
          nextIsActive === 1 ? new Date().toISOString().slice(0, 10) : prev.last_service_date,
      }));
      setShowConfirm(false);
      toast.success(nextIsActive === 0 ? "Bike moved to maintenance" : "Bike marked as available");
    } catch (err) {
      console.log(err);
      toast.error("Failed to update bike status");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <AdminNavbar />

      <div className="app-shell min-h-screen py-8 md:py-10">
        <div className="page-wrap">
          <div className="mb-7 flex items-center justify-between gap-3">
            <div>
              <h1 className="modern-title text-4xl text-slate-900 sm:text-5xl">Bike Details</h1>
            </div>
            <button className="btn-modern btn-modern-ghost" onClick={() => navigate("/admin/all")}>Back</button>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1.08fr]">
            <div className="modern-panel flex items-center justify-center p-7">
              <img
                src={bikeDetails.image_url}
                alt={`${bikeDetails.brand || "Bike"} ${bikeDetails.model || ""}`}
                className="h-auto w-full max-w-lg object-contain"
              />
            </div>

            <div className="space-y-5">
              <div className="modern-panel p-6">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Selected Bike</p>
                  <span className={statusClass}>{statusLabel}</span>
                </div>
                <h2 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">
                  {`${bikeDetails.brand || ""} ${bikeDetails.model || ""}`.trim() || "Bike"}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Registration No: <span className="font-semibold text-slate-900">{bikeDetails.registration_number || "-"}</span>
                </p>
                {canToggleMaintenance ? (
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      className="btn-modern btn-modern-primary"
                      onClick={() => setShowConfirm(true)}
                      disabled={isUpdating}
                    >
                      {isUpdating ? "Updating..." : maintenanceActionLabel}
                    </button>

                    <ConfirmModal
                      open={showConfirm}
                      title="Confirm Status Change"
                      message={
                        nextIsActive === 0
                          ? "Move this bike to maintenance?"
                          : "Mark this bike as available?"
                      }
                      confirmText="Yes, Confirm"
                      onConfirm={handleToggleMaintenance}
                      onCancel={() => setShowConfirm(false)}
                      loading={isUpdating}
                    />
                  </div>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Type</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.type || "N/A"}</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Engine</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.engine_cc || "N/A"} cc</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Fuel Type</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.fuel_type || "N/A"}</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Mileage</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.mileage || "N/A"}</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Year</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.year || "N/A"}</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Color</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.color || "N/A"}</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Insurance Expiry</p>
                  <p className="mt-1 font-semibold text-slate-900">{formatDate(bikeDetails.insurance_expiry)}</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Last Service Date</p>
                  <p className="mt-1 font-semibold text-slate-900">{formatDate(bikeDetails.last_service_date)}</p>
                </div>
              </div>

              <div className="modern-panel p-6">
                <h3 className="text-lg font-bold text-slate-900">Pricing</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Per Hour</p>
                    <p className="mt-1 font-semibold text-slate-900">₹{bikeDetails.price_per_hour ?? 0}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Per Day</p>
                    <p className="mt-1 font-semibold text-slate-900">₹{bikeDetails.price_per_day ?? 0}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminBikeDetail;
