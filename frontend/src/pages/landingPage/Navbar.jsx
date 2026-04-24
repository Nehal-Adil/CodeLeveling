import { MoonIcon, SunIcon } from "lucide-react";
import React from "react";
import Link from "../../components/Link";

function Navbar({ isTopOfPage, selectedPage, setSelectePage }) {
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
        CODE<span className="text-amber-400">//</span>LEVELING
      </div>

      <div className="flex items-center gap-8 text-lg text-cyan-400 rounded-3xl px-6 py-2 bg-gray-800">
        <Link
          page="Home"
          selectedPage={selectedPage}
          setSelectedPage={setSelectePage}
        />
        <Link
          page="Problems"
          selectedPage={selectedPage}
          setSelectedPage={setSelectePage}
        />
        <Link
          page="Features"
          selectedPage={selectedPage}
          setSelectedPage={setSelectePage}
        />
        <Link
          page="Contact Us"
          selectedPage={selectedPage}
          setSelectedPage={setSelectePage}
        />
      </div>

      <div className="flex items-center gap-4">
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
