import React, { useContext, useState } from "react";
import { AuthContext } from "../../../context/Authcontext";
import { useNavigate, Link } from "react-router";
import { toast } from "react-hot-toast";
import { normalizeIndianPhone } from "../../utils/phoneValidation";

const UserRegisterPage = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    user_name: "",
    user_phone: "",
    user_password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const getErrorMessage = (err) => {
    const responseData = err?.response?.data;
    if (typeof responseData === "string") return responseData;
    if (responseData && typeof responseData.message === "string") return responseData.message;
    if (typeof err?.message === "string") return err.message;
    return "Please Enter Valid Details";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const normalizedPhone = normalizeIndianPhone(formData.user_phone);
    if (!normalizedPhone) {
      toast.error("Please enter a valid 10-digit Indian mobile number (starting with 6-9)");
      return;
    }
    setLoading(true);
    try {
      await register({ ...formData, user_phone: normalizedPhone });
      navigate("/user/home");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell flex min-h-screen flex-col">
      <header className="glass-topbar px-6 py-4">
        <div className="page-wrap flex items-center justify-between gap-4">
          <div>
            <h1 className="modern-title text-4xl text-slate-900">RoveRiders</h1>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">New Rider Signup</p>
          </div>
          <Link to="/" className="btn-modern btn-modern-ghost text-sm">
            Home
          </Link>
        </div>
      </header>

      <main className="app-section flex flex-1 items-center">
        <div className="page-wrap">
          <div className="mx-auto w-full max-w-md modern-panel overflow-hidden">
            <div className="auth-hero px-6 py-8">
              <h2 className="text-center text-2xl font-bold text-white">Join Us Today</h2>
              <p className="auth-hero-subtitle mt-2 text-center">Create your account and book in minutes</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleChange}
                  required
                  className="input-modern"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="Enter 10-digit Indian mobile number"
                  name="user_phone"
                  value={formData.user_phone}
                  onChange={handleChange}
                  required
                  className="input-modern"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Create a strong password"
                  name="user_password"
                  value={formData.user_password}
                  onChange={handleChange}
                  required
                  className="input-modern"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-modern btn-modern-primary w-full py-3"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 md:px-8">
              <p className="text-center text-sm text-slate-700">
                Already have an account?{" "}
                <Link
                  to="/user/login"
                  className="font-semibold text-sky-700 transition-colors hover:text-sky-800"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserRegisterPage;
