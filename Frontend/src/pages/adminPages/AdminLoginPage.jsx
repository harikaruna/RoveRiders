import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import eyeIcon from "../../assets/eye.svg";
import eyeCrossedIcon from "../../assets/eye-crossed.svg";

const API = import.meta.env.VITE_API_URL;

const AdminLoginPage = () => {
  const navigate = useNavigate();

  const [hubs, setHubs] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedHub, setSelectedHub] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
    <div className="app-shell flex min-h-screen flex-col">
      <header className="glass-topbar px-6 py-4 md:px-8">
        <div className="page-wrap flex items-center gap-3">
          <div>
            <h1 className="modern-title text-4xl text-slate-900">RoveRiders</h1>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Admin Portal</p>
          </div>
        </div>
      </header>

      <main className="app-section flex flex-1 items-center justify-center px-4 py-8 md:px-6">
        <div className="w-full max-w-md">
          <div className="modern-panel overflow-hidden rounded-2xl">
            <div className="auth-hero px-6 py-8">
              <h2 className="text-2xl font-bold text-white text-center">Admin Login</h2>
              <p className="auth-hero-subtitle text-center mt-2">Access your hub dashboard</p>
            </div>

            <form onSubmit={handleLoginClick} className="p-6 md:p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Select City
                </label>
                <select
                  value={selectedCity}
                  onChange={handleCityChange}
                  className="select-modern"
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
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Select Hub
                </label>
                <select
                  value={selectedHub}
                  onChange={handleHubChange}
                  className="select-modern"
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
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter hub password"
                    value={password}
                    onChange={handlePasswordChange}
                    required
                    className="input-modern pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-700 transition-colors"
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    <img
                      src={showPassword ? eyeIcon : eyeCrossedIcon}
                      alt={showPassword ? "Hide password" : "Show password"}
                      className="w-5 h-5"
                    />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-modern btn-modern-primary w-full py-3 font-semibold"
              >
                {loading ? "Logging in..." : "Login to Dashboard"}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLoginPage;
