import React from 'react'
import {Link} from 'react-router'
const AdminNavbar = () => {
  return (
    <div className="sticky top-0 z-50 bg-white shadow-md">
    <div className="flex border-2 border-gray-50 shadow-sm w-full py-2 px-6">
      <div className="flex w-full  items-center">
        <Link to="/user/home"><h1 className="text-3xl ">RoveRiders</h1></Link>
        <div className="ml-auto">
          <button className="hover:underline">Logout</button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default AdminNavbar