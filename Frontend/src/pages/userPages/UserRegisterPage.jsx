import React, { useContext, useState } from "react";
import { AuthContext } from "../../../context/Authcontext";
import { useNavigate , Link } from "react-router";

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
      <div className="min-h-screen  flex justify-center items-center">
        <div className="border-4 rounded-md p-10 flex flex-col items-center">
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
            className="border border-black rounded-2xl px-4 py-2 my-2 flex items-center"
          >
            Register
          </button>
          <p>Already Have a account? , <Link to="/user/login">Login</Link></p>
        </div>
      </div>
    </>
  );
};

export default UserRegisterPage;
