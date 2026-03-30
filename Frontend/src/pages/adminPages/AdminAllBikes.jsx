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

      <div className="sticky top-16 z-30 glass-topbar">
        <div className="page-wrap py-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={bikeSearch.search_text}
                name="search_text"
                placeholder="Search bikes by brand or model"
                onChange={handleSearchBike}
                className="input-modern"
              />
            </div>
            <select
              name="filter_type"
              value={bikeSearch.filter_type}
              onChange={handleSearchBike}
              className="select-modern"
            >
              <option value="">All Bikes</option>
              <option value="NotInMaintenance">Not in Maintenance</option>
              <option value="InMaintenance">In Maintenance</option>
            </select>
          </div>
        </div>
      </div>

      <div className="app-shell min-h-screen py-8">
        <div className="page-wrap">
          <div className="mb-8">
            <h2 className="modern-title text-5xl text-slate-900">Bike Inventory</h2>
          </div>

          {filteredBikes.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
              {filteredBikes.map((bike) => (
                <AdminBikeCard
                  key={bike.bike_id}
                  bike={bike}
                  brand={bike.brand}
                  model={bike.model}
                  image_url={bike.image_url}
                  registration_number={bike.registration_number}
                  is_active={bike.is_active}
                  current_status={bike.current_status}
                />
              ))}
            </div>
          ) : (
            <div className="modern-panel text-center py-12">
              <h3 className="mb-2 text-2xl font-semibold text-slate-900">
                No Bikes Found
              </h3>
              <p className="text-slate-600">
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
