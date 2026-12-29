import { useState, useEffect, createContext } from "react";
import axios from "axios";

const API = (import.meta.env.VITE_API_URL || "").trim();

export const AuthContext = createContext();
export const AuthContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  useEffect(() => {
    if (!localStorage.getItem("user") || localStorage.getItem("user") === "null") {
      return;
    }
    let active = true;
    axios
      .get(`${API}/user/me`, { withCredentials: true })
      .then((res) => {
        if (!active) return;
        setCurrentUser({
          user_id: res.data.user_id,
          user_name: res.data.user_name,
          is_verified: res.data.user_verified,
        });
      })
      .catch((err) => {
        if (!active) return;
        if (err?.response?.status === 401 || err?.response?.status === 403) {
          setCurrentUser(null);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const login = async (inputs) => {
    const res = await axios.post(`${API}/user/login/`, inputs, {
      withCredentials: true,
    });
    setCurrentUser({
      user_id: res.data.user_id,
      user_name: res.data.user_name,
      is_verified: res.data.user_verified,
    });
  };

  const register = async (inputs) => {
    const res = await axios.post(`${API}/user/register/`, inputs, {
      withCredentials: true,
    });
    setCurrentUser({
      user_id: res.data.user_id,
      user_name: res.data.user_name,
      is_verified: res.data.user_verified,
    });
  };

  const makeVerified = async (licenseNumber) => {
    await axios.post(
      `${API}/user/verify/`,
      { license_number: licenseNumber },
      { withCredentials: true },
    );
    setCurrentUser((prev) => (prev ? { ...prev, is_verified: 1 } : prev));
  };

  const logout = async () => {
    await axios.post(
      `${API}/user/logout/`,
      {},
      { withCredentials: true },
    );
    setCurrentUser(null);
  };

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(currentUser));
  }, [currentUser]);

  return (
    <AuthContext.Provider
      value={{ currentUser, login, logout, register, makeVerified }}
    >
      {children}
    </AuthContext.Provider>
  );
};
