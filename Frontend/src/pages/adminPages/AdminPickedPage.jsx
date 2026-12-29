import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import AdminPickedBikeCard from '../components/AdminPickedBikeCard'
const API = import.meta.env.VITE_API_URL
import AdminNavbar from '../components/AdminNavbar'
import { Link } from 'react-router'
const AdminPickedPage = () => {

  const[pickedBikes,setPickedBikes] =useState([])
  const [searchText, setSearchText] = useState("");
  const fetchPickedBikes = async ()=>{
    try{
        const res = await axios.post(`${API}/admin/pickedBikes/`,{},{
      withCredentials: true,
    })
    setPickedBikes(res.data)
    }catch(err){
      console.log(err)
    }
  }

  const handleDrop = async () =>{
    setPickedBikes([]);
    await fetchPickedBikes();
  }

  useEffect(()=>{
    fetchPickedBikes();
  },[])

  const filteredPickedBikes = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return pickedBikes;

    return pickedBikes.filter((bike) => {
      const bikeName = `${bike.brand || ""} ${bike.model || ""}`.toLowerCase();
      const userName = (bike.user_name || "").toLowerCase();
      return bikeName.includes(q) || userName.includes(q);
    });
  }, [pickedBikes, searchText]);


  return (
    <>
    <AdminNavbar/>
    <div className="app-shell min-h-screen py-8">
      <div className="page-wrap">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Trip Tracking</p>
          <h2 className="modern-title mt-1 text-5xl text-slate-900">Active Rentals</h2>
          <p className="text-slate-600">
            Bikes currently on trip - manage and track drop-offs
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

        {pickedBikes.length > 0 && (
          <div className="modern-panel mb-6 p-4">
            <p className="text-slate-700">
              <span className="text-lg font-semibold text-amber-700">{filteredPickedBikes.length}</span>
              <span className="text-slate-600"> bike(s) currently on trip</span>
            </p>
          </div>
        )}

        {filteredPickedBikes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredPickedBikes.map((bike) => (
              <AdminPickedBikeCard
                key={bike.booking_id}
                booking={bike}
                image_url={bike.image_url}
                brand={bike.brand}
                model={bike.model}
                registration_number={bike.registration_number}
                user_name={bike.user_name}
                booking_id={bike.booking_id}
                end_datetime={bike.end_datetime || bike.to_datetime}
                onDrop={handleDrop}
              />
            ))}
          </div>
        ) : (
            <div className="modern-panel py-16 text-center">
              <h3 className="mb-2 text-2xl font-semibold text-slate-900">No matching active rentals</h3>
              <p className="mb-6 text-slate-600">
              Try a different bike or user name.
            </p>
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

export default AdminPickedPage