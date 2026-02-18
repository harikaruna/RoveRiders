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
    from_datetime: "",
    to_datetime: "",
  });

  const handleDateTimeChange = (e) => {
    const { name, value } = e.target;
    const formattedDateTime = value.replace("T", " ") + ":00";
    setSearchDateTime((prevState) => ({
      ...prevState,
      [name]: formattedDateTime,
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

  const handleFindBikes = async (e) => {
    e.preventDefault();
    const inputs = {
      hub_id: selectedHubId,
      start_datetime: searchDateTime.from_datetime,
      end_datetime: searchDateTime.to_datetime,
    };
    try {
      const res = await axios.post(
        "http://localhost:3000/user/findBikes/",
        {
          start_datetime: "2026-02-1 09:00:00",
          end_datetime: "2026-02-25 09:01:00",
          hub_id: 1,
        },
        {
          withCredentials: true,
        },
      );
      setAvailableBikes(res.data);
    } catch (err) {
      console.log(err);
    }
  };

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
      <div className="flex gap-8 mt-5 ml-4 flex flex-wrap">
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
        <div className=" border-2 w-fit px-4 py-2 border-black rounded-2xl">
          <h2>From</h2>
          <input
            type="datetime-local"
            name="from_datetime"
            value={searchDateTime.from_datetime}
            className="border-2px border-black rounded-2xl"
            onChange={handleDateTimeChange}
          />
        </div>
        <div className="  border-2 w-fit px-4 py-2 border-black rounded-2xl">
          <h2>To</h2>
          <input
            type="datetime-local"
            name="to_datetime"
            value={searchDateTime.to_datetime}
            className="border-2px border-black rounded-2xl"
            onChange={handleDateTimeChange}
          />
        </div>
        <button
          className="border-2 border-black rounded-2xl px-4 py-2 hover:bg-black hover:text-white"
          onClick={handleFindBikes}
        >
          Find Bikes
        </button>
      </div>
      <hr className="mt-4" />

<div className='gap-4 h-min-screen flex flex-wrap justify-center p-4'>
        {availableBikes.length > 0 ? (
        availableBikes.map((bike) => (
          <BikeCard
            key={bike.bike_id}
            brand={bike.brand}
            model={bike.model}
           fromToDateTime={searchDateTime}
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
