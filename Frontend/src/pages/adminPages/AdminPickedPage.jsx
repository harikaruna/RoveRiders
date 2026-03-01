import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AdminPickedBikeCard from '../components/AdminPikedBikeCard'

const AdminPickedPage = () => {

  const[pickedBikes,setPickedBikes] =useState([])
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
  },[pickedBikes])


  return (
    <>
      <div className='flex justify-center flex-wrap items-center'>
            {pickedBikes.length>0 ? pickedBikes.map((bike)=>(
      <AdminPickedBikeCard
      key={bike.bike_id}
      image_url={bike.image_url}
      current_status={bike.current_status}
      brand={bike.brand}
      model={bike.model}
      user_name={bike.user_name}
      booking_id={bike.booking_id}
      onDrop ={handleDrop}

      />
    )) : <p>No Bikes Found</p> }
      </div>
    </>
  )
}

export default AdminPickedPage