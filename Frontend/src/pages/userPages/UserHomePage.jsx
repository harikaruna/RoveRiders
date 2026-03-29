import React, {  useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/Authcontext";
import {  useNavigate } from "react-router";
import axios from "axios";
import Navbar from "../components/Navbar";
import bgImage from "../../assets/image.png"
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_URL;

const UserHomePage = () => {
  const { currentUser, logout, makeVerified } = useContext(AuthContext);
  const navigate = useNavigate();

  const [cities, setCities] = useState([]);
  const [selectedCityId, setSelectedCityId] = useState("");

  const [hubs, setHubs] = useState([]);
  const [selectedHubId, setSelectedHubId] = useState("");



  const generateTimeOptions = () => {
    const times = [];
    for (let hour = 8; hour <= 22; hour++) {
      for (let min of [0, 30]) {
        const h12 = hour % 12 || 12;
        const ampm = hour < 12 ? "AM" : "PM";
        const minStr = min === 0 ? "00" : "30";
        const label = `${h12}:${minStr} ${ampm}`;
        const value = `${String(hour).padStart(2, "0")}:${minStr}:00`;
        times.push({ label, value });
      }
    }
    return times;
  };
  
  const timeOptions = generateTimeOptions();

  useEffect(() => {
    const fecthHubs = async () => {
      try {
        const res = await axios.post(
          `${API}/user/hubDropDown`,
          { city_id: selectedCityId },
          {
            withCredentials: true,
          },
        );
        setHubs(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fecthHubs();
  }, [selectedCityId]);

  useEffect(() => {
    const fetchCityData = async () => {
      try {
        const res = await axios.post(
          `${API}/user/cityDropdown/`,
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
    fetchCityData();
  }, []); 

  const selectCityChange = (e) => {
    setSelectedCityId(e.target.value);
  };

  const [searchDateTime, setSearchDateTime] = useState({
    from_date: "",
    from_time: "",
    to_date: "",
    to_time: "",
  });

  const startDateTime = new Date(
    searchDateTime.from_date + "T" + searchDateTime.from_time,
  );
  const endDateTime = new Date(
    searchDateTime.to_date + "T" + searchDateTime.to_time,
  );
  const calculateSearchDuration = (start, end) => {
    const totalHours = Math.floor((end - start) / 3600000);
    const totalMins = Math.floor((end - start) / 60000);
    const mins = totalMins % 60;
    const hours = totalHours % 24;
    const days = Math.floor(totalHours / 24);
    return { days, hours, mins };
  };

  const duration = calculateSearchDuration(startDateTime, endDateTime);

  const displayDuration = (days, hours, mins) => {
    let displayString = " ";
    if (days != 0) {
      displayString = displayString + days + "Days ";
    }
    if (hours != 0) {
      displayString = displayString + hours + "Hours ";
    }
    if (mins != 0) {
      displayString = displayString + mins + "Mins ";
    }
    return displayString;
  };

  const handleDateTimeChange = (e) => {
    const { name, value } = e.target;
    setSearchDateTime((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const generateFilteredTimeOptions = (date)=>{
    const now = new Date();
    const todayDate = now.toLocaleDateString("en-CA");
    const isToday = date === todayDate
    return timeOptions.filter((time)=>{
      if(!isToday) return true
      const optionDateTime = new Date(`${searchDateTime.from_date}T${time.value}`);
      return optionDateTime > now
    })
  }
  
  const fromFilteredTimeOptions = generateFilteredTimeOptions(searchDateTime.from_date)
  const toFilteredTimeOptions = generateFilteredTimeOptions(searchDateTime.to_date)

  
  const sendData = async () => {
  if (
    !selectedCityId ||
    !selectedHubId ||
    !searchDateTime.from_date ||
    !searchDateTime.from_time ||
    !searchDateTime.to_date ||
    !searchDateTime.to_time
  ) {
    toast.error("Please fill all booking search fields");
    return null;
  }

  const start = new Date(`${searchDateTime.from_date}T${searchDateTime.from_time}`);
  const end = new Date(`${searchDateTime.to_date}T${searchDateTime.to_time}`);
  const now = new Date();

  if (start <= now) {
    toast.error("Enter a valid start date and time");
    return null;
  }

  if (end <= start) {
    toast.error("End date/time must be after start date/time");
    return null;
  }
    const inputs = {
      start_datetime: searchDateTime.from_date + " " + searchDateTime.from_time,
      end_datetime: searchDateTime.to_date + " " + searchDateTime.to_time,
      hub_id: selectedHubId,
    };
      const durationString = 
        displayDuration(duration.days, duration.hours, duration.mins)
      return{ inputs , durationString ,searchDateTime ,duration ,timeOptions}
  };
  const handleFindBikes = async (e) => {
    e.preventDefault();
    try{
      const payload = await sendData();
      if (!payload) return;
      navigate("/user/availableBikes",{state:payload});
    }catch(err){
      console.log(err)
    }
  };

 

  return (
    <>
      <Navbar />
      <div
        className="min-h-screen bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* Overlay */}
        <div className="min-h-screen bg-black/40 backdrop-blur-sm flex items-center justify-center py-12 px-4">
          <div className="max-w-4xl w-full">
            {/* Welcome Section */}
            <div className="text-center mb-8" style={{ color: "#EEEEEE" }}>
              <h1 className="text-4xl md:text-5xl font-bold mb-2" style={{ color: "#EEEEEE", textShadow: "0 2px 14px rgba(0,0,0,0.45)" }}>
                Find Your Perfect Ride
              </h1>
              <p className="text-lg" style={{ color: "#EEEEEE", textShadow: "0 1px 10px rgba(0,0,0,0.4)" }}>
                Search and book bikes in your city in just a few clicks
              </p>
            </div>

            {/* Booking Form Card */}
            <div className="card bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-6 md:p-10 space-y-6">
                {/* Row 1: City and Hub */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Select City
                    </label>
                    <select
                      value={selectedCityId}
                      onChange={selectCityChange}
                      className="w-full"
                    >
                      <option value="">Choose a city...</option>
                      {cities.map((city) => (
                        <option key={city.city_id} value={city.city_id}>
                          {city.city_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Select Hub
                    </label>
                    <select
                      className="w-full"
                      value={selectedHubId}
                      onChange={(e) => {
                        setSelectedHubId(e.target.value);
                      }}
                    >
                      <option value="">Choose a hub...</option>
                      {hubs.map((hub) => (
                        <option key={hub.hub_id} value={hub.hub_id}>
                          {hub.hub_name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200"></div>

                {/* Row 2: From Date and Time */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-4">
                    Pick-up
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">
                        Date
                      </label>
                      <input
                        type="date"
                        name="from_date"
                        value={searchDateTime.from_date}
                        className="w-full"
                        onChange={handleDateTimeChange}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">
                        Time
                      </label>
                      <select
                        name="from_time"
                        className="w-full"
                        value={searchDateTime.from_time}
                        onChange={handleDateTimeChange}
                      >
                        <option value="">Select time</option>
                        {fromFilteredTimeOptions.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Row 3: To Date and Time */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-4">
                    Drop-off
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">
                        Date
                      </label>
                      <input
                        type="date"
                        name="to_date"
                        value={searchDateTime.to_date}
                        className="w-full"
                        onChange={handleDateTimeChange}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-2">
                        Time
                      </label>
                      <select
                        name="to_time"
                        className="w-full"
                        value={searchDateTime.to_time}
                        onChange={handleDateTimeChange}
                      >
                        <option value="">Select time</option>
                        {toFilteredTimeOptions.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Search Button */}
                <button
                  className="btn btn-primary w-full py-4 text-lg font-semibold mt-6"
                  onClick={handleFindBikes}
                >
                  Search Bikes
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>



    </>
  );
};

export default UserHomePage;

/* 
 type={bike.type}
            engine_cc={bike.engine_cc}
            fuel_type={bike.fuel_type}
            year={bike.year}
            color={bike.color}
            registration_number={bike.registration_number}
            availability_status={bike.availability_status}
            mileage={bike.mileage}
            insurance_expiry={bike.insurance_expiry}
            last_service_date={bike.last_service_date}


*/
