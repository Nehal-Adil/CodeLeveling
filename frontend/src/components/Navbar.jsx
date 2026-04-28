import React from "react";
import { User, Code, LogOut } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { Link, NavLink } from "react-router-dom";
import { LogoutButton } from "./index";
import { logo_1 } from "../assets/assets";

function Navbar() {
  const { authUser } = useAuthStore();

  const NAV_LINKS = [
    { name: "Home", path: "/" },
    { name: "Problems", path: "/home" },
    { name: "Features", path: "/#features" },
    { name: "Contact Us", path: "/contactus" },
  ];

  console.log("AUTH_USER: ", authUser);

  return (
    <nav className="sticky top-0 z-50 w-full py-5">
      <div className="flex w-full justify-between max-w-[90%] mx-auto bg-black/15 shadow-lg shadow-neutral-600/5 backdrop-blur-lg border border-gray-200/10 p-4 rounded-2xl">
        {/* LOGO */}
        <div
          className="font-orbitron font-black text-xl tracking-widest text-cyan-400"
          style={{ textShadow: "0 0 20px rgba(0,245,255,0.35)" }}
        >
          <Link to="/problems" className="flex items-center">
            <img
              src={logo_1}
              className="w-20 h-16 rounded-full bg-black/30 backdrop-blur-md"
            />
            {/* <h1 className="ml-2">
              CODE<span className="text-amber-400">//</span>LEVELING
            </h1> */}
          </Link>
        </div>

        {/* NAV LINKS */}
        <div className="flex items-center gap-8 text-lg text-cyan-400 rounded-3xl px-6 py-2 bg-gray-800">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.name === "Home"}
              className={({ isActive }) =>
                `transition duration-300 hover:text-cyan-300 ${isActive ? "text-cyan-300" : "text-cyan-400"}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* USER PROFILE */}
        <div className="flex items-center gap-8">
          <div className="dropdown dropdown-end">
            <label
              tabIndex={0}
              className="btn btn-ghost btn-circle avatar flex flex-row "
            >
              <div className="w-10 rounded-full ">
                <img
                  src={
                    authUser?.image ||
                    "https://ui-avatars.com/api/?name=John+Doe"
                  }
                  alt="User Avatar"
                  className="object-cover"
                />
              </div>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52 space-y-3"
            >
              {/* Admin Option */}

              {/* Common Options */}
              <li>
                <p className="text-base font-semibold">{authUser?.name}</p>
                <hr className="border-gray-200/10" />
              </li>
              <li>
                <Link
                  to="/profile"
                  className="hover:bg-primary hover:text-white text-base font-semibold"
                >
                  <User className="w-4 h-4 mr-2" />
                  My Profile
                </Link>
              </li>
              {authUser?.role === "ADMIN" && (
                <li>
                  <Link
                    to="/add-problem"
                    className="hover:bg-primary hover:text-white text-base font-semibold"
                  >
                    <Code className="w-4 h-4 mr-1" />
                    Add Problem
                  </Link>
                </li>
              )}
              <li>
                <LogoutButton className="hover:bg-primary hover:text-white">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </LogoutButton>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
