import React, { use, useContext } from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router";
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
      <div className="min-h-screen flex flex-col bg-gray-100">
      
          <div className="flex justify-between items-center px-6 py-4">
            <h1 className="text-3xl font-bold">RoveRiders</h1>
          <h1 className="ml-auto items-center justify-center">Know more about us</h1>
          </div>
        
        <div className="flex flex-1 justify-center items-center px-5">
          <div className="border-4 rounded-md p-8 w-full max-w-md bg-white shadow-lg flex flex-col items-center py-10">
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
          <p>
            Don't Have a account , <Link to="/user/register">Register</Link>
          </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserLoginPage;

{
  /* <div className="object-contain">

       
 </div> */
}
