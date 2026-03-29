import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import AdminBikeCard from "../components/AdminBikeCard";
import AdminNavbar from "../components/AdminNavbar";
const API = import.meta.env.VITE_API_URL;

const AdminAllBikes = () => {
  const [bikes, setBikes] = useState([]);
  const fetchAllBikes = async () => {
    try {
      const res = await axios.post(
        `${API}/admin/allBikes`,
        {},
        { withCredentials: true },
      );
      setBikes(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const[bikeSearch,setBikeSearch]=useState({
    search_text: "",
    filter_type: ""
  })

  
  useEffect(() => {
    fetchAllBikes();
  }, []);
  
  const filteredBikes = useMemo(()=>{
    let result = [...bikes];
    const q =bikeSearch.search_text.trim().toLocaleLowerCase();
    result=result.filter((bike)=>{
      const brand = (bike.brand || "").toLocaleLowerCase();
      const model = (bike.model || "").toLocaleLowerCase();
      const bikeName = `${brand} ${model}`.replace("/\s+g"," ").trim();
      const search_res =  bikeName.includes(q)
      return search_res
    })
    const q1 = bikeSearch.filter_type
    result = result.filter((bike)=>{
      if(q1=="NotInMaintenance" ){return bike.is_active===1}
      if(q1=="InMaintenance"){return bike.is_active===0}
      return true
    })
    return result
  },[bikeSearch.search_text,bikeSearch.filter_type,bikes])

  const handleSearchBike=(e)=>{
    const {name,value} = e.target
    setBikeSearch((prevState)=>({
            ...prevState,
            [name]:value
    }))
  }

  return (
    <>
      <AdminNavbar />

      {/* Search & Filter Bar */}
      <div className="sticky top-16 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={bikeSearch.search_text}
                name="search_text"
                placeholder="Search bikes by brand or model"
                onChange={handleSearchBike}
                className="w-full"
              />
            </div>
            <select
              name="filter_type"
              value={bikeSearch.filter_type}
              onChange={handleSearchBike}
              className="w-full"
            >
              <option value="">All Bikes</option>
              <option value="NotInMaintenance">Not in Maintenance</option>
              <option value="InMaintenance">In Maintenance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Bike Inventory</h2>
            <p className="text-gray-600">
              Manage and monitor all bikes in your fleet
            </p>
          </div>

          {/* Bikes Grid */}
          {filteredBikes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBikes.map((bike) => (
                <AdminBikeCard
                  key={bike.bike_id}
                  brand={bike.brand}
                  model={bike.model}
                  image_url={bike.image_url}
                  registration_number={bike.registration_number}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No Bikes Found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminAllBikes;
