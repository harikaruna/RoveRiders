import React from 'react'
import { Link } from 'react-router'

const AdminBikeCard = ({
  bike,
  brand,
  model,
  image_url,
  registration_number,
  is_active,
  current_status,
}) => {
  const normalizedStatus = String(current_status || "").trim().toLowerCase();
  const statusLabel =
    normalizedStatus === "picked"
      ? "Picked"
      : normalizedStatus === "booked"
        ? "Booked"
        : Number(is_active) === 1
          ? "Available"
          : "In Maintenance";

  const statusClass =
    statusLabel === "Available"
      ? "status-pill status-pill-green"
      : statusLabel === "Booked" || statusLabel === "Picked"
        ? "status-pill status-pill-yellow"
        : "status-pill status-pill-red";

  return (
    <div className="h-full w-full">
      <div className="modern-panel lift-hover flex h-full min-h-120 flex-col overflow-hidden">
        <div className="relative flex h-52 items-center justify-center overflow-hidden border-b border-slate-200 bg-linear-to-br from-slate-100 to-cyan-50 p-5 pt-14">
          <div className={`${statusClass} absolute right-4 top-4 z-10`}>
            {statusLabel}
          </div>
          <img
            src={image_url}
            alt={brand + " " + model}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-3 text-[2.05rem] font-bold leading-tight text-slate-900">
            {brand} {model}
          </h3>
          
          <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="mb-1 text-sm font-semibold text-slate-700">Registration Number</p>
            <p className="font-mono text-lg font-bold tracking-wide text-slate-900">
              {registration_number}
            </p>
          </div>

          <Link to="/admin/bikeDetail" state={{ bike }} className="mt-auto w-full">
            <button className="btn-modern btn-modern-ghost w-full">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminBikeCard