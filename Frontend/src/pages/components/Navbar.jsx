import React, { useContext } from "react";
import { AuthContext } from "../../../context/Authcontext";
import { useNavigate, Link } from "react-router";

const Navbar = () => {
  const { currentUser, logout, makeVerified } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async (e) => {
    try {
      await logout();
      navigate("/user/login/");
    } catch (err) {
      console.log(err);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      await makeVerified();
      const updatedUser = { ...currentUser, is_verified: 1 };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      alert("User Verified Successfully!");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/user/home" className="flex items-center gap-2 group">
            <h1 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              RoveRiders
            </h1>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/user/home"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/user/booking"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Booking
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* User Info */}
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium text-gray-900">
                Welcome, {currentUser?.user_name || "User"}
              </p>
              <p className="text-xs text-gray-500">
                {currentUser?.is_verified ? (
                  <span className="text-green-600">Verified</span>
                ) : (
                  <span className="text-amber-600">Not Verified</span>
                )}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2">
              {!currentUser?.is_verified && (
                <button
                  onClick={handleVerify}
                  className="btn btn-primary text-sm px-3 py-2 hidden sm:inline-flex"
                >
                  Verify License
                </button>
              )}
              <button
                onClick={handleLogout}
                className="btn btn-outline text-sm px-3 py-2"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
