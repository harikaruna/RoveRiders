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

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 p-6">
        <div className="flex justify-center items-center">
          <img
            src={bikeDetails.image_url}
            alt=""
            className="max-w-[500px] w-[450px] object-contain"
          />
        </div>

        <div className="glass-card p-6 lg:p-10 max-w-xl w-full mx-auto">
          <h1 className="text-4xl font-semibold text-center mb-10 ">{`${bikeDetails.brand} ${bikeDetails.model}`}</h1>
          <div className="flex justify-center">
            <table className="border-separate border-spacing-y-2 border-spacing-x-6 text-left">
              <tbody>
                <tr>
                  <td className="font-bold">From:</td>
                  <td>{formatDateTime(from_time, from_date)}</td>
                </tr>
                <tr>
                  <td className="font-bold">To:</td>
                  <td>{formatDateTime(to_time, to_date)}</td>
                </tr>
                <tr>
                  <td className="font-bold">Price:</td>
                  <td>₹ {price}</td>
                </tr>
                <tr>
                  <td className="font-bold">Security Deposit:</td>
                  <td>{`₹ ${security_deposit}`}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="glass-card p-6 lg:p-10 max-w-xl w-full mx-auto">
          <div className="flex justify-center">
            <table className="border-separate border-spacing-y-2 border-spacing-x-6 text-left">
              <thead>
                <tr>
                  <td className="font-bold">Specification</td>
                  <td className="font-bold">Details</td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Type</td>
                  <td>{bikeDetails.type}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Engine CC</td>
                  <td>
                    {
                      (bikeDetails.engine_cc = " "
                        ? "--"
                        : bikeDetails.engine_cc)
                    }
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Mileage</td>
                  <td>{bikeDetails.mileage}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Fuel Type</td>
                  <td>{bikeDetails.fuel_type}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Colour</td>
                  <td>{bikeDetails.color}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Registration Number</td>
                  <td>{bikeDetails.registration_number}</td>
                </tr>
                <tr>
                  <td className="font-semibold">Insurance expiry</td>
                  <td>
                    {bikeDetails.insurance_expiry
                      ? bikeDetails.insurance_expiry.split("T")[0]
                      : "-"}
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">Last service Date</td>
                  <td>
                    {bikeDetails.last_service_date
                      ? bikeDetails.last_service_date.split("T")[0]
                      : "-"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center mt-3">
        <p>You Have to pay the security deposit to book the bike</p>
        <button
          className="border-2 rounded-md px-4 py-2 hover:text-white hover:bg-black mb-10 mt-6"
          onClick={handleBookClick}
        >
          Book Now
        </button>
      </div>
    </>
  );
};

export default BikeDetailsPage;

//bike_id, hub_id, brand, model, type, engine_cc, fuel_type, year, color, registration_number, price_per_hour, price_per_day, mileage, insurance_expiry, last_service_date, image_url, is_active, created_at, updated_at
