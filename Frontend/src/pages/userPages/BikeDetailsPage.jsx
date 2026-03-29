import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import { BookBike } from "../../Services/BookBike.js";

const API = import.meta.env.VITE_API_URL;

const BikeDetailsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [bikeDetails, setBikeDetails] = useState([]);
  const {
    bike_id,
    from_date,
    from_time,
    to_date,
    to_time,
    price,
  } = location.state || {};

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

    return `${timePart} , ${datePart}`;
  }

  useEffect(() => {
    if (!bike_id) {
      return navigate("/user/availableBikes/");
    }
    const fetchBikeDetails = async () => {
      try {
        const res = await axios.post(
          `${API}/user/bike/`,
          { bike_id: bike_id },
          { withCredentials: true },
        );
        setBikeDetails(res.data[0]);
      } catch (err) {
        if (err) {
          console.log(err.response);
        }
      }
    };
    fetchBikeDetails();
  }, [bike_id, navigate]);

  const security_deposit = Math.floor((price * 25) / 100);
  const handleBookClick = () => {
    navigate("/user/payment/", {
      state: {
        security_deposit: security_deposit, 
        is_completed: 1,
        payment_type: "SD",
        bike_id: bikeDetails.bike_id,
        from_date: from_date,
        from_time: from_time,
        to_date: to_date,
        to_time: to_time,
        total_amount:price
      },
    });
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen py-8 md:py-12" style={{ backgroundColor: "#222831" }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Section */}
            <div
              className="self-start flex items-center justify-center rounded-2xl p-6 md:p-8 border"
              style={{ backgroundColor: "#FFFFFF", borderColor: "#00ADB5" }}
            >
              <img
                src={bikeDetails.image_url}
                alt=""
                className="max-w-full h-auto object-contain"
              />
            </div>

            {/* Details Section */}
            <div className="flex flex-col justify-center space-y-6">
              {/* Title */}
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2" style={{ color: "#EEEEEE" }}>
                  {`${bikeDetails.brand} ${bikeDetails.model}`}
                </h1>
              </div>

              {/* Booking Info Card */}
              <div className="card p-6 space-y-3" style={{ backgroundColor: "#EEEEEE" }}>
                <h3 className="font-semibold" style={{ color: "#222831" }}>Booking Period</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs" style={{ color: "#393E46" }}>Pick-up</p>
                    <p className="font-semibold" style={{ color: "#222831" }}>{formatDateTime(from_time, from_date)}</p>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: "#393E46" }}>Drop-off</p>
                    <p className="font-semibold" style={{ color: "#222831" }}>{formatDateTime(to_time, to_date)}</p>
                  </div>
                </div>
              </div>

              {/* Bike Features */}
              <div className="grid grid-cols-2 gap-4">
                <div className="card p-4" style={{ backgroundColor: "#EEEEEE" }}>
                  <p className="text-xs" style={{ color: "#393E46" }}>Fuel Type</p>
                  <p className="font-semibold" style={{ color: "#222831" }}>{bikeDetails.fuel_type || "N/A"}</p>
                </div>
                <div className="card p-4" style={{ backgroundColor: "#EEEEEE" }}>
                  <p className="text-xs" style={{ color: "#393E46" }}>Engine</p>
                  <p className="font-semibold" style={{ color: "#222831" }}>{bikeDetails.engine_cc || "N/A"} cc</p>
                </div>
                <div className="card p-4" style={{ backgroundColor: "#EEEEEE" }}>
                  <p className="text-xs" style={{ color: "#393E46" }}>Year</p>
                  <p className="font-semibold" style={{ color: "#222831" }}>{bikeDetails.year || "N/A"}</p>
                </div>
                <div className="card p-4" style={{ backgroundColor: "#EEEEEE" }}>
                  <p className="text-xs" style={{ color: "#393E46" }}>Color</p>
                  <p className="font-semibold" style={{ color: "#222831" }}>{bikeDetails.color || "N/A"}</p>
                </div>
              </div>

              {/* Price Card */}
              <div className="card p-6 space-y-4" style={{ backgroundColor: "#222831", color: "#EEEEEE" }}>
                <div>
                  <p className="text-sm" style={{ color: "#EEEEEE" }}>Total Rent Amount</p>
                  <p className="text-4xl font-bold" style={{ color: "#EEEEEE" }}>₹{price}</p>
                </div>
                <div className="border-t pt-4" style={{ borderColor: "#393E46" }}>
                  <p className="text-sm mb-2" style={{ color: "#EEEEEE" }}>Security Deposit (25%)</p>
                  <p className="text-2xl font-bold" style={{ color: "#EEEEEE" }}>₹{security_deposit}</p>
                  <p className="text-xs mt-2" style={{ color: "#EEEEEE" }}>Refundable amount after trip completion</p>
                </div>
                <div className="border-t pt-4" style={{ borderColor: "#393E46" }}>
                  <p className="text-sm" style={{ color: "#EEEEEE" }}>Pricing Breakdown</p>
                  <p className="text-xs mt-2" style={{ color: "#00ADB5" }}>Daily rate: ₹{bikeDetails.price_per_day}/day | Hourly: ₹{bikeDetails.price_per_hour}/hour</p>
                </div>
              </div>

              {/* Action Button */}
              <button
                className="btn btn-primary w-full py-4 text-lg font-semibold"
                onClick={handleBookClick}
              >
                Proceed to Payment
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default BikeDetailsPage;
