import React from 'react'
import { useState , useEffect } from 'react';
import axios from 'axios';
import AdminBookedBikeCard from '../components/AdminBookedBikeCard';

const AdminBookedPage = () => {


    const [bookedBikes, setBookedBikes] = useState([]);
  const findBookedBikes = async () => {
    setBookedBikes([])
    try {
      const res = await axios.post(
        "http://localhost:3000/admin/bookedBikes/",
        {},
        { withCredentials: true },
      );
      setBookedBikes(res.data);
    } catch (err) {
      console.log(err.response);
    }
  };



  const handlePick = async ()=>{
    await findBookedBikes();
  }

  useEffect(()=>{
    findBookedBikes();
  },[])



  return (
    <>

      <div className="flex flex-wrap justify-center gap-4 m-3">
      {bookedBikes.length>0 ?  (bookedBikes.map((bike) => (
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
      ))):<p>No Bikes found</p>}
      </div>
    </>
  )
}

export default AdminBookedPage