import { MoonIcon, SunIcon, User } from "lucide-react";
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

function Navbar({ isTopOfPage }) {
  const navigate = useNavigate();

  const { authUser } = useAuthStore();

  const NAV_LINKS = [
    { name: "Home", path: "/" },
    { name: "Problems", path: "/home" },
    { name: "Features", path: "/#features" },
    { name: "Contact Us", path: "/contactus" },
  ];

  const navStyles = isTopOfPage
    ? "bg-transparent py-6"
    : "bg-black/60 backdrop-blur-md py-4 shadow-lg border-b border-cyan-500/20";

  return (
    <nav
      className={`${navStyles} fixed top-0 w-full z-50 flex items-center justify-between px-8`}
    >
      <div
        className="font-orbitron font-black text-xl tracking-widest text-cyan-400"
        style={{ textShadow: "0 0 20px rgba(0,245,255,0.35)" }}
      >
        <a href="#home" onClick={() => navigate("/")}>
          CODE<span className="text-amber-400">//</span>LEVELING
        </a>
      </div>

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

      <div className="flex items-center gap-4">
        <label className="swap swap-rotate">
          {/* this hidden checkbox controls the state */}
          <input type="checkbox" />

          <SunIcon className="swap-on w-7 h-7 text-cyan-500" />

          {/* moon icon */}
          <MoonIcon className="swap-off w-7 h-7 text-cyan-500" />
        </label>

        {authUser ? (
          <div>
            <User className="w-7 h-7 text-cyan-500" />
          </div>
        ) : (
          <button
            className="relative font-mono text-sm tracking-widest uppercase text-cyan-400 border border-cyan-500/50 px-5 py-2 bg-transparent hover:bg-cyan-500/8 hover:border-cyan-400 transition-all duration-200 cursor-crosshair"
            style={{ boxShadow: "0 0 0 0 transparent" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 16px rgba(0,245,255,0.15)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            onClick={() => navigate("/login")}
          >
            {/* Corner accents */}
            <span className="absolute top-[-2px] left-[-2px] w-2 h-2 border-t border-l border-cyan-400" />
            <span className="absolute bottom-[-2px] right-[-2px] w-2 h-2 border-b border-r border-cyan-400" />
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
