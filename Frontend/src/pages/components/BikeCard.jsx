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
  const security_deposit = Math.floor((total_amount*25)/100)

  const handleBikeCardClick = async () => {
    navigate("/user/bike/", {
      state: {
        bike_id: bike_id,
        from_date: from_date,
        from_time: from_time,
        to_date: to_date,
        to_time: to_time,
        price:total_amount,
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
    return navigate("/user/payment",{state:{
      bike_id,
      from_date,
      from_time,
      to_date,
      to_time,
      total_amount,
      security_deposit,
      is_completed:1,
      payment_type:"SD"

    }})
  };

  return (
    <div className="gap-4 h-min-screen transition-transform duration-300 hover:scale-105 ">
      <div
        className="mt-4 ml-3 w-fit flex  flex-col items-center justify-center border-2 p-5 glass-card"
        onClick={handleBikeCardClick}
      >
        <img
          src={image_url}
          alt={brand + " " + model + "'s Image"}
          className="h-50"
        />
        <h1 className="flex justify-center mt-5">Brand: {brand}</h1>
        <h1 className="flex justify-center">Model :{model}</h1>
        <h1>
          <b>Price:</b>
          {total_amount}
        </h1>
        <p>Duration:{durationString} </p>
        <button
          className="border-2 border-black rounded-2xl px-4 py-2 mt-2 hover:bg-black hover:text-white"
          onClick={handleBookClick}
        >
          Book Now
        </button>
      </div>
    </div>
  );
};
export default BikeCard;

/*      

, type, engine_cc, fuel_type, year, color, registration_number, availability_status, mileage, insurance_expiry, last_service_date,

<h1>Type: {type}</h1>
      <h1>Engine CC: {engine_cc}</h1>
      <h1>Fuel Type: {fuel_type}</h1>
      <h1>Year of Manufacture: {year}</h1>
      <h1>Colour: {color}</h1>
      <h1>Registeration Number: {registration_number}</h1>
      <h1>Availability Status: {availability_status}</h1>
      <h1>Mileage: {mileage}</h1>
      <h1>Insurance Expiry: {insurance_expiry.split("T")[0]}</h1>
      <h1>Last Service Date: {last_service_date.split("T")[0]}</h1>*/
