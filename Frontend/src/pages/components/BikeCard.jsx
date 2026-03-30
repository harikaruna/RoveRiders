import React from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL;
const BikeCard = ({
  bike_id,
  brand,
  model,
  bike_type,
  image_url,
  from_date,
  from_time,
  to_date,
  to_time,
  durationString,
  duration,
  price_per_hour,
  price_per_day,
}) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const isVerified = user?.is_verified;
  const bikeTypeLabel = String(bike_type || "Standard")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  const calculatePrice = () => {
    const days = Number(duration?.days ?? 0);
    const hours = Number(duration?.hours ?? 0);
    const mins = Number(duration?.mins ?? 0);

    if (days == 0 && mins == 0) {
      return hours * price_per_hour;
    }
    if (days == 0 && hours == 0 && mins == 30) {
      return (price_per_hour * 3) / 4;
    }
    if (days == 0 && mins == 30) {
      return hours * price_per_hour + (price_per_hour * 1) / 4;
    }
    if (days != 0 && hours != 0 && mins != 0) {
      return (
        price_per_day * days +
        (price_per_hour * hours * 3) / 4 +
        (price_per_hour * 1) / 4
      );
    }
    if (days != 0 && hours == 0 && mins != 0) {
      return price_per_day * days + (price_per_hour * 1) / 4;
    }
    if (days !== 0 && hours !== 0 && mins === 0) {
      return days * price_per_day + (hours * price_per_hour * 3) / 4;
    }
    if (days !== 0 && hours === 0 && mins === 0) {
      return days * price_per_day;
    }
  };

  const total_amount = Math.floor(calculatePrice());
  const security_deposit = Math.floor((total_amount * 25) / 100);

  const handleBikeCardClick = async () => {
    navigate("/user/bike/", {
      state: {
        bike_id: bike_id,
        from_date: from_date,
        from_time: from_time,
        to_date: to_date,
        to_time: to_time,
        price: total_amount,
      },
    });
  };

  const handleBookClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isVerified) {
      return toast.error(
        "You Have To Verify Your Driving License Before Booking",
      );
    }
    return navigate("/user/payment", {
      state: {
        bike_id,
        from_date,
        from_time,
        to_date,
        to_time,
        total_amount,
        security_deposit,
        is_completed: 1,
        payment_type: "SD",
      },
    });
  };

  return (
    <div className="h-full w-full sm:w-72">
      <div
        className="modern-panel lift-hover flex h-full cursor-pointer flex-col overflow-hidden"
        onClick={handleBikeCardClick}
      >
        <div className="relative flex h-48 items-center justify-center overflow-hidden border-b border-slate-200 bg-linear-to-br from-slate-50 to-cyan-50 p-4">
          <img
            src={image_url}
            alt={brand + " " + model}
            className="h-full w-full scale-110 object-contain"
          />
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div className="mb-3">
            <h3 className="mb-1 text-lg font-bold text-slate-900">
              {brand} {model}
            </h3>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
              {bikeTypeLabel}
            </p>
          </div>

          <div className="mb-3 rounded-lg bg-sky-50 p-2.5">
            <p className="text-xs text-slate-600">
              <span className="font-semibold text-slate-900">Duration:</span>
              <br />
              {durationString || "Select dates for duration"}
            </p>
          </div>

          <div className="mb-4">
            <p className="mb-1 text-sm text-slate-600">Total Price</p>
            <p className="text-3xl font-bold text-cyan-700">₹{total_amount}</p>
            <p className="mt-1 text-xs text-slate-500">
              + ₹{security_deposit} security deposit
            </p>
          </div>

          <div className="mt-auto flex gap-2">
            <button
              onClick={handleBikeCardClick}
              className="btn-modern btn-modern-ghost flex-1 text-sm"
            >
              View Details
            </button>
            <button
              onClick={handleBookClick}
              className="btn-modern btn-modern-primary flex-1 text-sm"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default BikeCard;
