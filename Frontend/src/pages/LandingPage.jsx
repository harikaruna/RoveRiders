import React from "react";
import { useNavigate } from "react-router";

const LandingPage = () => {
  const navigate = useNavigate();
  const handleUserClick = (e) => {
    e.preventDefault();
    localStorage.clear();
     navigate("/user/home");
  };
  const handleAdminClick = (e) => {
    e.preventDefault();
    localStorage.clear();
    navigate("/admin/login/");
  };
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="flex gap-4">
        <button
          onClick={handleUserClick}
          className="border-2 border-black rounded-2xl px-8 py-4 hover:bg-amber-500"
        >
          USER
        </button>
        <button
          className="border-2 border-black rounded-2xl px-8 py-4 hover:bg-amber-500"
          onClick={handleAdminClick}
        >
          ADMIN
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
