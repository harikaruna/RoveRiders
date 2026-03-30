import React from 'react'
import { useState , useEffect, useMemo } from 'react';
import axios from 'axios';
import AdminBookedBikeCard from '../components/AdminBookedBikeCard';
import AdminNavbar from "../components/AdminNavbar"
import { Link } from 'react-router';
const API = import.meta.env.VITE_API_URL

const AdminBookedPage = () => {


    const [bookedBikes, setBookedBikes] = useState([]);
    const [searchText, setSearchText] = useState("");
  const findBookedBikes = async () => {
    setBookedBikes([])
    try {
      const res = await axios.post(
         `${API}/admin/bookedBikes/`,
        {},
        { withCredentials: true },
      );
      setBookedBikes(res.data);
    } catch (err) {
      console.log(err);
    }
  };



  const handlePick = async ()=>{
    await findBookedBikes();
  }

  useEffect(()=>{
    findBookedBikes();
  },[])

  const filteredBookedBikes = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return bookedBikes;

    return bookedBikes.filter((bike) => {
      const bikeName = `${bike.brand || ""} ${bike.model || ""}`.toLowerCase();
      const userName = (bike.user_name || "").toLowerCase();
      return bikeName.includes(q) || userName.includes(q);
    });
  }, [bookedBikes, searchText]);



  return (
    <>
      <AdminNavbar/>
      <div className="app-shell min-h-screen py-8">
        <div className="page-wrap">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Booking Queue</p>
            <h2 className="modern-title mt-1 text-5xl text-slate-900">Booked Bikes</h2>
            <p className="text-slate-600">
              Manage bikes that are booked and awaiting pickup
            </p>
          </div>

          <div className="mb-6">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by bike name or user name"
              className="input-modern"
            />
          </div>

          {bookedBikes.length > 0 && (
            <div className="modern-panel mb-6 p-4">
              <p className="text-slate-700">
                <span className="text-lg font-semibold text-sky-700">{filteredBookedBikes.length}</span>
                <span className="text-slate-600"> bike(s) awaiting pickup</span>
              </p>
            </div>
          )}

          {filteredBookedBikes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBookedBikes.map((bike) => (
                <AdminBookedBikeCard
                  key={bike.booking_id}
                  booking={bike}
                  booking_id = {bike.booking_id}
                  bike_id={bike.bike_id}
                  image_url={bike.image_url}
                  model = {bike.model}
                  brand = {bike.brand}
                  registration_number={bike.registration_number}
                  user_name={bike.user_name}
                  start_datetime = {bike.start_datetime}
                  onPick = {handlePick}
                />
              ))}
            </div>
          ) : (
            <div className="modern-panel py-16 text-center">
              <h3 className="mb-2 text-2xl font-semibold text-slate-900">No matching bookings</h3>
              <p className="mb-6 text-slate-600">Try a different bike or user name.</p>
              <Link to="/admin/home" className="btn-modern btn-modern-primary inline-flex">
                Back to Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default AdminBookedPage