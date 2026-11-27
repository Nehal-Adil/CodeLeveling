import React, { useState } from "react";
import { motion } from "motion/react";
import { SquaresExclude } from "lucide-react";
import { image_6 } from "../../assets/assets";

const STRUGGLE_POINTS = [
  {
    id: "01",
    title: "No Structured Path",
    desc: "You open YouTube, get 47 tabs of tutorials, watch 3 of them, and end up more confused than when you started. There's no map — just wilderness.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    accent: "#ff4757",
  },
  {
    id: "02",
    title: "Zero Progress Tracking",
    desc: "You solve a problem, close the tab, and tomorrow you can't remember if you did it or how. Nothing sticks. No feedback loop, no growth signal.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    accent: "#ffb800",
  },
  {
    id: "03",
    title: "Insufficient Practice",
    desc: "Reading solutions ≠ writing code. Most beginners watch, nod, then freeze at a blank editor. Passive learning doesn't build muscle memory.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    accent: "#00f5ff",
  },
  {
    id: "04",
    title: "Resource Overload",
    desc: "GeeksForGeeks, LeetCode, HackerRank, Codeforces, YouTube, Udemy... Where do you even begin? Paradox of choice kills momentum before you write line one.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    accent: "#a78bfa",
  },
  {
    id: "05",
    title: "No Real Feedback",
    desc: "You think your solution is good. But is it O(n) or O(n²)? Is it readable? Will it pass edge cases? Without execution and feedback, you're flying blind.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    accent: "#34d399",
  },
];

function Struggle() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="min-h-screen w-full flex">
      {/* LEFT SIDE: STRUGGLE POINTS */}
      <motion.div
        className="flex flex-col w-full lg:w-1/2 h-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        variants={{
          hidden: { opacity: 0, x: -50 },
          visible: { opacity: 1, x: 0 },
        }}
      >
        {/* Sticky header */}
        <div className="shrink-0 px-8 pt-10 pb-6 border-b border-cyan-500/10">
          <p className="font-mono text-xs tracking-[3px] text-cyan-500/40 uppercase mb-3">
            // Diagnosis
          </p>
          <h2 className="font-orbitron font-black text-2xl md:text-3xl text-slate-100 leading-tight">
            Why beginners{" "}
            <span
              className="text-red-400"
              style={{ textShadow: "0 0 20px rgba(255,71,87,0.4)" }}
            >
              struggle
            </span>
            ?
          </h2>
          <p className="my-5 text-sm font-medium text-slate-300 w-[90%]">
            Learning Data Structures and Algorithms isn't just about coding;
            it's about re-wiring how your brain solves problems.
          </p>
        </div>

        {/* Vertical carousel */}

        <div className="mt-3 carousel carousel-vertical w-[90%] h-72 rounded-box bg-[#0B0F1C] shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] mx-10 border border-white/5">
          {STRUGGLE_POINTS.map((point, index) => {
            return (
              <div
                key={point.id}
                className="carousel-item flex h-full w-full items-start justify-start p-8 relative"
                style={{
                  backgroundImage: `linear-gradient(160deg, ${point.accent}15 0%, #0B0F1C 100%)`,
                }}
              >
                <div className="mr-8">
                  <span className="font-orbitron font-black text-7xl leading-none text-gray-100 opacity-20 transition-all duration-500">
                    {point.id}
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-3">
                    <span style={{ color: point.accent }}>{point.icon}</span>
                    <h3 className="font-orbitron font-bold text-xl tracking-widest text-gray-100 uppercase">
                      {point.title}
                    </h3>
                  </div>

                  <p className="font-mono text-sm leading-relaxed text-gray-400 max-w-md">
                    {point.desc}
                  </p>

                  {/* Absolute Scroll Indicator */}
                  <div className="absolute bottom-20 right-40 animate-bounce text-md font-bold text-primary-300 opacity-50">
                    SCROLL ↓
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <h2 className="font-jetbrains-mono m-20 font-black text-xl md:text-2xl text-slate-100 leading-tight w-[80%]">
          And Don't Forget...
          <span
            className="text-red-400"
            style={{ textShadow: "0 0 20px rgba(255,71,87,0.4)" }}
          >
            Every expert was a beginner once.
          </span>
        </h2>
      </motion.div>

      {/* RIGHT SIDE */}
      <motion.div
        className="hidden lg:flex w-1/2 h-full items-center justify-center p-12 mt-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        variants={{
          hidden: { opacity: 0, x: 100 },
          visible: { opacity: 1, x: 0 },
        }}
      >
        <img
          src={image_6}
          alt="image1"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Bottom fade */}
      {/* <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none z-20"
        style={{
          background: "linear-gradient(to bottom, transparent, #080d1a)",
        }}
      /> */}
    </section>
  );
}

export default Struggle;
