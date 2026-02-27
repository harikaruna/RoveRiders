import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router";
import BikeCard from "../components/BikeCard";
import AdminBookedBikeCard from "../components/AdminBookedBikeCard";
const AdminHomePage = () => {
  const navigate = useNavigate();
  const handleLogoutClick = (e) => {
    e.preventDefault();
    try {
      const res = axios.post(
        "http://localhost:3000/admin/logout/",
        {},
        {
          withCredentials: true,
        },
      );
      localStorage.clear();
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
      <div className="flex m-3">
        <h1>AdminHomePage</h1>
        <button
          className="border-2 rounded-2xl ml-auto px-4 py-2"
          onClick={handleLogoutClick}
        >
          Logout
        </button>
      </div>
      <hr />
      <div className="flex min-h-screen justify-center items-center gap-x-5">
        <Link to="/admin/booked">
          <button className="border-2 rounded-3xl px-10 py-10 hover:text-white hover:bg-black">
            BookedBikes
          </button>
        </Link>
        <Link to="/admin/picked">
          <button className="border-2 rounded-3xl px-10 py-10 hover:text-white hover:bg-black">
            PickedBikes
          </button>
        </Link>
    <Link to="/admin/all">
            <button className="border-2 rounded-3xl px-10 py-10 hover:text-white hover:bg-black">
          All Bikes
        </button>
    </Link>
      </div>
    </>
  );
};

export default AdminHomePage;
