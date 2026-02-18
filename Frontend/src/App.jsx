import React, { Children, useContext } from "react";
import { Routes, Route, Navigate } from "react-router";
import LoginPage from "./pages/userPages/UserLoginPage";
import RegisterPage from "./pages/userPages/UserRegisterPage";
import HomePage from "./pages/userPages/UserHomePage";
import NotFound from "./pages/userPages/NotFound";
import { AuthContext } from "../context/Authcontext";
import LandingPage from "./pages/LandingPage";

const App = () => {
  const { currentUser } = useContext(AuthContext);
  const ProtectedRoutes = ({ children }) => {
    if (!currentUser) return <Navigate to="/user/login" />;
    return children;
  };
  return (
    <Routes>
      <Route path="/" element={<LandingPage/>}/>
      <Route
        path="/user/home"
        element={
          <ProtectedRoutes>
            <HomePage />
          </ProtectedRoutes>
        }
      />
      <Route path="/user/login" element={<LoginPage />} />
      <Route path="/user/register" element={<RegisterPage />} />
      <Route path="/*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
