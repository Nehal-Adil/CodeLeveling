import useGlitchCycle from "../../hooks/useGlitchyCycle.jsx";
import CornerBracket from "../../components/ui/CornerBracket.jsx";
import ScrollHint from "../../components/ui/ScrollHint.jsx";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  const { display, isHard, isFinal, isGlitching } = useGlitchCycle(
    ["HARD", "INTERESTING"],
    2500,
  );

  const wordColor = isHard
    ? "text-red-400"
    : isGlitching
      ? "text-amber-400"
      : "text-cyan-400";

  const wordGlow = isHard
    ? "0 0 20px rgba(255,71,87,0.45)"
    : isGlitching
      ? "0 0 16px rgba(255,184,0,0.45)"
      : "0 0 24px rgba(0,245,255,0.45)";

  return (
    <section
      id="home"
      className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-36 min-h-full"
    >
      <p className="font-mono text-xs tracking-[4px] text-cyan-500/50 uppercase mb-6">
        // System Initialized &nbsp;·&nbsp;{" "}
        <span className="text-amber-400/70">Runtime Active</span>
      </p>

      <h1 className="font-orbitron font-black text-4xl md:text-5xl text-slate-100 leading-tight tracking-wide mb-4 capitalize">
        Master the art of
        <br />
        algorithmic thinking
      </h1>

      {/* DSA glitch box */}
      <div className="relative flex items-center gap-3 border border-cyan-500/20 bg-cyan-500/3 px-8 py-4 my-5 w-125">
        {/* Corner brackets */}
        <CornerBracket className="absolute -top-[3px] -left-[3px]" />
        <CornerBracket className="absolute -top-[3px] -right-[3px] rotate-90" />
        <CornerBracket className="absolute -bottom-[3px] -left-[3px] -rotate-90" />
        <CornerBracket className="absolute -bottom-[3px] -right-[3px] rotate-180" />

        <span className="font-orbitron font-bold text-2xl md:text-3xl text-slate-300 tracking-widest">
          DSA is&nbsp;
        </span>
        <span
          className={`font-orbitron font-black text-2xl md:text-3xl tracking-widest min-w-50 text-left transition-colors duration-150 ${wordColor}`}
          style={{ textShadow: wordGlow }}
        >
          {display}
        </span>
      </div>

      {/* Subtext */}
      <p className="font-mono text-[16px] text-slate-400/70 max-w-md leading-relaxed mb-10">
        A <span className="text-cyan-400">real-time code execution</span>{" "}
        platform built to turn your biggest blocker into your sharpest skill.
        Execute, debug, and level up — problem by problem.
      </p>

      {/* CTAs */}
      <motion.div
        className="flex items-center gap-5 flex-wrap justify-center mb-10"
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.5 }}
        variants={{
          hidden: { opacity: 0, y: -50 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        <button
          className="font-mono text-sm font-bold tracking-widest uppercase text-[#080d1a] bg-cyan-400 px-8 py-3 transition-all duration-200 hover:bg-cyan-300 cursor-crosshair"
          style={{
            clipPath:
              "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow = "0 0 32px rgba(0,245,255,0.4)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
          onClick={() => navigate("/login")}
        >
          Start Solving
        </button>

        <button
          className="font-mono text-sm tracking-widest uppercase text-slate-400 border border-slate-500/30 px-6 py-3 hover:text-slate-100 hover:border-slate-400/50 transition-all duration-200 cursor-crosshair"
          onClick={() => navigate("/problems")}
        >
          View Problems →
        </button>
      </motion.div>

      <ScrollHint />
    </section>
  );
}

export default Hero;
