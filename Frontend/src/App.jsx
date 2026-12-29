import React, { useContext, useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router";
import axios from "axios";
import LoginPage from "./pages/userPages/UserLoginPage";
import RegisterPage from "./pages/userPages/UserRegisterPage";
import HomePage from "./pages/userPages/UserHomePage";
import NotFound from "./pages/NotFound";
import { AuthContext } from "../context/Authcontext";
import LandingPage from "./pages/LandingPage";
import AdminHomePage from "./pages/adminPages/AdminHomePage";
import AdminLoginPage from "./pages/adminPages/AdminLoginPage";
import AdminAllBikes from "./pages/adminPages/AdminAllBikes";
import AdminPickedPage from "./pages/adminPages/AdminPickedPage";
import AdminBookedPage from "./pages/adminPages/AdminBookedPage";
import AvailableBikes from "./pages/userPages/AvailableBikes";
import BikeDetailsPage from "./pages/userPages/BikeDetailsPage";
import PaymentsPage from "./pages/userPages/PaymentsPage";
import UserDashboardPage from "./pages/userPages/UserDashboardPage";
import AdminBikeDetail from "./pages/adminPages/AdminBikeDetail";
import AdminBookingDetail from "./pages/adminPages/AdminBookingDetail";
import AdminPaymentPage from "./pages/adminPages/AdminPaymentPage";


const API = import.meta.env.VITE_API_URL;

const App = () => {
  const { currentUser } = useContext(AuthContext);
  const UserProtectedRoutes = ({ children }) => {
    if (!currentUser) return <Navigate to="/user/login" />;
    return children;
  };

  const AdminProtectedRoutes = ({ children }) => {
    const [status, setStatus] = useState(() =>
      localStorage.getItem("hub_details") == null ? "unauthenticated" : "checking",
    );

    useEffect(() => {
      if (localStorage.getItem("hub_details") == null) {
        setStatus("unauthenticated");
        return;
      }
      let active = true;
      axios
        .post(`${API}/admin/verify/`, {}, { withCredentials: true })
        .then((res) => {
          if (!active) return;
          localStorage.setItem("hub_details", JSON.stringify(res.data));
          setStatus("authenticated");
        })
        .catch((err) => {
          if (!active) return;
          if (err?.response?.status === 401 || err?.response?.status === 403) {
            localStorage.removeItem("hub_details");
            setStatus("unauthenticated");
          } else {
            setStatus("authenticated");
          }
        });
      return () => {
        active = false;
      };
    }, []);

    if (status === "unauthenticated") {
      return <Navigate to="/admin/login" />;
    }
    if (status === "checking") {
      return null;
    }
    return children;
  };

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/user/home"
        element={
          <UserProtectedRoutes>
            <UserDashboardPage />
          </UserProtectedRoutes>
        }
      />
      <Route
        path="/user/booking"
        element={
          <UserProtectedRoutes>
            <HomePage />
          </UserProtectedRoutes>
        }
      />
      <Route path="/user/dashboard" element={<Navigate to="/user/home" replace />} />
      <Route
        path="/user/bike/"
        element={
          <UserProtectedRoutes>
            <BikeDetailsPage />
          </UserProtectedRoutes>
        }
      />
      <Route
        path="/user/availableBikes"
        element={
          <UserProtectedRoutes>
            <AvailableBikes />
          </UserProtectedRoutes>
        }
      />

            <Route
        path="/user/payment"
        element={
          <UserProtectedRoutes>
            <PaymentsPage/>
          </UserProtectedRoutes>
        }
      />

      <Route path="/user/login" element={<LoginPage />} />
      <Route path="/user/register" element={<RegisterPage />} />

      <Route
        path="/admin/home"
        element={
          <AdminProtectedRoutes>
            <AdminHomePage />
          </AdminProtectedRoutes>
        }
      />
      <Route
        path="/admin/booked"
        element={
          <AdminProtectedRoutes>
            <AdminBookedPage />
          </AdminProtectedRoutes>
        }
      />
      <Route
        path="/admin/picked"
        element={
          <AdminProtectedRoutes>
            <AdminPickedPage />
          </AdminProtectedRoutes>
        }
      />
      <Route
        path="/admin/all"
        element={
          <AdminProtectedRoutes>
            <AdminAllBikes />
          </AdminProtectedRoutes>
        }
      />

                  <Route
        path="/admin/bikeDetail"
        element={
          <AdminProtectedRoutes>
            <AdminBikeDetail/>
          </AdminProtectedRoutes>
        }
      />

      <Route
        path="/admin/bookingDetail"
        element={
          <AdminProtectedRoutes>
            <AdminBookingDetail />
          </AdminProtectedRoutes>
        }
      />

      <Route
        path="/admin/payment"
        element={
          <AdminProtectedRoutes>
            <AdminPaymentPage />
          </AdminProtectedRoutes>
        }
      />


      <Route path="/admin/login" element={<AdminLoginPage />} />

      <Route path="/*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
