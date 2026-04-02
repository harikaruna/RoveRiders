import React from "react";
import { useNavigate } from "react-router";
const API = import.meta.env.VITE_API_URL;

const AdminPickedBikeCard = ({
  bike_id,
  image_url,
  brand,
  model,
  registration_number,
  user_name,
  booking_id,
  end_datetime,
  onDrop,
  booking,
}) => {
  const navigate = useNavigate();

  const openBookingDetails = () => {
    navigate("/admin/bookingDetail", { state: { booking: booking || null } });
  };

  const formatDateTime = (dateTime) => {
    if (!dateTime) return "-";
    const dt = new Date(dateTime);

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
  };

  const handleMakeDropped = async () => {
    navigate("/admin/payment", { state: { booking: booking || null } });
  };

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
        <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-slate-200 bg-linear-to-br from-slate-100 to-orange-50 p-4">
          <img
            src={image_url}
            alt={`${brand} ${model}`}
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

          <div className="mb-4 rounded-lg border border-sky-100 bg-sky-50 p-3">
            <p className="mb-1 text-xs text-slate-600">Booked by</p>
            <p className="font-semibold text-slate-900">{user_name}</p>
          </div>

          <div className="mb-4">
            <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-3">
              <p className="mb-1 text-xs font-semibold text-slate-600">Drop-off</p>
              <p className="text-sm text-slate-900">
                {formatDateTime(end_datetime)}
              </p>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleMakeDropped();
            }}
            className="btn-modern btn-modern-primary mt-auto w-full py-3"
          >
            Mark as Dropped
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPickedBikeCard;
