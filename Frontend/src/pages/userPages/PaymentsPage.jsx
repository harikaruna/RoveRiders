import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { BookBike } from "../../Services/BookBike.js";
import Counter from "../components/Counter.jsx";
const API = import.meta.env.VITE_API_URL;

const PaymentsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingId,setBookingId] = useState()
  const {
    security_deposit,
    is_completed,
    payment_type,
    bike_id,
    from_date,
    from_time,
    to_date,
    to_time,
    total_amount,
  } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const handlePaymentMethodChange = (e) => {
    const value = e.target.value;
    setPaymentMethod(value);
  };

  const handlePayClick = async () => {
    try {
      await BookBike(
        bike_id,
        from_date,
        from_time,
        to_date,
        to_time,
        total_amount,
        paymentMethod,
        payment_type,
        is_completed,
        security_deposit
      );
      navigate("/user/home");
    } catch (err) {
      console.log(err.response); 

    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen gap-6">
      <h1 className="text-8xl font-bold text-center">₹<Counter
from={0}
  to={security_deposit}
  separator=","
  direction="up"
  duration={0.1}
  className="count-up-text"
  startCounting
/></h1>
      <div className="flex gap-3">
        <p className="text-lg text-center">Select your Payment mode:</p>
        <select
          name=""
          id=""
          value={paymentMethod}
          onChange={handlePaymentMethodChange}
        >
          <option value="upi">UPI</option>
          <option value="crc">Credit Card</option>
          <option value="dbc">Debit Card</option>
        </select>
      </div>
      <button
        className="border-2 py-2 px-4 rounded-xl hover:text-white hover:bg-black"
        onClick={handlePayClick}
      >
        Pay
      </button>
    </div>
  );
};

export default PaymentsPage;
