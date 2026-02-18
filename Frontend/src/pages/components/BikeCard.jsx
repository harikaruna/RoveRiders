import React from 'react'
import bikeImage from '../../assets/Yamaha_XSR_155_greenish_grey_metallic.png'


const BikeCard = ({brand, model, image_url ,fromToDateTime}) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const isVerified = user?.is_verified


  const handleBookClick = (e)=>{
    e.preventDefault();
    if(isVerified) alert("Booking Success")
    else alert("Verify Please!");
  }
  return (
    <div className='gap-4 h-min-screen  '>
     <div className='mt-4 ml-3 w-fit flex  flex-col items-center justify-center border-2 p-5'>
       <img src={image_url || bikeImage} alt={brand+" "+model+"'s Image"} className='h-[200px]'/>
      <h1 className='flex justify-center mt-5'>Brand: {brand}</h1>
      <h1 className='flex justify-center'>Model :{model}</h1>
      <p>From: {fromToDateTime.from_datetime}</p>
      <p>To: {fromToDateTime.to_datetime}</p>
      <button className='border-2 border-black rounded-2xl px-4 py-2 mt-2 hover:bg-black hover:text-white' onClick={handleBookClick}>Book Now</button>
     </div>
    </div>
  )
}
export default BikeCard

/*      

, type, engine_cc, fuel_type, year, color, registration_number, availability_status, mileage, insurance_expiry, last_service_date,

<h1>Type: {type}</h1>
      <h1>Engine CC: {engine_cc}</h1>
      <h1>Fuel Type: {fuel_type}</h1>
      <h1>Year of Manufacture: {year}</h1>
      <h1>Colour: {color}</h1>
      <h1>Registeration Number: {registration_number}</h1>
      <h1>Availability Status: {availability_status}</h1>
      <h1>Mileage: {mileage}</h1>
      <h1>Insurance Expiry: {insurance_expiry.split("T")[0]}</h1>
      <h1>Last Service Date: {last_service_date.split("T")[0]}</h1>*/
