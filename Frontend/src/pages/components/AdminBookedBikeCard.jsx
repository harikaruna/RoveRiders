import React from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_URL;

const AdminBookedBikeCard = ({
  bike_id,
  image_url,
  current_status,
  brand,
  model,
  user_name,
  booking_id,
  start_datetime,
  end_datetime,
  onPick,
}) => {
  const handleMakePicked = async () => {
    try {
      const res = await axios.post(
        `${API}/admin/makeBikePicked/`,
        { booking_id: booking_id },
        { withCredentials: true },
      );
      if (typeof onPick === "function") {
        await onPick();
      }
      toast.success("Pick-up confirmed!");
    } catch (err) {
      console.log(err);
      toast.error("Failed to confirm pick-up");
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
  const to_date = end_datetime.split("T")[0];
  const to_time = end_datetime.split("T")[1];

  return (
    <div className="w-full sm:w-80">
      <div className="card bg-white overflow-hidden h-full flex flex-col hover:shadow-lg transition-all">
        {/* Bike Image */}
        <div className="relative bg-gradient-to-b from-gray-100 to-gray-50 p-4 h-40 flex items-center justify-center overflow-hidden">
          <img
            src={image_url}
            alt={brand + " " + model}
            className="h-full object-contain"
          />
          <div className="absolute top-3 right-3 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {current_status}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Bike Info */}
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900">
              {brand} {model}
            </h3>
            <p className="text-xs text-gray-500 mt-1">Booking ID: {booking_id}</p>
          </div>

          {/* User Info */}
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-1">Booked by</p>
            <p className="font-semibold text-gray-900">{user_name}</p>
          </div>

          {/* DateTime Info */}
          <div className="space-y-3 mb-4">
            <div className="p-3 bg-green-50 rounded-lg border border-green-100">
              <p className="text-xs text-gray-600 font-semibold mb-1">Pick-up</p>
              <p className="text-sm text-gray-900">
                {formatDateTime(from_time, from_date)}
              </p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-100">
              <p className="text-xs text-gray-600 font-semibold mb-1">
                Drop-off
              </p>
              <p className="text-sm text-gray-900">
                {formatDateTime(to_time, to_date)}
              </p>
            </div>
          </div>

          {/* Action Button */}
          <button
            className="btn btn-primary w-full mt-auto py-3 font-semibold"
            onClick={handleMakePicked}
          >
            Mark as Picked Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminBookedBikeCard;
