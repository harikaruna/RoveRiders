import React from 'react'
import { Link, useNavigate } from 'react-router'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL

const AdminNavbar = () => {
  const navigate = useNavigate();
  const hubDetails = JSON.parse(localStorage.getItem("hub_details") || "{}");

  const handleLogoutClick = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${API}/admin/logout/`,
        {},
        {
          withCredentials: true,
        },
      );
      localStorage.clear();
      navigate("/admin/login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Hub Info */}
          <Link to="/admin/home" className="flex items-center gap-3 group">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                RoveRiders
              </h1>
              <p className="text-xs text-gray-500">Admin Dashboard</p>
            </div>
          </Link>

          {/* Center Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/admin/home"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/admin/all"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              All Bikes
            </Link>
            <Link
              to="/admin/booked"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Booked
            </Link>
            <Link
              to="/admin/picked"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Picked
            </Link>
            <Link
              to="/admin/addBikes"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Add Bikes
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium text-gray-900">
                {hubDetails?.hub_name || "Hub Admin"}
              </p>
              <p className="text-xs text-gray-500">
                {hubDetails?.city_name || ""}
              </p>
            </div>
            <button
              onClick={handleLogoutClick}
              className="btn btn-outline text-sm px-4 py-2"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex gap-4 py-2 px-2 bg-gray-50 border-t border-gray-200">
          <Link
            to="/admin/home"
            className="text-xs text-gray-700 hover:text-blue-600 font-medium"
          >
            Dashboard
          </Link>
          <Link
            to="/admin/all"
            className="text-xs text-gray-700 hover:text-blue-600 font-medium"
          >
            All Bikes
          </Link>
          <Link
            to="/admin/booked"
            className="text-xs text-gray-700 hover:text-blue-600 font-medium"
          >
            Booked
          </Link>
          <Link
            to="/admin/picked"
            className="text-xs text-gray-700 hover:text-blue-600 font-medium"
          >
            Picked
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default AdminNavbar