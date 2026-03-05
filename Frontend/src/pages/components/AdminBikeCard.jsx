import React from 'react'

const AdminBikeCard = ({brand,model,image_url,registration_number}) => {
  return (
    (
        <>
        <div className="gap-4 h-min-screen transition-transform duration-300 hover:scale-105 ">
      <div
        className="mt-4 ml-3 w-fit flex  flex-col items-center justify-center border-2 p-5 glass-card"
      >
        <img
          src={image_url}
          alt={brand + " " + model + "'s Image"}
          className="h-50"
        />
        <h1 className="flex justify-center mt-5">Brand: {brand}</h1>
        <h1 className="flex justify-center">Model :{model}</h1>
        <h1 className="flex justify-center">Registration Number :{registration_number}</h1>
        
        <button
          className="border-2 border-black rounded-2xl px-4 py-2 mt-2 hover:bg-black hover:text-white"
        >
          View More
        </button>
      </div>
    </div>
        </>
    )
  )
}

export default AdminBikeCard