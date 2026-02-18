import React, { use, useContext } from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate , Link } from "react-router";
import { AuthContext } from "../../../context/Authcontext.jsx";

const UserLoginPage = () => {
  const { login } = useContext(AuthContext);
  const [Formdata, setFormdata] = useState({
    user_phone: "",
    user_password: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(Formdata);
      navigate("/user/home");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
    {/* <h3>Login</h3> */}
      <div className="min-h-screen  flex justify-center items-center">
        <div className="border-4 rounded-md p-10 flex flex-col items-center">
          <input
            type="tel"
            placeholder="Phone Number"
            name="user_phone"
            value={Formdata.user_phone}
            onChange={handleChange}
            className="border-2 border-black rounded-2xl px-4 py-2 my-2  "
          />
          <input
            type="password"
            placeholder="Password"
            name="user_password"
            value={Formdata.user_password}
            onChange={handleChange}
            className="border-2 border-black rounded-2xl px-4 py-2 my-2 "
          />
          <button
            onClick={handleSubmit}
            className="border border-black rounded-2xl px-4 py-2 my-2 flex items-center"
          >
            Login
          </button>
          <p>Don't Have a account , <Link to="/user/register">Register</Link></p>
        </div>
        
      </div>
      
    </>
  );
};

export default UserLoginPage;
