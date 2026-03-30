import React from "react";
import { useNavigate } from "react-router";

const LandingPage = () => {
  const navigate = useNavigate();
  const handleUserClick = () => {
    localStorage.clear();
    navigate("/user/login");
  };
  const handleAdminClick = (e) => {
    e.preventDefault();
    localStorage.clear();
    navigate("/admin/login/");
  };
  
  return (
    <div className="landing-shell min-h-screen overflow-hidden bg-[#041a24] text-slate-100">
      <div className="landing-orb landing-orb-left" aria-hidden="true" />
      <div className="landing-orb landing-orb-right" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 md:px-10 lg:px-16">
        <nav className="flex items-center justify-between">
          <div>
            <p className="tracking-[0.22em] text-xs uppercase text-cyan-200">Ride,Explore,Repeat.</p>
            <h1 className="landing-brand text-3xl sm:text-4xl">RoveRiders</h1>
          </div>
          <div className="hidden rounded-full border border-cyan-300/35 bg-cyan-100/10 px-4 py-2 text-sm text-cyan-100 backdrop-blur-sm sm:block">
            Go out | Explore | Live.
          </div>
        </nav>

        <main className="flex flex-1 items-center justify-center py-12 sm:py-16">
          <section className="reveal-up w-full max-w-3xl rounded-2xl border border-slate-200/70 bg-white/95 px-6 py-10 text-center shadow-2xl backdrop-blur-sm sm:px-10">
            <h2 className="landing-headline text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Welcome to RoveRiders
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-slate-700 sm:text-lg">
              RoveRiders is a bike rental platform where users can browse and book bikes with ease, and admins can manage fleets, bookings, and ride operations from one place.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleUserClick}
                className="btn-modern btn-modern-primary shadow-lg sm:min-w-44"
              >
                Continue as User
              </button>
              <button
                type="button"
                onClick={handleAdminClick}
                className="btn-modern btn-modern-ghost sm:min-w-44"
              >
                Admin Login
              </button>
            </div>
          </section>
        </main>

        <footer className="border-t border-cyan-300/20 pt-5 text-center text-xs tracking-wide text-cyan-50/70 sm:text-sm">
          Copyright 2026 RoveRiders. Crafted for seamless rides.
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
