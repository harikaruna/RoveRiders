import React, { useContext, useState } from "react";
import { useNavigate, Link } from "react-router";
import { AuthContext } from "../../../context/Authcontext.jsx";

const UserLoginPage = () => {
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    user_phone: "",
    user_password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(formData);
      navigate("/user/home");
    } catch (err) {
      console.log(err);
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
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Rider Access</p>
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
              <h2 className="text-center text-2xl font-bold text-white">Welcome Back</h2>
              <p className="auth-hero-subtitle mt-2 text-center">Sign in to continue your ride</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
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
                  placeholder="Enter your password"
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
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 md:px-8">
              <p className="text-center text-sm text-slate-700">
                Don't have an account?{" "}
                <Link
                  to="/user/register"
                  className="font-semibold text-sky-700 transition-colors hover:text-sky-800"
                >
                  Create one now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserLoginPage;
