import React from "react";
import axios from "axios";
import toast from "react-hot-toast";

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
  onBooked,
}) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const isVerified = user?.is_verified;

  const calculatePrice = () => {
    const days = Number(duration?.days ??0);
    const hours = Number(duration?.hours ?? 0)
    const mins = Number(duration?.mins ??0);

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
      return days * price_per_day + ((hours * price_per_hour)*3)/4;
    }
    if (days !== 0 && hours === 0 && mins === 0) {
      return days * price_per_day;
    }
  };


  const handleBookClick = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${API}/user/bookBike/`,
        {
          bike_id: bike_id,
          start_datetime: from_date + "T" + from_time,
          end_datetime: to_date + "T" + to_time,
          total_amount: calculatePrice(),
          security_deposit: (calculatePrice()*25)/100,
        },
        {
          withCredentials: true,
        },
      );
      if (typeof onBooked === "function") {
        await onBooked();
      }
      toast.success("Booking Successs");
    } catch (err) {
      console.log(err.response?.data || err);
    }
  };
  return (
    <div className="gap-4 h-min-screen  ">
      <div className="mt-4 ml-3 w-fit flex  flex-col items-center justify-center border-2 p-5 glass-card">
        <img
          src={image_url}
          alt={brand + " " + model + "'s Image"}
          className="h-50"
        />
        <h1 className="flex justify-center mt-5">Brand: {brand}</h1>
        <h1 className="flex justify-center">Model :{model}</h1>
        <h1><b>Price:</b>{calculatePrice()}</h1>
        {/* <div>
        <h1>From: </h1>
        <p>{from_date}</p>
        <p>{from_time}</p>
      </div>
      <div>
        <h1>To: </h1>
        <p>{to_date}</p>
        <p>{to_time}</p>
      </div> */}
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
