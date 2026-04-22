import { MoonIcon, SunIcon } from "lucide-react";
import React from "react";

function Navbar() {
  return (
    <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b-4 border-cyan-500/10">
      <div
        className="font-orbitron font-black text-xl tracking-widest text-cyan-400"
        style={{ textShadow: "0 0 20px rgba(0,245,255,0.35)" }}
      >
        CODE<span className="text-amber-400">//</span>LEVELING
      </div>

      <div className="flex items-center gap-4">
        {/* <div className="hidden sm:flex items-center gap-2 text-[10px] tracking-widest text-cyan-500/60 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Judge-0 Online
        </div> */}

        <label className="swap swap-rotate">
          {/* this hidden checkbox controls the state */}
          <input type="checkbox" />

          <SunIcon className="swap-on w-7 h-7 text-cyan-500" />

          {/* moon icon */}
          <MoonIcon className="swap-off w-7 h-7 text-cyan-500" />
        </label>

        <button
          className="relative font-mono text-sm tracking-widest uppercase text-cyan-400 border border-cyan-500/50 px-5 py-2 bg-transparent hover:bg-cyan-500/8 hover:border-cyan-400 transition-all duration-200 cursor-crosshair"
          style={{ boxShadow: "0 0 0 0 transparent" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow = "0 0 16px rgba(0,245,255,0.15)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          {/* Corner accents */}
          <span className="absolute top-[-2px] left-[-2px] w-2 h-2 border-t border-l border-cyan-400" />
          <span className="absolute bottom-[-2px] right-[-2px] w-2 h-2 border-b border-r border-cyan-400" />
          Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
