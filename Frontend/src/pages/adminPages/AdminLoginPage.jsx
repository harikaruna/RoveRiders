import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_URL;

const AdminLoginPage = () => {
  const navigate = useNavigate();

  const [hubs, setHubs] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedHub, setSelectedHub] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await axios.post(
          `${API}/admin/cityDropDown/`,
          {},
          {
            withCredentials: true,
          },
        );
        setCities(res.data);
      } catch (err) {
        console.log(err);
        toast.error("Failed to load cities");
      }
    };
    fetchCities();
  }, []);

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
    setSelectedHub("");
  };

  useEffect(() => {
    const fectHubs = async () => {
      if (!selectedCity) return;
      try {
        const res = await axios.post(
          `${API}/admin/hubDropDown/`,
          { city_id: selectedCity },
          {
            withCredentials: true,
          },
        );
        setHubs(res.data);
      } catch (err) {
        console.log(err);
        toast.error("Failed to load hubs");
      }
    };
    fectHubs();
  }, [selectedCity]);

  const handleHubChange = (e) => {
    setSelectedHub(e.target.value);
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
  };

  const handleLoginClick = async (e) => {
    e.preventDefault();
    if (!selectedCity || !selectedHub || !password) {
      toast.error("Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(
        `${API}/admin/login/`,
        {
          hub_id: parseInt(selectedHub),
          password: password,
        },
        {
          withCredentials: true,
        },
      );
      const hubIdData = await axios.post(
        `${API}/admin/verify/`,
        {},
        { withCredentials: true },
      );
      localStorage.setItem("hub_details", JSON.stringify(hubIdData.data) || null);
      toast.success("Admin login successful!");
      navigate("/admin/home");
    } catch (err) {
      console.log(err);
      toast.error("Invalid credentials. Please try again.");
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
            <p className="text-sm text-gray-500">Admin Portal</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 md:px-6">
        <div className="w-full max-w-md">
          <div className="card bg-white overflow-hidden rounded-2xl shadow-2xl">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-amber-600 to-amber-700 px-6 py-8">
              <h2 className="text-2xl font-bold text-white text-center">Admin Login</h2>
              <p className="text-amber-100 text-center mt-2">Access your hub dashboard</p>
            </div>

            {/* Card Body */}
            <form onSubmit={handleLoginClick} className="p-6 md:p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select City
                </label>
                <select
                  value={selectedCity}
                  onChange={handleCityChange}
                  className="w-full"
                  required
                >
                  <option value="">Choose a city...</option>
                  {cities.map((city) => (
                    <option value={city.city_id} key={city.city_id}>
                      {city.city_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Hub
                </label>
                <select
                  value={selectedHub}
                  onChange={handleHubChange}
                  className="w-full"
                  required
                  disabled={!selectedCity}
                >
                  <option value="">Choose a hub...</option>
                  {hubs.map((hub) => (
                    <option value={hub.hub_id} key={hub.hub_id}>
                      {hub.hub_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter hub password"
                  value={password}
                  onChange={handlePasswordChange}
                  required
                  className="w-full"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-secondary w-full py-3 font-semibold"
              >
                {loading ? "Logging in..." : "Login to Dashboard"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
