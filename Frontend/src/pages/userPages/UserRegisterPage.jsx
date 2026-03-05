import React, { useContext, useState } from "react";
import { AuthContext } from "../../../context/Authcontext";
import { useNavigate, Link } from "react-router";

const UserRegisterPage = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [Formdata, setFormdata] = useState({
    user_name: "",
    user_phone: "",
    user_password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    try {
      await register(Formdata);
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
          <h1 className="ml-auto items-center justify-center">
            Know more about us
          </h1>
        </div>

        <div className="flex flex-1 justify-center items-center px-5">
          <div className="border-4 rounded-md p-8 w-full max-w-md bg-white shadow-lg flex flex-col items-center py-10">
            <input
              type="text"
              placeholder="Full Name"
              name="user_name"
              value={Formdata.user_name}
              onChange={handleChange}
              className="border-2 border-black rounded-2xl px-4 py-2 my-2  "
            />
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
              className="border-2 border-black rounded-2xl px-4 py-2 my-2 flex items-center hover:bg-black hover:text-white"
            >
              Register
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

export default UserRegisterPage;
