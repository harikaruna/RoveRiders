import React, { useEffect, useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router";
import BikeCard from "../components/BikeCard";
import Navbar from "../components/Navbar";
import axios from "axios";
const API = import.meta.env.VITE_API_URL;
const AvailableBikes = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    durationString = "",
    inputs = null,
    duration = {},
    searchDateTime = {},
    timeOptions = [],
  } = location.state || {};

  const [availableBikes, setAvailableBikes] = useState([]);
  const [searchBikes, setSearchBikes] = useState({
    search_text: "",
    sort_type: "",
  });

  const fetchAvailableBikes = async () => {
    try {
      const res = await axios.post(`${API}/user/findBikes/`, inputs, {
        withCredentials: true,
      });
      setAvailableBikes(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  React.useEffect(() => {
    if (!location.state) {
      navigate("/user/home");
    }
    fetchAvailableBikes();
  }, [location.state, navigate, fetchAvailableBikes]);

  const handleOnBook = async () => {
    await fetchAvailableBikes();
  };

  const handleSearchBike = (e) => {
    const { name, value } = e.target;
    setSearchBikes((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const filteredBikes = useMemo(() => {
    let result = [...availableBikes];

    const q = searchBikes.search_text.trim().toLowerCase();
    if (q){
      result = result.filter(
        (bike) => {
          const brand = (bike.brand || "").toLowerCase();
          const model = (bike.model || "").toLowerCase();
          const bikeName = `${brand} ${model}`.replace("/\s+g", " ").trim();
          return bikeName.includes(q);
        },
      );
}
    if(searchBikes.sort_type=="lowToHigh"){result.sort((a,b)=>a.price_per_day-b.price_per_day)}
    if(searchBikes.sort_type=="highToLow"){result.sort((a,b)=>b.price_per_day-a.price_per_day)}
    return result

}, [availableBikes, searchBikes.search_text,searchBikes.sort_type ]);


  return (
    <>
      <Navbar />

      <div className="sticky top-13.5 z-40 flex bg-white">
        {/* <div><b>From:</b>{searchDateTime.from_date} {searchDateTime.from_time}</div>
    <div><b>To: </b>{searchDateTime.to_date} {searchDateTime.to_time}</div> */}
        <input
          type="text"
          value={searchBikes.search_text}
          name="search_text"
          placeholder="Search Bikes"
          onChange={handleSearchBike}
          className="border-2 ml-2 mt-3"
        />
        <select name="sort_type" id="" value={searchBikes.sort_type} onChange={handleSearchBike} className="ml-auto">
          <option value="">None</option>
          <option value="lowToHigh">Low to High</option>
          <option value="highToLow">High To Low</option>
        </select>
      </div>

      <div className="gap-4 h-min-screen flex flex-wrap justify-center p-4">
        {filteredBikes.length > 0 ? (
          filteredBikes.map((bike) => (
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
              durationString={durationString}
              duration={duration}
              price_per_hour={bike.price_per_hour}
              price_per_day={bike.price_per_day}
              onBooked={handleOnBook}
            />
          ))
        ) : (
          <p>No Bikes found</p>
        )}
      </div>
    </>
  );
};

export default AvailableBikes;
