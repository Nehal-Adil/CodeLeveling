import React from "react";
import useInView from "../../hooks/useInView";
import TimelineSpine from "../../components/ui/TimelineSpine";
import MonthCard from "../../components/ui/MonthCard";

const MONTHS = [
  {
    id: "01",
    label: "Month 1",
    title: "Build the Foundation",
    accent: "#00f5ff",
    side: "left",
    topics: ["Arrays & Strings", "Hashmaps", "Two Pointers", "Sliding Window"],
    problems: 28,
    tag: "BEGINNER",
    tagColor: "#22c55e",
    desc: "Get comfortable with the building blocks. Every hard problem you'll ever solve is just these basics, stacked cleverly.",
  },
  {
    id: "02",
    label: "Month 2",
    title: "Think Recursively",
    accent: "#ffb800",
    side: "right",
    topics: ["Recursion", "Binary Search", "Stacks & Queues", "Linked Lists"],
    problems: 34,
    tag: "INTERMEDIATE",
    tagColor: "#f97316",
    desc: "Learn to break problems into smaller versions of themselves. Binary search alone unlocks ~15% of interview questions.",
  },
  {
    id: "03",
    label: "Month 3",
    title: "Navigate the Graph",
    accent: "#a78bfa",
    side: "left",
    topics: ["Trees & BST", "BFS / DFS", "Graphs", "Backtracking"],
    problems: 42,
    tag: "INTERMEDIATE",
    tagColor: "#f97316",
    desc: "Trees and graphs feel abstract until they click. Once they do, you'll see them everywhere — from filesystems to Google Maps.",
  },
  {
    id: "04",
    label: "Month 4",
    title: "Optimize Everything",
    accent: "#ff4757",
    side: "right",
    topics: ["Dynamic Programming", "Greedy", "Heaps", "Tries"],
    problems: 38,
    tag: "ADVANCED",
    tagColor: "#ef4444",
    desc: "DP is where most people quit. Don't. It's just memoization + a recurrence. Crack this and you're interview-ready.",
  },
];

function LearningPath() {
  const [headerRef, headerInView] = useInView(0.3);

  return (
    <section className="relative w-full overflow-hidden px-6 pb-6">
      {/* HEADER */}
      <div
        ref={headerRef}
        className="text-center mb-3 transition-all duration-700 "
        style={{
          opacity: headerInView ? 1 : 0,
          transform: headerInView ? "translateY(0)" : "translateY(24px)",
        }}
      >
        <p className="font-mono text-xs tracking-[4px] text-cyan-500/40 uppercase mb-4">
          // Learning Path
        </p>
        <h2 className="font-orbitron font-black text-3xl md:text-4xl text-slate-100 mb-4 leading-tight">
          It won't happen in a day,
          <br />
          <span
            className="text-cyan-400"
            style={{ textShadow: "0 0 24px rgba(0,245,255,0.4)" }}
          >
            but it will happen one day.
          </span>
        </h2>

        <p className="font-mono text-sm text-slate-500 max-w-lg mx-auto leading-relaxed">
          A structured 4-month path from zero to interview-ready. One month. One
          focus. Real progress.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative mt-10">
        <TimelineSpine count={MONTHS.length} />

        <div className="flex flex-col gap-16 pb-8">
          {MONTHS.map((month, i) => (
            <MonthCard key={month.id} month={month} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LearningPath;
