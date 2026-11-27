import useInView from "../../hooks/useInView";

function MonthCard({ month, index }) {
  const [ref, inView] = useInView(0.2);
  const isLeft = month.side === "left";

  return (
    <div
      ref={ref}
      className={`flex w-full items-start gap-0 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
    >
      {/* Card */}
      <div
        className="w-[46%] transition-all duration-700"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView
            ? "translateX(0) translateY(0)"
            : isLeft
              ? "translateX(-40px) translateY(10px)"
              : "translateX(40px) translateY(10px)",
          transitionDelay: `${index * 80}ms`,
        }}
      >
        <div
          className="relative rounded-sm border p-6 group transition-all duration-300 hover:scale-[1.01]"
          style={{
            borderColor: inView ? month.accent + "35" : "rgba(0,245,255,0.06)",
            background: "rgba(8,13,26,0.9)",
            boxShadow: inView ? `0 0 32px ${month.accent}08` : "none",
          }}
        >
          {/* Corner accents */}
          <span
            className="absolute top-[-1px] left-[-1px] w-3 h-3 border-t border-l transition-colors duration-500"
            style={{ borderColor: month.accent + "70" }}
          />
          <span
            className="absolute bottom-[-1px] right-[-1px] w-3 h-3 border-b border-r transition-colors duration-500"
            style={{ borderColor: month.accent + "70" }}
          />

          {/* Header row */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="font-mono text-sm tracking-[3px] uppercase"
                  style={{ color: month.accent + "80" }}
                >
                  {month.label}
                </span>
                <span
                  className="font-mono text-xs px-2 py-0.5 rounded-sm tracking-widest"
                  style={{
                    background: month.tagColor + "18",
                    color: month.tagColor,
                  }}
                >
                  {month.tag}
                </span>
              </div>
              <h3 className="font-orbitron font-bold text-lg text-slate-100 tracking-wide">
                {month.title}
              </h3>
            </div>
            <span
              className="font-orbitron font-black text-2xl"
              style={{ color: month.accent + "20" }}
            >
              {month.id}
            </span>
          </div>

          {/* Desc */}
          <p className="font-mono text-sm text-slate-300 leading-relaxed mb-4">
            {month.desc}
          </p>

          {/* Topics */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {month.topics.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] tracking-wider px-2 py-1 border rounded-sm"
                style={{
                  borderColor: month.accent + "25",
                  color: month.accent + "90",
                  background: month.accent + "08",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div
            className="flex items-center justify-between pt-3 border-t"
            style={{ borderColor: "rgba(0,245,255,0.06)" }}
          >
            <span className="font-mono text-xs text-slate-600">
              <span style={{ color: month.accent }}>{month.problems}</span>{" "}
              problems
            </span>
            <button
              className="font-mono text-[10px] tracking-widest uppercase transition-colors duration-200"
              style={{ color: month.accent + "70" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = month.accent)}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = month.accent + "70")
              }
            >
              Start Path →
            </button>
          </div>
        </div>
      </div>

      {/* Center spine spacer */}
      <div className="w-[8%]" />

      {/* Empty side */}
      <div className="w-[46%]" />
    </div>
  );
}

export default MonthCard;
