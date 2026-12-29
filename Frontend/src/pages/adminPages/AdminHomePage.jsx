import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import AdminNavbar from "../components/AdminNavbar";

const API = import.meta.env.VITE_API_URL;
const AdminHomePage = () => {
  const [dashboardDetails, setDashboardDetails] = useState({
    inMaintenance: null,
    currentlyPicked: null,
    availableBikes: null,
    hubDetails: null,
  });

  const getDashboardData = async () => {
    try {
      const inMaintenance = await axios.post(
        `${API}/admin/inMaintenance`,
        {},
        {
          withCredentials: true,
        },
      );
      const currentlyPicked = await axios.post(
        `${API}/admin/currentlyPicked`,
        {},
        { withCredentials: true },
      );
      const availableBikes = await axios.post(
        `${API}/admin/availableBikes`,
        {},
        { withCredentials: true },
      );
      const hubDetails = await axios.post(
        `${API}/admin/hubDetails`,
        {},
        { withCredentials: true },
      );
      setDashboardDetails((prevState) => ({
        ...prevState,
        inMaintenance: inMaintenance.data?.count ?? inMaintenance.data?.["count(*)"],
        currentlyPicked: currentlyPicked.data?.count ?? currentlyPicked.data?.["count(*)"],
        availableBikes: availableBikes.data?.count ?? availableBikes.data?.["count(*)"],
        hubDetails: hubDetails.data,
      }));
    } catch (err) {
      console.log(err.response);
    }
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  return (
    <>
      <AdminNavbar />
      <div className="app-shell">
        <div className="page-wrap app-section">
          <div className="mb-8 rounded-2xl bg-linear-to-r from-slate-900 via-cyan-900 to-slate-900 px-6 py-9 text-white shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Hub Control Center</p>
            <h1 className="modern-title mt-2 text-5xl leading-none">
              {dashboardDetails.hubDetails?.[0]?.["hub_name"] ?? "Hub Dashboard"}
            </h1>
            <p className="mt-2 text-cyan-100/90">
              {dashboardDetails.hubDetails?.[0]?.["city_name"] && (
                <>{dashboardDetails.hubDetails?.[0]?.["city_name"]}</>
              )}
            </p>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="modern-panel p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-emerald-700">
                    Available Bikes
                  </p>
                  <p className="mt-2 text-5xl font-bold text-slate-900">
                    {dashboardDetails.availableBikes || 0}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Ready to rent</p>
                </div>
              </div>
            </div>

            <div className="modern-panel p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-sky-700">
                    Active Bookings
                  </p>
                  <p className="mt-2 text-5xl font-bold text-slate-900">
                    {dashboardDetails.currentlyPicked || 0}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Currently out</p>
                </div>
              </div>
            </div>

            <div className="modern-panel p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-amber-700">
                    In Maintenance
                  </p>
                  <p className="mt-2 text-5xl font-bold text-slate-900">
                    {dashboardDetails.inMaintenance || 0}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Being serviced</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              Hub Management
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <Link to="/admin/all" className="block h-full">
                <div className="modern-panel lift-hover flex h-full cursor-pointer flex-col justify-center p-8 text-center">
                  <h3 className="mb-2 text-xl font-bold text-slate-900">
                    All Bikes
                  </h3>
                  <p className="text-sm text-slate-600">
                    View and manage your complete bike inventory
                  </p>
                </div>
              </Link>

              <Link to="/admin/booked" className="block h-full">
                <div className="modern-panel lift-hover flex h-full cursor-pointer flex-col justify-center p-8 text-center">
                  <h3 className="mb-2 text-xl font-bold text-slate-900">
                    Booked Bikes
                  </h3>
                  <p className="text-sm text-slate-600">
                    Manage upcoming bike bookings and reservations
                  </p>
                </div>
              </Link>

              <Link to="/admin/picked" className="block h-full">
                <div className="modern-panel lift-hover flex h-full cursor-pointer flex-col justify-center p-8 text-center">
                  <h3 className="mb-2 text-xl font-bold text-slate-900">
                    Active Trips
                  </h3>
                  <p className="text-sm text-slate-600">
                    Track bikes currently on the road
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminHomePage;
