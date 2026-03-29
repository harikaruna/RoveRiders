import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router";
import BikeCard from "../components/BikeCard";
import AdminBookedBikeCard from "../components/AdminBookedBikeCard";
import AdminNavbar from "../components/AdminNavbar";

const API = import.meta.env.VITE_API_URL;
const AdminHomePage = () => {
  const navigate = useNavigate();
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
      console.log(hubDetails);
      setDashboardDetails((prevState) => ({
        ...prevState,
        inMaintenance: inMaintenance.data?.["count(*)"],
        currentlyPicked: currentlyPicked.data?.["count(*)"],
        availableBikes: availableBikes.data?.["count(*)"],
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
      {/* <div className="flex min-h-screen justify-center items-center gap-x-5">
        <Link to="/admin/booked">
          <button className="border-2 rounded-3xl px-10 py-10 hover:text-white hover:bg-black">
            BookedBikes
          </button>
        </Link>
        <Link to="/admin/picked">
          <button className="border-2 rounded-3xl px-10 py-10 hover:text-white hover:bg-black">
            PickedBikes
          </button>
        </Link>
    <Link to="/admin/all">
            <button className="border-2 rounded-3xl px-10 py-10 hover:text-white hover:bg-black">
          All Bikes
        </button>
    </Link>
      </div> */}

      <div className="min-h-screen bg-gray-50">
        {/* Page Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-6 md:px-12 md:py-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {dashboardDetails.hubDetails?.[0]?.["hub_name"] ?? "Hub Dashboard"}
            </h1>
            <p className="text-gray-600">
              {dashboardDetails.hubDetails?.[0]?.["city_name"] && (
                <>{dashboardDetails.hubDetails?.[0]?.["city_name"]}</>
              )}
            </p>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="max-w-7xl mx-auto px-6 py-8 md:px-12">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200 p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-green-700 text-sm font-semibold mb-2">
                    Available Bikes
                  </p>
                  <p className="text-4xl md:text-5xl font-bold text-green-900">
                    {dashboardDetails.availableBikes || 0}
                  </p>
                  <p className="text-xs text-green-700 mt-2">Ready to rent</p>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-blue-700 text-sm font-semibold mb-2">
                    Active Bookings
                  </p>
                  <p className="text-4xl md:text-5xl font-bold text-blue-900">
                    {dashboardDetails.currentlyPicked || 0}
                  </p>
                  <p className="text-xs text-blue-700 mt-2">Currently out</p>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200 p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-amber-700 text-sm font-semibold mb-2">
                    In Maintenance
                  </p>
                  <p className="text-4xl md:text-5xl font-bold text-amber-900">
                    {dashboardDetails.inMaintenance || 0}
                  </p>
                  <p className="text-xs text-amber-700 mt-2">Being serviced</p>
                </div>
                <div className="text-5xl opacity-20">&nbsp;</div>
              </div>
            </div>
          </div>

          {/* Navigation Cards */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Hub Management
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link to="/admin/all">
                <div className="card bg-white p-8 text-center cursor-pointer hover:shadow-lg transition-all">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    All Bikes
                  </h3>
                  <p className="text-gray-600 text-sm">
                    View and manage your complete bike inventory
                  </p>
                </div>
              </Link>

              <Link to="/admin/booked">
                <div className="card bg-white p-8 text-center cursor-pointer hover:shadow-lg transition-all">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Booked Bikes
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Manage upcoming bike bookings and reservations
                  </p>
                </div>
              </Link>

              <Link to="/admin/picked">
                <div className="card bg-white p-8 text-center cursor-pointer hover:shadow-lg transition-all">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Active Trips
                  </h3>
                  <p className="text-gray-600 text-sm">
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
