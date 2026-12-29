import React, { useCallback, useEffect, useState, useMemo } from "react";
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

  const fetchAvailableBikes = useCallback(async () => {
    if (!inputs) return;
    try {
      const res = await axios.post(`${API}/user/findBikes/`, inputs, {
        withCredentials: true,
      });
      setAvailableBikes(res.data);
    } catch (err) {
      console.log(err);
    }
  }, [inputs]);

  useEffect(() => {
    if (!location.state) {
      navigate("/user/booking");
      return;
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
    if (q) {
      result = result.filter((bike) => {
        const brand = (bike.brand || "").toLowerCase();
        const model = (bike.model || "").toLowerCase();
        const bikeName = `${brand} ${model}`.replace(/\s+/g, " ").trim();
        return bikeName.includes(q);
      });
    }
    if (searchBikes.sort_type == "lowToHigh") {
      result.sort((a, b) => a.price_per_day - b.price_per_day);
    }
    if (searchBikes.sort_type == "highToLow") {
      result.sort((a, b) => b.price_per_day - a.price_per_day);
    }
    return result;
  }, [availableBikes, searchBikes.search_text, searchBikes.sort_type]);

  return (
    <>
      <Navbar />

      {/* Search & Filter Bar */}
      <div className="sticky top-16 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={searchBikes.search_text}
                name="search_text"
                placeholder="Search bikes by brand or model"
                onChange={handleSearchBike}
                className="w-full"
              />
            </div>
            <select
              name="sort_type"
              value={searchBikes.sort_type}
              onChange={handleSearchBike}
              className="w-full"
            >
              <option value="">Sort by price</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Search Results Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Available Bikes
            </h2>
            <p className="text-gray-600">
              Found {filteredBikes.length} bikes for your trip
            </p>
          </div>

          {/* Bikes Grid */}
          {filteredBikes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBikes.map((bike) => (
                <BikeCard
                  key={bike.bike_id}
                  bike_id={bike.bike_id}
                  brand={bike.brand}
                  model={bike.model}
                  bike_type={bike.type || bike.bike_type}
                  image_url={bike.image_url}
                  from_date={searchDateTime.from_date}
                  from_time={searchDateTime.from_time}
                  to_date={searchDateTime.to_date}
                  to_time={searchDateTime.to_time}
                  durationString={durationString}
                  duration={duration}
                  price_per_hour={bike.price_per_hour}
                  price_per_day={bike.price_per_day}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No Bikes Found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search filters or dates
              </p>
              <button
                onClick={() => navigate("/user/booking")}
                className="btn btn-primary"
              >
                Back to Search
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AvailableBikes;