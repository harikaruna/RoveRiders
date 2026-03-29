import React, { useContext, useState } from "react";
import { AuthContext } from "../../../context/Authcontext";
import { useNavigate, Link } from "react-router";

const UserRegisterPage = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    user_name: "",
    user_phone: "",
    user_password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(formData);
      navigate("/user/home");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 md:px-12 md:py-6">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">RoveRiders</h1>
            <p className="text-sm text-gray-500">Premium Bike Rental Service</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 md:px-6">
        <div className="w-full max-w-md">
          <div className="card bg-white overflow-hidden">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8">
              <h2 className="text-2xl font-bold text-white text-center">Join Us Today</h2>
              <p className="text-blue-100 text-center mt-2">Create your free account</p>
            </div>

            {/* Card Body */}
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleChange}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  name="user_phone"
                  value={formData.user_phone}
                  onChange={handleChange}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Create a strong password"
                  name="user_password"
                  value={formData.user_password}
                  onChange={handleChange}
                  required
                  className="w-full"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full py-3"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            {/* Card Footer */}
            <div className="px-6 py-4 md:px-8 bg-gray-50 border-t border-gray-200">
              <p className="text-center text-gray-700 text-sm">
                Already have an account?{" "}
                <Link
                  to="/user/login"
                  className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserRegisterPage;
