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

  const generateFilteredTimeOptions = ()=>{
    const now = new Date();
    const todayDate = now.toLocaleDateString("en-CA");
    const isToday = searchDateTime.from_date === todayDate
    return timeOptions.filter((time)=>{
      if(!isToday) return true
      const optionDateTime = new Date(`${searchDateTime.from_date}T${time.value}`);
      return optionDateTime > now
    })
  }
  
  const filteredTimeOptions = generateFilteredTimeOptions()
  
  const sendData = async () => {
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
      navigate("/user/availableBikes",{state:payload});
    }catch(err){
      console.log(err)
    }
  };

 

  return (
    <>
      <Navbar/>
      <div className="flex justify-center sm:h-screen  sm:items-center bg-[image:var(--bg-image)] bg-cover pt-20 " style={{'--bg-image':`url(${bgImage})`}}>
        <div className="flex flex-col gap-4 rounded-lg shadow-2xl bg-white p-6 m-4 w-full max-w-4xl sm:py-20 py-10 mb-20 justify-center item ">
          <div className="flex gap-5 w-full ">
            <select
              value={selectedCityId}
              onChange={selectCityChange}
              className="border-2 min-w-0 flex-1"
            >
              <option value="">Select City</option>
              {cities.map((city) => (
                <option key={city.city_id} value={city.city_id}>
                  {city.city_name}
                </option>
              ))}
            </select>

            <select
              className="border-2 min-w-0 flex-1"
              value={selectedHubId}
              onChange={(e) => {
                setSelectedHubId(e.target.value);
              }}
            >
              <option value="">Select HUB</option>
              {hubs.map((hub) => (
                <option key={hub.hub_id} value={hub.hub_id}>
                  {hub.hub_name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 w-full">
            <input
              type="date"
              name="from_date"
              value={searchDateTime.from_date}
              className="border-2 flex-1 min-w-0 p-2"
              onChange={handleDateTimeChange}
              placeholder="From Date "
            />

            <select
              name="from_time"
              id=""
              className="border-2 flex-1 min-w-0 p-2"
              value={searchDateTime.from_time}
              onChange={handleDateTimeChange}
            >
              <option value="">Select Time</option>
              {filteredTimeOptions.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 w-full">
            <input
              type="date"
              name="to_date"
              value={searchDateTime.to_date}
              className="border-2 flex-1 min-w-0 p-2"
              onChange={handleDateTimeChange}
            />

            <select
              name="to_time"
              id=""
              className="border-2 flex-1 min-w-0 p-2"
              value={searchDateTime.to_time}
              onChange={handleDateTimeChange}
            >
              <option value="">Select Time</option>
              {filteredTimeOptions  .map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <button
          className="border-2 border-black rounded-2xl px-4 py-2 hover:bg-black hover:text-white"
          onClick={handleFindBikes}
        >
          Find Bikes
        </button>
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
