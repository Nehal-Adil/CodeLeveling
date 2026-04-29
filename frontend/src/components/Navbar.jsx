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
      <div className="flex w-full justify-between max-w-[90%] mx-auto bg-black/15 shadow-lg shadow-neutral-600/5 backdrop-blur-lg border border-gray-200/10 p-3 rounded-2xl">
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
        <div className="flex items-center gap-6 px-6 text-lg bg-[rgba(0,245,255,0.04)] rounded-2xl">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.name === "Home"}
              className={({ isActive }) =>
                `transition duration-300 hover:text-cyan-300 ${isActive ? "text-cyan-300 font-black" : "text-cyan-400"}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* USER PROFILE */}
        <div className="flex items-center gap-6">
          <div className="dropdown dropdown-end group">
            {/* The Avatar Trigger */}
            <label
              tabIndex={0}
              className="btn btn-ghost btn-circle avatar border border-cyan-400/20 hover:border-cyan-400/60 transition-all duration-300 bg-cyan-400/5 shadow-[0_0_15px_rgba(0,245,255,0.1)]"
            >
              <div className="w-10 rounded-full p-0.5 bg-linear-to-tr from-cyan-400 to-amber-400">
                <img
                  src={
                    authUser?.image ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(authUser?.name || "User")}&background=0D1424&color=00f5ff&bold=true`
                  }
                  alt="User Avatar"
                  className="rounded-full object-cover bg-gray-900"
                />
              </div>
            </label>

            {/* The Menu Content */}
            <ul
              tabIndex={0}
              className="menu dropdown-content mt-4 z-50 p-1 shadow-2xl bg-[#0D1424] border border-cyan-400/20 rounded-none w-56 jbm"
              style={{
                boxShadow:
                  "0 10px 40px -10px rgba(0,0,0,0.7), 0 0 20px rgba(0,245,255,0.05)",
              }}
            >
              {/* User Header */}
              <li className="px-4 py-3 border-b border-cyan-400/10 mb-1">
                <p className="text-[10px] uppercase tracking-widest text-cyan-400/50 mb-1 p-0">
                  Authorized User
                </p>
                <p className="text-sm font-bold text-white p-0 orf tracking-tight">
                  {authUser?.name}
                </p>
              </li>

              {/* Navigation Options */}
              <li>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 px-4 py-3 text-xs text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-400 transition-colors rounded-none group/item"
                >
                  <User className="w-4 h-4 transition-transform group-hover/item:scale-110" />
                  <span>My Profile</span>
                </Link>
              </li>

              {authUser?.role === "ADMIN" && (
                <li>
                  <Link
                    to="/add-problem"
                    className="flex items-center gap-3 px-4 py-3 text-xs text-slate-300 hover:bg-amber-400/10 hover:text-amber-400 transition-colors rounded-none group/item"
                  >
                    <Code className="w-4 h-4 transition-transform group-hover/item:scale-110" />
                    <span>Add Problem</span>
                  </Link>
                </li>
              )}

              {/* Divider Accent */}
              <div className="h-px bg-linear-to-r from-transparent via-cyan-400/20 to-transparent my-1 mx-2" />

              {/* Logout Option */}
              <li>
                <LogoutButton className="flex items-center gap-3 px-4 py-3 text-xs text-poppy/70 hover:bg-poppy/10 hover:text-poppy transition-colors rounded-none w-full text-left">
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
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
