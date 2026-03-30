import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/Authcontext";
import { useNavigate, Link } from "react-router";
import toast from "react-hot-toast";
import { createPortal } from "react-dom";

const Navbar = () => {
  const { currentUser, logout, makeVerified } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    const handleOpenVerifyModal = () => {
      if (!currentUser?.is_verified) {
        setShowVerifyModal(true);
      }
    };

    window.addEventListener("open-verify-license-modal", handleOpenVerifyModal);
    return () => {
      window.removeEventListener("open-verify-license-modal", handleOpenVerifyModal);
    };
  }, [currentUser?.is_verified]);

  const handleLogout = async (e) => {
    try {
      await logout();
      navigate("/user/login/");
    } catch (err) {
      console.log(err);
    }
  };

  const handleVerify = async () => {
    try {
      setIsVerifying(true);
      await makeVerified();
      const updatedUser = { ...currentUser, is_verified: 1 };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setShowVerifyModal(false);
      toast.success("User verified successfully!");
    } catch (err) {
      console.log(err);
      toast.error("Unable to verify license");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 glass-topbar">
        <div className="page-wrap">
          <div className="flex min-h-16 items-center justify-between gap-3 py-2">
            <Link to="/user/home" className="group flex items-center gap-2">
              <h1 className="modern-title text-3xl text-slate-900 transition-colors group-hover:text-sky-700">
                RoveRiders
              </h1>
            </Link>

            <div className="hidden items-center gap-5 md:flex">
              <Link
                to="/user/home"
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-sky-700"
              >
                Dashboard
              </Link>
              <Link
                to="/user/booking"
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-sky-700"
              >
                Booking
              </Link>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden text-right md:block">
                <p className="text-sm font-semibold text-slate-900">
                  Welcome, {currentUser?.user_name || "User"}
                </p>
                <p className="text-xs text-slate-500">
                  {currentUser?.is_verified ? (
                    <span className="font-semibold text-green-700">Verified</span>
                  ) : (
                    <span className="font-semibold text-amber-700">Not Verified</span>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!currentUser?.is_verified && (
                  <button
                    onClick={() => setShowVerifyModal(true)}
                    className="btn-modern btn-modern-primary hidden text-sm sm:inline-flex"
                  >
                    Verify License
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="btn-modern btn-modern-ghost text-sm"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {showVerifyModal && createPortal(
        <div
          className="fixed inset-0 z-70 flex items-center justify-center bg-slate-900/10 backdrop-blur-[2px] p-4"
          onClick={() => {
            if (!isVerifying) setShowVerifyModal(false);
          }}
        >
          <div
            className="modern-panel w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-slate-900">Verify License</h3>
            <p className="mt-2 text-sm text-slate-600">
              Do you want to verify your license now?
            </p>

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                className="btn-modern btn-modern-ghost"
                onClick={() => setShowVerifyModal(false)}
                disabled={isVerifying}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-modern btn-modern-primary"
                onClick={handleVerify}
                disabled={isVerifying}
              >
                {isVerifying ? "Verifying..." : "Verify"}
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
};

export default Navbar;
