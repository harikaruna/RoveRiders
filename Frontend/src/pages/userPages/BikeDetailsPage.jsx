import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import { AuthContext } from "../../../context/Authcontext";

const API = import.meta.env.VITE_API_URL;

const BikeDetailsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);

  const [bikeDetails, setBikeDetails] = useState({});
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
    if (!currentUser?.is_verified) {
      return toast.error(
        "You Have To Verify Your Driving License Before Booking",
      );
    }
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

      <div className="app-shell min-h-screen py-8 md:py-10">
        <div className="page-wrap">
          <div className="mb-7 flex items-center justify-between gap-3">
            <div>
              <h1 className="modern-title text-4xl text-slate-900 sm:text-5xl">Bike Details</h1>
            </div>
            <button className="btn-modern btn-modern-ghost" onClick={() => navigate(-1)}>
              Back
            </button>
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
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Selected Bike</p>
                <h2 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">
                  {`${bikeDetails.brand || ""} ${bikeDetails.model || ""}`.trim() || "Bike"}
                </h2>
              </div>

              <div className="modern-panel p-6">
                <h3 className="text-lg font-bold text-slate-900">Booking Period</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Pick-up</p>
                    <p className="mt-1 font-semibold text-slate-900">{formatDateTime(from_time, from_date)}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Drop-off</p>
                    <p className="mt-1 font-semibold text-slate-900">{formatDateTime(to_time, to_date)}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Fuel Type</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.fuel_type || "N/A"}</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Engine</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.engine_cc || "N/A"} cc</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Year</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.year || "N/A"}</p>
                </div>
                <div className="modern-panel p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Color</p>
                  <p className="mt-1 font-semibold text-slate-900">{bikeDetails.color || "N/A"}</p>
                </div>
              </div>

              <div className="modern-panel bg-slate-900 p-6 text-slate-50">
                <p className="text-sm text-slate-300">Total Rent Amount</p>
                <p className="mt-1 text-4xl font-bold">₹{price}</p>
                <div className="mt-4 border-t border-slate-700 pt-4">
                  <p className="text-sm text-slate-300">Security Deposit (25%)</p>
                  <p className="mt-1 text-2xl font-bold">₹{security_deposit}</p>
                  <p className="mt-2 text-xs text-slate-300">Refundable amount after trip completion</p>
                </div>
                <div className="mt-4 border-t border-slate-700 pt-4 text-xs text-cyan-200">
                  Daily rate: ₹{bikeDetails.price_per_day}/day | Hourly: ₹{bikeDetails.price_per_hour}/hour
                </div>
              </div>

              <button
                className="btn-modern btn-modern-primary w-full py-4 text-base"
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
