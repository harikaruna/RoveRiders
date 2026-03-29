import React from "react";
import { useNavigate } from "react-router";

const LandingPage = () => {
  const navigate = useNavigate();
  const handleUserClick = (e) => {
    navigate("/user/home");
    localStorage.clear();
    navigate("/user/home");
  };
  const handleAdminClick = (e) => {
    e.preventDefault();
    localStorage.clear();
    navigate("/admin/login/");
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          RoveRiders
        </h1>
        <p className="text-blue-100 text-sm md:text-base">Premium Bike Rental Service</p>
      </nav>

      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-6 md:px-12">
        <div className="max-w-4xl w-full">
          {/* Main Content */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Your Journey Starts Here
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              Choose your role and explore our world-class bike rental service
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* User Card */}
            <div
              onClick={handleUserClick}
              className="card cursor-pointer group overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl bg-white"
            >
              <div className="p-8 md:p-10 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  User
                </h3>
                <p className="text-gray-600 mb-6 text-base">
                  Discover and book premium bikes easily. Lock in your adventure today.
                </p>
                <ul className="text-left space-y-2 mb-8 text-gray-700 text-sm">
                  <li className="flex items-center gap-2">
                    Browse Available Bikes
                  </li>
                  <li className="flex items-center gap-2">
                    Secure Booking System
                  </li>
                  <li className="flex items-center gap-2">
                    Easy Payment
                  </li>
                  <li className="flex items-center gap-2">
                    Track Your Rides
                  </li>
                </ul>
                <button className="btn btn-primary w-full">
                  Get Started as User
                </button>
              </div>
            </div>

            {/* Admin Card */}
            <div
              onClick={handleAdminClick}
              className="card cursor-pointer group overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl bg-white"
            >
              <div className="p-8 md:p-10 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  Admin
                </h3>
                <p className="text-gray-600 mb-6 text-base">
                  Manage and monitor your bike fleet with ease and efficiency.
                </p>
                <ul className="text-left space-y-2 mb-8 text-gray-700 text-sm">
                  <li className="flex items-center gap-2">
                    Manage Bike Fleet
                  </li>
                  <li className="flex items-center gap-2">
                    Track Bookings
                  </li>
                  <li className="flex items-center gap-2">
                    Monitor Inventory
                  </li>
                  <li className="flex items-center gap-2">
                    View Analytics
                  </li>
                </ul>
                <button className="btn btn-secondary w-full">
                  Admin Login
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6 border-t border-blue-800">
        <p className="text-blue-100 text-sm">
          © 2026 RoveRiders. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LandingPage;
