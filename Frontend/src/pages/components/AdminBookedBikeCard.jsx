import React from "react";
import axios from "axios";
import toast from "react-hot-toast";
import ConfirmModal from "./ConfirmModal";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL;

const AdminBookedBikeCard = ({
  bike_id,
  image_url,
  brand,
  model,
  registration_number,
  user_name,
  booking_id,
  start_datetime,
  onPick,
  booking,
}) => {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const openBookingDetails = () => {
    navigate("/admin/bookingDetail", { state: { booking: booking || null } });
  };

  const handleMakePicked = async () => {
    const startTime = new Date(start_datetime);
    const now = new Date();

    // Prevent Marked as Pickup before start time 
    // if (now < startTime) {
    //   toast.error(`Cannot pick up before ${startTime.toLocaleString()}`);
    //   setShowConfirm(false);
    //   return;
    // }

    setLoading(true);

    try {
      const res = await axios.post(
        `${API}/admin/makeBikePicked/`,
        { booking_id: booking_id },
        { withCredentials: true },
      );
      if (typeof onPick === "function") {
        await onPick();
      }
      setShowConfirm(false);
      toast.success("Pick-up confirmed!");
    } catch (err) {
      console.log(err);
      toast.error("Failed to confirm pick-up");
    } finally {
      setLoading(false);
    }
  };

  function formatDateTime(time, date) {
    const dt = new Date(`${date}T${time}`);

    const timePart = dt.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const datePart = dt.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    return `${timePart} • ${datePart}`;
  }

  const from_date = start_datetime.split("T")[0];
  const from_time = start_datetime.split("T")[1];
  return (
    <div className="w-full sm:w-80">
      <div
        className="modern-panel lift-hover flex h-full cursor-pointer flex-col overflow-hidden"
        role="button"
        tabIndex={0}
        onClick={openBookingDetails}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openBookingDetails();
          }
        }}
      >
        <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-slate-200 bg-linear-to-br from-slate-100 to-amber-50 p-4">
          <img
            src={image_url}
            alt={brand + " " + model}
            className="h-full object-contain"
          />
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-slate-900">
              {brand} {model}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Registration No: {registration_number || "-"}
            </p>
          </div>

          <div className="mb-4 rounded-lg bg-sky-50 p-3">
            <p className="mb-1 text-xs text-slate-600">Booked by</p>
            <p className="font-semibold text-slate-900">{user_name}</p>
          </div>

          <div className="mb-4">
            <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-3">
              <p className="mb-1 text-xs font-semibold text-slate-600">Pick-up</p>
              <p className="text-sm text-slate-900">
                {formatDateTime(from_time, from_date)}
              </p>
            </div>
          </div>

          <button
            className="btn-modern btn-modern-primary mt-auto w-full py-3"
            onClick={(e) => {
              e.stopPropagation();
              setShowConfirm(true);
            }}
            disabled={loading}
          >
            {loading ? "Processing..." : "Mark as Picked Up"}
          </button>

          <ConfirmModal
            open={showConfirm}
            title="Confirm Pick-up"
            message="Mark this booking as picked up?"
            confirmText="Yes, Confirm"
            onConfirm={handleMakePicked}
            onCancel={() => setShowConfirm(false)}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminBookedBikeCard;
