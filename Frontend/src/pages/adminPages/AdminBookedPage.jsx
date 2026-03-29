import React from 'react'
import { useState , useEffect, useMemo } from 'react';
import axios from 'axios';
import AdminBookedBikeCard from '../components/AdminBookedBikeCard';
import AdminNavbar from "../components/AdminNavbar"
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
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Booked Bikes</h2>
            <p className="text-gray-600">
              Manage bikes that are booked and awaiting pickup
            </p>
          </div>

          <div className="mb-6">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by bike name or user name"
              className="w-full"
            />
          </div>

          {/* Stats Bar */}
          {bookedBikes.length > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6 shadow-sm">
              <p className="text-gray-700">
                <span className="font-semibold text-lg text-blue-600">{filteredBookedBikes.length}</span>
                <span className="text-gray-600"> bike(s) awaiting pickup</span>
              </p>
            </div>
          )}

          {/* Booked Bikes Grid */}
          {filteredBookedBikes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBookedBikes.map((bike) => (
                <AdminBookedBikeCard
                  key={bike.booking_id}
                  booking_id = {bike.booking_id}
                  bike_id={bike.bike_id}
                  image_url={bike.image_url}
                  current_status={bike.booking_status}
                  model = {bike.model}
                  brand = {bike.brand}
                  user_name={bike.user_name}
                  start_datetime = {bike.start_datetime}
                  end_datetime={bike.end_datetime}
                  onPick = {handlePick}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">No matching bookings</h3>
              <p className="text-gray-600 mb-6">Try a different bike or user name.</p>
              <a href="/admindashboard" className="inline-block btn btn-primary">
                Back to Dashboard
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default AdminBookedPage