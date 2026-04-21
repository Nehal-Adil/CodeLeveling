const RESOURCE_CARDS = [
  { name: "GeeksForGeeks", tag: "Articles", color: "#22c55e", icon: "GFG" },
  { name: "LeetCode", tag: "Problems", color: "#f97316", icon: "LC" },
  { name: "YouTube", tag: "Videos", color: "#ef4444", icon: "YT" },
  { name: "Codeforces", tag: "Contests", color: "#3b82f6", icon: "CF" },
  { name: "HackerRank", tag: "Challenges", color: "#10b981", icon: "HR" },
  { name: "Udemy", tag: "Courses", color: "#a855f7", icon: "UD" },
  { name: "Stack Overflow", tag: "Q&A", color: "#f59e0b", icon: "SO" },
  { name: "GitHub", tag: "Repos", color: "#94a3b8", icon: "GH" },
  { name: "Medium", tag: "Blogs", color: "#6b7280", icon: "MD" },
];

function OverwhelmPanel({ activeIndex }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      {/* Browser chrome frame */}
      <div
        className="relative w-full max-w-[480px] rounded-lg overflow-hidden border border-cyan-500/20"
        style={{ background: "#0d1424" }}
      >
        {/* Browser top bar */}
        <div
          className="flex items-center gap-2 px-4 py-3 border-b border-cyan-500/10"
          style={{ background: "#0a1020" }}
        >
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
          <div
            className="flex-1 mx-3 rounded px-3 py-1 border border-cyan-500/10 font-mono text-[10px] text-cyan-500/40"
            style={{ background: "#080d1a" }}
          >
            where-do-i-even-start.com
          </div>
        </div>

        {/* Content: resource grid */}
        <div className="p-4 grid grid-cols-3 gap-2.5">
          {RESOURCE_CARDS.map((r, i) => (
            <div
              key={r.name}
              className="relative rounded border px-2.5 py-2 flex flex-col gap-1 transition-all duration-500"
              style={{
                borderColor:
                  i === activeIndex % RESOURCE_CARDS.length
                    ? r.color + "60"
                    : "rgba(0,245,255,0.08)",
                background:
                  i === activeIndex % RESOURCE_CARDS.length
                    ? r.color + "10"
                    : "rgba(0,0,0,0.2)",
                transform:
                  i === activeIndex % RESOURCE_CARDS.length
                    ? "scale(1.03)"
                    : "scale(1)",
                boxShadow:
                  i === activeIndex % RESOURCE_CARDS.length
                    ? `0 0 12px ${r.color}25`
                    : "none",
              }}
            >
              <div
                className="font-mono text-[9px] font-bold tracking-wider"
                style={{ color: r.color }}
              >
                {r.icon}
              </div>
              <div className="font-mono text-[9px] text-slate-300 leading-tight">
                {r.name}
              </div>
              <div
                className="text-[8px] font-mono px-1 rounded-sm w-fit"
                style={{ background: r.color + "20", color: r.color }}
              >
                {r.tag}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom status */}
        <div
          className="px-4 py-3 border-t border-cyan-500/10 flex items-center justify-between"
          style={{ background: "#0a1020" }}
        >
          <span className="font-mono text-[9px] text-slate-500">
            9 platforms · 200+ hours of content
          </span>
          <span className="font-mono text-[9px] text-red-400 animate-pulse">
            ● Overwhelmed
          </span>
        </div>
      </div>

      {/* Caption */}
      <p className="font-mono text-[11px] tracking-widest text-slate-500 mt-5 text-center uppercase">
        Every expert was once a beginner
      </p>

      {/* Ambient glow behind panel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,245,255,0.03) 0%, transparent 70%)",
          zIndex: -1,
        }}
      />
    </div>
  );
}

export default OverwhelmPanel;
