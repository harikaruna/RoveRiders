import React, { useEffect, useState } from "react";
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

  useEffect(() => {
    fetchAllBikes();
  }, []);

  return (
    <>
    <AdminNavbar/>
      <div className="gap-4 h-min-screen flex flex-wrap justify-center p-4">
        {bikes.length > 0 ? (
          bikes.map((bike) => (
            <AdminBikeCard
              key={bike.bike_id}
              brand={bike.brand}
              model={bike.model}
              image_url={bike.image_url}
              registration_number={bike.registration_number}
            />
          ))
        ) : (
          <p>No Bikes Found!</p>
        )}
      </div>
    </>
  );
};

export default AdminAllBikes;
