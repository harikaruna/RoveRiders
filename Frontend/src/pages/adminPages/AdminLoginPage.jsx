import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const AdminLoginPage = () => {
  const navigate = useNavigate();

  const [hubs, setHubs] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedHub, setSelectedHub] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await axios.post(
          "http://localhost:3000/admin/cityDropDown/",
          {},
          {
            withCredentials: true,
          },
        );
        setCities(res.data);
      } catch (err) {
        console.log(err);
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
      try {
        const res = await axios.post(
          "http://localhost:3000/admin/hubDropDown/",
          { city_id: selectedCity },
          {
            withCredentials: true,
          },
        );
        setHubs(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fectHubs();
  }, [selectedCity]);

  const handleHubChange = (e) => {
    console.log(selectedHub);
    setSelectedHub(e.target.value);
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
  };

  const handleLoginClick = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/admin/login/",
        {
          hub_id: parseInt(selectedHub),
          password: password,
        },
        {
          withCredentials: true,
        },
      );
      const hubIdData = await axios.post(
        "http://localhost:3000/admin/verify/",
        {},
        { withCredentials: true },
      );
      localStorage.setItem("hub_details",JSON.stringify(hubIdData.data)||null)
      navigate("/admin/home");
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  return (
    <div className="gap-4 min-h-screen flex-col  flex justify-center items-center ">
      <div className="border-2 p-10 gap-y-8 flex flex-col items-center">
        <select
          name=""
          id=""
          className="border-2 rounded-3xl px-6 py-2"
          value={selectedCity}
          onChange={handleCityChange}
        >
          <option value="">Select City</option>
          {cities.map((city) => (
            <option value={city.city_id} key={city.city_id}>
              {city.city_name}
            </option>
          ))}
        </select>
        {/* TestHubPassword */}
        <select
          name=""
          id=""
          className="border-2 rounded-3xl px-6 py-2"
          value={selectedHub}
          onChange={handleHubChange}
        >
          <option value="">Select Hub</option>
          {hubs.map((hub) => (
            <option value={hub.hub_id} key={hub.hub_id}>
              {hub.hub_name}
            </option>
          ))}
        </select>
        <input
          type="text"
          className="border-2 rounded-4xl p-3 "
          placeholder="Password"
          value={password}
          onChange={handlePasswordChange}
        />
        <button
          className="border-2 rounded-2xl px-4 py-2 hover:text-white hover:bg-black"
          onClick={handleLoginClick}
        >
          Login Admin
        </button>
      </div>
    </div>
  );
};

export default AdminLoginPage;
