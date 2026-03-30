import React from 'react'
import { Link, useNavigate } from 'react-router'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL

const AdminNavbar = () => {
  const navigate = useNavigate();
  const hubDetails = JSON.parse(localStorage.getItem("hub_details") || "{}");

  const handleLogoutClick = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${API}/admin/logout/`,
        {},
        {
          withCredentials: true,
        },
      );
      localStorage.clear();
      navigate("/admin/login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass-topbar">
      <div className="page-wrap">
        <div className="flex min-h-16 items-center justify-between gap-3 py-2">
          <Link to="/admin/home" className="group flex items-center gap-3">
            <div>
              <h1 className="modern-title text-3xl text-slate-900 transition-colors group-hover:text-sky-700">
                RoveRiders
              </h1>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Admin Dashboard</p>
            </div>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <Link
              to="/admin/home"
              className="text-sm font-semibold text-slate-700 transition-colors hover:text-sky-700"
            >
              Dashboard
            </Link>
            <Link
              to="/admin/all"
              className="text-sm font-semibold text-slate-700 transition-colors hover:text-sky-700"
            >
              All Bikes
            </Link>
            <Link
              to="/admin/booked"
              className="text-sm font-semibold text-slate-700 transition-colors hover:text-sky-700"
            >
              Booked
            </Link>
            <Link
              to="/admin/picked"
              className="text-sm font-semibold text-slate-700 transition-colors hover:text-sky-700"
            >
              Picked
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right md:block">
              <p className="text-sm font-semibold text-slate-900">
                {hubDetails?.hub_name || "Hub Admin"}
              </p>
              <p className="text-xs text-slate-500">
                {hubDetails?.city_name || ""}
              </p>
            </div>
            <button
              onClick={handleLogoutClick}
              className="btn-modern btn-modern-ghost text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto border-t border-slate-200/70 py-2 md:hidden">
          <Link
            to="/admin/home"
            className="text-xs font-semibold text-slate-700"
          >
            Dashboard
          </Link>
          <Link
            to="/admin/all"
            className="text-xs font-semibold text-slate-700"
          >
            All Bikes
          </Link>
          <Link
            to="/admin/booked"
            className="text-xs font-semibold text-slate-700"
          >
            Booked
          </Link>
          <Link
            to="/admin/picked"
            className="text-xs font-semibold text-slate-700"
          >
            Picked
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default AdminNavbar