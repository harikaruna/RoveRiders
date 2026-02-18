import { useState, useEffect, createContext, Children } from "react";
import axios from "axios";
// import { isVerified } from "../../Backend/controllers/userController/verifyUser";

export const AuthContext = createContext();
export const AuthContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  const login = async (inputs) => {
    const res = await axios.post("http://localhost:3000/user/login/", inputs, {
      withCredentials: true,
    });
    setCurrentUser({
      user_id: res.data.user_id,
      user_name: res.data.user_name,
      is_verified: res.data.user_verified,
    });
  };

  const register = async (inputs) => {
    const res = await axios.post(
      "http://localhost:3000/user/register/",
      inputs,
      {
        withCredentials: true,
      },
    );
    setCurrentUser({
      user_id: res.data.user_id,
      user_name: res.data.user_name,
      is_verified: res.data.user_verified,
    });
  };

  const makeVerified = async () => {
    const res = await axios.post(
      "http://localhost:3000/user/verify/",
      {},
      {
        withCredentials: true,
      },
    );
    setCurrentUser((prev) =>
      prev? {...prev,is_verified: 1}: prev,); 
  }


const logout = async () => {
  const res = await axios.post(
    "http://localhost:3000/user/logout/",
    {},
    {
      withCredentials: true,
    },
  );
  setCurrentUser(null);
};

useEffect(() => {
  localStorage.setItem("user", JSON.stringify(currentUser));
}, [currentUser]);

return (
  <AuthContext.Provider value={{ currentUser, login, logout, register, makeVerified }}>
    {children}
  </AuthContext.Provider>
);
};

