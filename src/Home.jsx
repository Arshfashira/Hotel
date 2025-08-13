import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import "./App.css";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null); // "login" or "signup"
  const imageRef = useRef(null);
  const formContainerRef = useRef(null);
  const prevModeRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      imageRef.current,
      { scale: 1.1, opacity: 0 },
      { scale: 1, opacity: 1, duration: 2, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    if (!formContainerRef.current || !authMode) return;

    const tl = gsap.timeline();

    if (prevModeRef.current) {
      tl.to(formContainerRef.current, {
        opacity: 0,
        y: -30,
        duration: 0.3,
        ease: "power2.in",
      });
    }

    setTimeout(() => {
      gsap.fromTo(
        formContainerRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
      );
    }, 50);

    prevModeRef.current = authMode;
  }, [authMode]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthMode(null);
  };

  return (
    <div
      ref={imageRef}
      className="relative h-screen w-full bg-hotel overflow-x-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30" />

      <div className="relative z-10 flex flex-col h-full text-white px-4 sm:px-6 md:px-20 py-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div className="text-2xl font-bold">
            <span className="text-white">Just</span>
            <span className="text-orange-400">Stay</span>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          {/* Desktop Nav */}
          <nav className="space-x-6 hidden md:block">
            <a href="#home" className="hover:text-orange-400">Home</a>
            <a href="#about" className="hover:text-orange-400">About</a>
            <a href="#rooms" className="hover:text-orange-400">Rooms</a>
            <a href="#services" className="hover:text-orange-400">Services</a>
            <a href="#contact" className="hover:text-orange-400">Contact</a>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex gap-4">
            <button
              onClick={() => setAuthMode("login")}
              className="text-white px-4 py-2 rounded-lg hover:text-orange-400"
            >
              Log In
            </button>
            <button
              onClick={() => setAuthMode("signup")}
              className="text-white px-4 py-2 rounded-lg border border-white hover:bg-orange-500 hover:border-orange-500"
            >
              Sign Up
            </button>
          </div>
        </header>

        {/* Mobile Nav */}
        {isOpen && (
          <nav className="flex flex-col space-y-4 mb-6 md:hidden text-lg font-medium">
            <a href="#home" className="hover:text-orange-400">Home</a>
            <a href="#about" className="hover:text-orange-400">About</a>
            <a href="#rooms" className="hover:text-orange-400">Rooms</a>
            <a href="#services" className="hover:text-orange-400">Services</a>
            <a href="#contact" className="hover:text-orange-400">Contact</a>
            <button
              className="text-white py-2 rounded-lg hover:text-orange-400 text-left"
              onClick={() => setAuthMode("login")}
            >
              Log In
            </button>
            <button
              className="text-white py-2 rounded-lg hover:text-orange-400 text-left"
              onClick={() => setAuthMode("signup")}
            >
              Sign Up
            </button>
          </nav>
        )}

        {/* Auth Form */}
        {authMode ? (
          <div
            ref={formContainerRef}
            className="flex justify-center items-center h-full overflow-y-auto px-4 py-6"
          >
            <form
              onSubmit={handleAuthSubmit}
              className="relative bg-white/90 backdrop-blur-md text-gray-900 w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-2xl drop-shadow-lg mx-4 max-h-[90vh] overflow-y-auto"
            >
              {/* Mobile Close Button */}
              <button
                className="absolute top-4 right-4 text-gray-600 hover:text-orange-500 md:hidden"
                onClick={() => setAuthMode(null)}
                type="button"
                aria-label="Close form"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <h2 className="text-3xl font-bold text-center mb-6 text-orange-500">
                Just<span className="text-black">Stay</span>{" "}
                {authMode === "login" ? "Login" : "Sign Up"}
              </h2>

              <div className="mb-4">
                <label className="block text-sm font-semibold mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2 rounded-lg bg-gray-100 border focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="you@example.com"
                />
              </div>

              {authMode === "signup" && (
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 rounded-lg bg-gray-100 border focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="John Doe"
                  />
                </div>
              )}

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  className="w-full px-4 py-2 rounded-lg bg-gray-100 border focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="********"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
              >
                {authMode === "login" ? "Login" : "Create Account"}
              </button>

              <p
                className="text-center text-sm text-gray-600 mt-4 cursor-pointer hover:text-orange-500"
                onClick={() => setAuthMode(null)}
              >
                ← Back to Home
              </p>

              <p
                className="text-center text-sm text-gray-600 mt-2 cursor-pointer hover:text-orange-500"
                onClick={() =>
                  setAuthMode(authMode === "login" ? "signup" : "login")
                }
              >
                {authMode === "login"
                  ? "Don't have an account? Sign up"
                  : "Already have an account? Log in"}
              </p>
            </form>
          </div>
        ) : (
          // Hero Content
          <div className="flex flex-col justify-center h-full max-w-2xl">
            <p className="text-base sm:text-lg mb-2">Welcome To</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
              Hotel <span className="text-white">Just</span>
              <span className="text-orange-400">Stay</span>
            </h1>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">
              Ahmedabad India
            </h2>
            <p className="text-sm sm:text-base mt-4 text-gray-200 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Quibusdam maxime praesentium.
              <br />
              Why did the scarecrow win an award? Because he was outstanding in
              his field.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button className="bg-orange-400 px-6 py-2 rounded-lg text-white hover:bg-orange-500">
                Book Now
              </button>
              <button className="border border-white px-6 py-2 rounded-lg text-white hover:bg-black">
                Explore More
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
