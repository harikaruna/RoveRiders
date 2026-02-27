import React, { Children, useContext } from "react";
import { Routes, Route, Navigate } from "react-router";
import LoginPage from "./pages/userPages/UserLoginPage";
import RegisterPage from "./pages/userPages/UserRegisterPage";
import HomePage from "./pages/userPages/UserHomePage";
import NotFound from "./pages/userPages/NotFound";
import { AuthContext } from "../context/Authcontext";
import LandingPage from "./pages/LandingPage";
import AdminHomePage from "./pages/adminPages/adminHomePage";
import AdminLoginPage from "./pages/adminPages/AdminLoginPage";
import AdminBookedBikes from "./pages/adminPages/AdminBookedPage";
import AdminAllBikes from "./pages/adminPages/AdminAllBikes";
import AdminPickedPage from "./pages/adminPages/AdminPickedPage";
import AdminBookedPage from "./pages/adminPages/AdminBookedPage";
const App = () => {
  const { currentUser } = useContext(AuthContext);
  const UserProtectedRoutes = ({ children }) => {
    if (!currentUser) return <Navigate to="/user/login" />;
    return children;
  };

  const AdminProtectedRoutes = ({ children }) => {
    if (localStorage.getItem("hub_details") == null) {
      return <Navigate to="/admin/login" />;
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
            <HomePage />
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

      <Route path="/admin/login" element={<AdminLoginPage />} />

      <Route path="/*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
