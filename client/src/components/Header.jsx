import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const profileMenuRef = useRef(null);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [profileMenuRef]);

  const logoutHandler = () => {
    setIsProfileMenuOpen(false);
    setIsMobileMenuOpen(false);
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-slate-950 text-white shadow-sm"
        : "text-slate-600 hover:bg-white hover:text-slate-950 hover:shadow-sm"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/82 shadow-sm backdrop-blur-xl">
      <nav className="w-[90%] max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link
                to="/"
                className="flex items-center gap-2.5 text-xl font-black tracking-tight text-slate-950"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-slate-950 to-blue-700 text-sm font-black text-white shadow-lg shadow-blue-900/20">
                  SR
                </span>
                <span>SmartResume</span>
              </Link>
            </div>
            {/* Desktop Navigation Links */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {userInfo ? (
                  <>
                    <NavLink to="/analyze" className={navLinkClass}>
                      Analyze
                    </NavLink>
                    <NavLink to="/customize" className={navLinkClass}>
                      Customize
                    </NavLink>
                  </>
                ) : null}
              </div>
            </div>
          </div>

          {/* Right side of Navbar */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              {userInfo ? (
                <div className="ml-3 relative" ref={profileMenuRef}>
                  <div>
                    <button
                      onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                      className="max-w-xs rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <span className="sr-only">Open user menu</span>
                      {/* User Avatar Initial */}
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-teal-600 font-bold text-white">
                        {userInfo.name.charAt(0).toUpperCase()}
                      </div>
                    </button>
                  </div>
                  {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-lg bg-white py-1 shadow-xl ring-1 ring-slate-200 focus:outline-none">
                      <Link
                        to="/profile"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                      >
                        Your Profile
                      </Link>
                      <button
                        onClick={logoutHandler}
                        className="w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                // Links for LOGGED OUT users
                <div className="flex items-center space-x-2">
                  <NavLink to="/login" className={navLinkClass}>
                    Login
                  </NavLink>
                  <Link
                    to="/register"
                    className="btn-primary rounded-lg px-4 py-2 text-sm font-semibold"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Hamburger Menu Button (for mobile) */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="space-y-1 border-t border-slate-200 px-2 pb-3 pt-2 sm:px-3">
          {userInfo ? (
            <>
              <Link
                to="/analyze"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-700 hover:bg-slate-100 block px-3 py-2 rounded-md text-base font-medium"
              >
                Analyze
              </Link>
              <Link
                to="/customize"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-700 hover:bg-slate-100 block px-3 py-2 rounded-md text-base font-medium"
              >
                Customize
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-700 hover:bg-slate-100 block px-3 py-2 rounded-md text-base font-medium"
              >
                Profile
              </Link>
              <button
                onClick={logoutHandler}
                className="w-full text-left text-red-600 hover:bg-red-50 block px-3 py-2 rounded-md text-base font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-700 hover:bg-slate-100 block px-3 py-2 rounded-md text-base font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-700 hover:bg-slate-100 block px-3 py-2 rounded-md text-base font-medium"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
