import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import AdminPickedBikeCard from '../components/AdminPickedBikeCard'
const API = import.meta.env.VITE_API_URL
import AdminNavbar from '../components/AdminNavbar'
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
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Active Rentals</h2>
          <p className="text-gray-600">
            Bikes currently on trip - manage and track drop-offs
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
        {pickedBikes.length > 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6 shadow-sm">
            <p className="text-gray-700">
              <span className="font-semibold text-lg text-amber-600">{filteredPickedBikes.length}</span>
              <span className="text-gray-600"> bike(s) currently on trip</span>
            </p>
          </div>
        )}

        {/* Picked Bikes Grid */}
        {filteredPickedBikes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredPickedBikes.map((bike) => (
              <AdminPickedBikeCard
                key={bike.bike_id}
                image_url={bike.image_url}
                current_status={bike.current_status}
                brand={bike.brand}
                model={bike.model}
                user_name={bike.user_name}
                booking_id={bike.booking_id}
                onDrop={handleDrop}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No matching active rentals</h3>
            <p className="text-gray-600 mb-6">
              Try a different bike or user name.
            </p>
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

export default AdminPickedPage