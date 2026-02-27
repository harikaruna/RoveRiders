import React, { use, useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/Authcontext";
import { useFetcher, useNavigate } from "react-router";
import axios from "axios";
import BikeCard from "../components/BikeCard";

const UserHomePage = () => {
  const { currentUser, logout, makeVerified } = useContext(AuthContext);
  const navigate = useNavigate();

  const [cities, setCities] = useState([]);
  const [selectedCityId, setSelectedCityId] = useState("");

  const [hubs, setHubs] = useState([]);
  const [selectedHubId, setSelectedHubId] = useState("");

  const [availableBikes, setAvailableBikes] = useState([]);

  const [durationString, setDurationString] = useState("");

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
          "http://localhost:3000/user/hubDropdown/",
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
          "http://localhost:3000/user/cityDropdown/",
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


  const fetchAvailableBikes = async()=>{
    setAvailableBikes([]);
    const inputs = {
      hub_id: selectedHubId,
    };
    try {
      const res = await axios.post(
        "http://localhost:3000/user/findBikes/",
        {
          start_datetime: searchDateTime.from_date+" "+searchDateTime.from_time,
          end_datetime: searchDateTime.to_date+" "+searchDateTime.to_time,
          hub_id: selectedHubId,
        },
        {
          withCredentials: true,
        },
      );
      const duration = calculateSearchDuration(startDateTime, endDateTime);
      setDurationString(
        displayDuration(duration.days, duration.hours, duration.mins),
      );
      setAvailableBikes(res.data);
    } catch (err) {
      console.log(err.response);
    }
  }

  const handleFindBikes = async (e) => {
    e.preventDefault();
    await fetchAvailableBikes();
  };

  const handleOnBook = async() =>{
    await fetchAvailableBikes();
  }


  return (
    <>
      <div className="flex m-4">
        <div className="text-2xl ">Hii,{currentUser?.user_name}</div>
        <div className="ml-auto">
          {!currentUser.is_verified && (
            <button
              className="border-2 border-black rounded-2xl px-4 py-2 mr-4"
              onClick={handleVerify}
            >
              Verify
            </button>
          )}
          <button
            className="border-2 border-black rounded-2xl px-4 py-2"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
      <hr />
      <div></div>
      <div className="flex gap-8 mt-5 ml-4  flex-wrap">
        <select value={selectedCityId} onChange={selectCityChange}>
          <option value="">Select City</option>
          {cities.map((city) => (
            <option key={city.city_id} value={city.city_id}>
              {city.city_name}
            </option>
          ))}
        </select>
        <select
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

        <div className=" border-2 w-fit px-4 py-2 border-black rounded-2xl gap-4 flex">
          <h2 className="font-bold flex flex-col justify-center">From</h2>
          <input
            type="date"
            name="from_date"
            value={searchDateTime.from_date}
            className="border-2 px-4 py-2 rounded-2xl"
            onChange={handleDateTimeChange}
          />
          <select
            name="from_time"
            id=""
            className="border-2 px-4 py-2 rounded-2xl"
            value={searchDateTime.from_time}
            onChange={handleDateTimeChange}
          >
            <option value="">Select Time</option>
            {timeOptions.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className=" border-2 w-fit px-4 py-2 border-black rounded-2xl gap-4 flex">
          <h2 className="font-bold flex flex-col justify-center">To</h2>
          <input
            type="date"
            name="to_date"
            value={searchDateTime.to_date}
            className="border-2 px-4 py-2 rounded-2xl"
            onChange={handleDateTimeChange}
          />
          <select
            name="to_time"
            id=""
            className="border-2 px-4 py-2 rounded-2xl"
            value={searchDateTime.to_time}
            onChange={handleDateTimeChange}
          >
            <option value="">Select Time</option>
            {timeOptions.map((t) => (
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
      <hr className="mt-4" />

      <div className="gap-4 h-min-screen flex flex-wrap justify-center p-4">
        {availableBikes.length > 0 ? (
          availableBikes.map((bike) => (
            <BikeCard
              key={bike.bike_id}
              bike_id={bike.bike_id}
              brand={bike.brand}
              model={bike.model}
              image_url={bike.image_url}
              from_date={searchDateTime.from_date}
              from_time={searchDateTime.from_time}
              to_date={searchDateTime.to_date}
              to_time={searchDateTime.to_time}
              duration={durationString}
              onBooked ={handleOnBook}
            />
          ))
        ) : (
          <p>No Bikes found</p>
        )}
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
