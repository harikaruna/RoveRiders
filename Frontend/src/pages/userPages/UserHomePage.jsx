import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_URL;

const UserHomePage = () => {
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

  const generateFilteredTimeOptions = (date) => {
    const now = new Date();
    const todayDate = now.toLocaleDateString("en-CA");
    const isToday = date === todayDate;
    return timeOptions.filter((time) => {
      if (!isToday) return true;
      const optionDateTime = new Date(`${searchDateTime.from_date}T${time.value}`);
      return optionDateTime > now;
    });
  };

  const fromFilteredTimeOptions = generateFilteredTimeOptions(searchDateTime.from_date);
  const toFilteredTimeOptions = generateFilteredTimeOptions(searchDateTime.to_date);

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
    const durationString = displayDuration(duration.days, duration.hours, duration.mins);
    return { inputs, durationString, searchDateTime, duration, timeOptions };
  };
  const handleFindBikes = async (e) => {
    e.preventDefault();
    try {
      const payload = await sendData();
      if (!payload) return;
      navigate("/user/availableBikes", { state: payload });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />
      <div className="app-shell">
        <div className="page-wrap app-section">
          <section className="mb-6 rounded-2xl bg-linear-to-r from-slate-900 via-cyan-900 to-slate-900 px-6 py-10 text-white shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Book your next adventure</p>
            <h1 className="modern-title mt-2 text-5xl leading-none">Find Your Perfect Ride</h1>
            <p className="mt-3 max-w-2xl text-cyan-100/90">
              Search your nearest hub, pick date and time, and unlock premium bikes in a few taps.
            </p>
          </section>

          <section className="modern-panel p-6 md:p-8">
            <div className="ui-grid">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Select City</label>
                <select
                  value={selectedCityId}
                  onChange={selectCityChange}
                  className="select-modern"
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
                <label className="mb-2 block text-sm font-semibold text-slate-700">Select Hub</label>
                <select
                  className="select-modern"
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

            <div className="my-6 border-t border-slate-200" />

            <div className="grid gap-6 md:grid-cols-2">
              <div className="stat-chip">
                <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-slate-700">Pick-up</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-600">Date</label>
                    <input
                      type="date"
                      name="from_date"
                      value={searchDateTime.from_date}
                      className="input-modern"
                      onChange={handleDateTimeChange}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-600">Time</label>
                    <select
                      name="from_time"
                      className="select-modern"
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

              <div className="stat-chip">
                <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-slate-700">Drop-off</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-600">Date</label>
                    <input
                      type="date"
                      name="to_date"
                      value={searchDateTime.to_date}
                      className="input-modern"
                      onChange={handleDateTimeChange}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-600">Time</label>
                    <select
                      name="to_time"
                      className="select-modern"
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
            </div>

            <button
              className="btn-modern btn-modern-primary mt-7 w-full py-4 text-base"
              onClick={handleFindBikes}
            >
              Search Bikes
            </button>
          </section>
        </div>
      </div>
    </>
  );
};

export default UserHomePage;
