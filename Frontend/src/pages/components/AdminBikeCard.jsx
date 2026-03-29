import React from 'react'
import { Link } from 'react-router'

const AdminBikeCard = ({brand,model,image_url,registration_number}) => {
  return (
    <div className="w-full sm:w-72">
      <div className="card bg-white overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
        {/* Image Section */}
        <div className="relative bg-gradient-to-b from-gray-100 to-gray-50 p-4 h-40 flex items-center justify-center overflow-hidden">
          <img
            src={image_url}
            alt={brand + " " + model}
            className="h-full object-contain"
          />
          <div className="absolute top-3 right-3 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Available
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Bike Info */}
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {brand} {model}
          </h3>
          
          {/* Registration */}
          <div className="p-3 bg-gray-50 rounded-lg mb-4 flex-1">
            <p className="text-xs text-gray-600 mb-1 font-semibold">Registration Number</p>
            <p className="font-mono text-sm font-bold text-gray-900">
              {registration_number}
            </p>
          </div>

          {/* Action Button */}
          <Link to="/admin/bikeDetail" className="w-full">
            <button className="btn btn-outline w-full py-2">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminBikeCard