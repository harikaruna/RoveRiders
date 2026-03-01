import React ,{useContext}from "react";
import { AuthContext } from "../../../context/Authcontext";
import { useNavigate , Link} from "react-router";


const Navbar = () => {

      const { currentUser, logout, makeVerified } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = async (e) => {
    try {
      await logout();
      navigate("/user/login/");
    } catch (err) {
      console.log(err);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      await makeVerified();
      const updatedUser = { ...currentUser, is_verified: 1 };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      alert("User Verified Successfully!");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="sticky top-0 z-50 bg-white shadow-md">
    <div className="flex border-2 border-gray-50 shadow-sm w-full py-2 px-6">
      <div className="flex w-full  items-center">
        <Link to="/user/home"><h1 className="text-3xl ">RoveRiders</h1></Link>
        <div className="ml-auto">
          {!currentUser.is_verified && (
            <button
              className="mr-5 hover:underline"
              onClick={handleVerify}
            >
              Verify
            </button>
          )}
          <button onClick={handleLogout} className="hover:underline">Logout</button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Navbar;
