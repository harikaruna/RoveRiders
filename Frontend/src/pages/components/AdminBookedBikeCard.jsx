import React from "react";
import axios from "axios";

const AdminBookedBikeCard = ({bike_id,image_url,current_status,brand,model,user_name,booking_id,start_datetime,end_datetime , onPick}) => {
  const handleMakePicked = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/admin/makeBikePicked/",
        { booking_id: booking_id },
        { withCredentials: true },
      );
        if (typeof onPick === "function") {
        await onPick(); 
      }
      alert("Pick Up confirmed!")
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="gap-5 h-min-screen m-4">
      <div className="flex justify-center flex-wrap items-center flex-col border-2 w-fit p-4">
        <img src={image_url} alt="" className="h-50" />
        <p>
          <b>Current status: </b>
          {current_status}
        </p>
        <h1 className="flex justify-center mt-5">Brand: {brand}</h1>
        <h1 className="flex justify-center">Model :{model}</h1>
        <h1>
          <b>Booked by: </b> {user_name}
        </h1>
        <h1><b>Start:</b>{start_datetime}</h1>
        <h1><b>End:</b>{end_datetime}</h1>
        <p>{bike_id}</p>
        <button
          className="border-2 rounded-2xl px-4 py-2 hover:text-white hover:bg-black"
          onClick={handleMakePicked}
        >
          Picked
        </button>
      </div>
    </div>
  );
};

export default AdminBookedBikeCard;
