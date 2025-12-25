import React, { useEffect, useState } from "react";
import Login from './Login';
import Signup from "./SignUp";

function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        return savedTheme;
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
  });

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);

  // Apply theme
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const root = document.documentElement;
      
      if (theme === "dark") {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
      } else {
        root.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
      }
    }
  }, [theme]);

  // Initialize theme
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem("theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      
      if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
        setTheme("dark");
      } else {
        setTheme("light");
      }
    }
  }, []);

  // Sticky navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 0);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === "light" ? "dark" : "light");
  };

  const handleSwitchToSignup = () => {
    setShowLoginModal(false);
    setShowSignupModal(true);
  };

  const handleSwitchToLogin = () => {
    setShowSignupModal(false);
    setShowLoginModal(true);
  };

  const NavItems = (
    <>
      <li>
        <a href="/" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
          Home
        </a>
      </li>
      <li>
        <a href="/premiumBooks" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
          Premium Books
        </a>
      </li>
      <li>
        <a href="/contact" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
          Contact
        </a>
      </li>
      <li>
        <a href="/about" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
          About
        </a>
      </li>
    </>
  );

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full z-40 dark:bg-slate-900 dark:text-white ${
          sticky
            ? "shadow-lg bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm transition-all duration-300"
            : ""
        }`}
      >
        <div className="max-w-screen-2xl mx-auto md:px-20 px-4">
          <div className="navbar">
            {/* Mobile menu */}
            <div className="navbar-start">
              <div className="dropdown">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost lg:hidden"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h8m-8 6h16"
                    />
                  </svg>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow dark:bg-slate-800 dark:text-white"
                >
                  {NavItems}
                </ul>
              </div>
              <a href="/" className="text-2xl font-bold cursor-pointer bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                MyBook
              </a>
            </div>

            {/* Desktop menu */}
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1">{NavItems}</ul>
            </div>

            {/* Right side icons */}
            <div className="navbar-end space-x-4">
              {/* Search */}
              <div className="hidden md:block">
                <label className="input input-bordered flex items-center gap-2 dark:bg-slate-800 dark:border-slate-700 dark:text-white">
                  <svg
                    className="h-[1em] opacity-50"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.3-4.3"></path>
                    </g>
                  </svg>
                  <input
                    type="search"
                    className="outline-none dark:bg-slate-800"
                    placeholder="Search books..."
                  />
                </label>
              </div>

              {/* Theme toggle */}
              <div className="tooltip tooltip-bottom" data-tip={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
                <button
                  onClick={toggleTheme}
                  className="btn btn-ghost btn-circle hover:bg-gray-100 dark:hover:bg-gray-700"
                  aria-label="Toggle dark mode"
                >
                  {theme === "light" ? (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  )}
                </button>
              </div>

              {/* Login & Signup buttons */}
              <div className="flex items-center space-x-3">
                <div className="tooltip tooltip-bottom" data-tip="Login to your account">
                  <button
                    onClick={() => setShowLoginModal(true)}
                    className="btn btn-outline btn-primary px-6 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300"
                  >
                    Login
                  </button>
                </div>
                
                <div className="tooltip tooltip-bottom" data-tip="Create new account">
                  <button
                    onClick={() => setShowSignupModal(true)}
                    className="relative group inline-flex items-center justify-center px-4 py-2 overflow-hidden font-medium text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <span className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shimmer"></span>
                    <span className="relative z-10 flex items-center font-semibold">
                      Sign Up
                      {/* <svg 
                        className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg> */}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      <Login 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)}
        onSwitchToSignup={handleSwitchToSignup}
      />

      {/* Signup Modal - You'll need to create this component */}
      <Signup 
        isOpen={showSignupModal} 
        onClose={() => setShowSignupModal(false)}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </>
  );
}

export default Navbar;