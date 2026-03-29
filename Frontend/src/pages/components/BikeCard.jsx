import React from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL;
const BikeCard = ({
  bike_id,
  brand,
  model,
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
    <div className="w-full sm:w-72 h-full transition-transform duration-300 hover:scale-105">
      <div
        className="card overflow-hidden cursor-pointer h-full flex flex-col bg-white"
        onClick={handleBikeCardClick}
      >
        {/* Image Section */}
        <div className="relative bg-white p-4 h-48 flex items-center justify-center overflow-hidden">
          <img
            src={image_url}
            alt={brand + " " + model}
            className="h-full object-contain"
          />
        </div>

        {/* Content Section */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Bike Info */}
          <div className="mb-3">
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {brand} {model}
            </h3>
            <p className="text-xs text-gray-500">Premium Quality Bike</p>
          </div>

          {/* Duration */}
          <div className="mb-3 p-2 bg-blue-50 rounded-lg">
            <p className="text-xs text-gray-600">
              <span className="font-semibold text-gray-900">Duration:</span>
              <br />
              {durationString || "Select dates for duration"}
            </p>
          </div>

          {/* Price */}
          <div className="mb-4">
            <p className="text-gray-600 text-sm mb-1">Total Price</p>
            <p className="text-3xl font-bold text-blue-600">₹{total_amount}</p>
            <p className="text-xs text-gray-500 mt-1">
              + ₹{security_deposit} security deposit
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 mt-auto">
            <button
              onClick={handleBikeCardClick}
              className="flex-1 btn btn-outline text-sm py-2"
            >
              View Details
            </button>
            <button
              onClick={handleBookClick}
              className="flex-1 btn btn-primary text-sm py-2"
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
