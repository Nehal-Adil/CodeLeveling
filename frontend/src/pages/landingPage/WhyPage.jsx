import React from "react";

function WhyPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  // Intersection Observer: whichever point is most visible = active
  useEffect(() => {
    const observers = [];
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            setActiveIndex(i);
          }
        },
        { threshold: 0.5, root: sectionRef.current },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=JetBrains+Mono:wght@300;400;500&display=swap');
        .font-orbitron { font-family: 'Orbitron', monospace; }
        .font-mono     { font-family: 'JetBrains Mono', monospace; }
 
        .struggle-scroll::-webkit-scrollbar { width: 3px; }
        .struggle-scroll::-webkit-scrollbar-track { background: transparent; }
        .struggle-scroll::-webkit-scrollbar-thumb { background: rgba(0,245,255,0.2); border-radius: 2px; }
 
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fadeSlideUp 0.5s ease forwards; }
 
        @keyframes scanMove {
          0%   { top: 0%; }
          100% { top: 100%; }
        }
        .scan-line {
          position: absolute; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0,245,255,0.15), transparent);
          animation: scanMove 4s linear infinite;
          pointer-events: none;
        }
      `}</style>

      <section
        className="relative w-full overflow-hidden"
        style={{ backgroundColor: "#080d1a", minHeight: "100vh" }}
      >
        <div className="relative z-10 flex flex-col lg:flex-row h-screen max-h-screen">
          {/* ── LEFT: sticky header + scrollable points ─────────────────── */}
          <div className="flex flex-col w-full lg:w-1/2 h-full border-r border-cyan-500/10">
            {/* Sticky header */}
            <div className="shrink-0 px-8 pt-10 pb-6 border-b border-cyan-500/10">
              <p className="font-mono text-[10px] tracking-[3px] text-cyan-500/40 uppercase mb-3">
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
              <p className="font-mono text-xs text-slate-500 mt-2">
                Scroll to uncover each failure point
              </p>

              {/* Progress dots */}
              <div className="flex gap-2 mt-4">
                {STRUGGLE_POINTS.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      itemRefs.current[i]?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }}
                    className="w-6 h-1.5 rounded-full transition-all duration-300"
                    style={{
                      background:
                        i === activeIndex ? p.accent : "rgba(255,255,255,0.1)",
                      boxShadow:
                        i === activeIndex ? `0 0 8px ${p.accent}80` : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Scrollable points */}
            <div
              ref={sectionRef}
              className="struggle-scroll flex-1 overflow-y-auto px-8 py-6 space-y-6"
              style={{ scrollSnapType: "y mandatory" }}
            >
              {STRUGGLE_POINTS.map((point, i) => {
                const isActive = i === activeIndex;
                return (
                  <div
                    key={point.id}
                    ref={(el) => (itemRefs.current[i] = el)}
                    className="relative rounded border p-6 transition-all duration-500"
                    style={{
                      scrollSnapAlign: "start",
                      borderColor: isActive
                        ? point.accent + "40"
                        : "rgba(0,245,255,0.08)",
                      background: isActive
                        ? point.accent + "08"
                        : "rgba(0,0,0,0.2)",
                      minHeight: "160px",
                    }}
                  >
                    {/* Corner accents on active */}
                    {isActive && (
                      <>
                        <span
                          className="absolute top-[-1px] left-[-1px] w-3 h-3 border-t border-l"
                          style={{ borderColor: point.accent }}
                        />
                        <span
                          className="absolute bottom-[-1px] right-[-1px] w-3 h-3 border-b border-r"
                          style={{ borderColor: point.accent }}
                        />
                      </>
                    )}

                    <div className="flex items-start gap-4">
                      {/* Index */}
                      <span
                        className="font-orbitron font-black text-3xl leading-none shrink-0 transition-all duration-500"
                        style={{
                          color: isActive
                            ? point.accent
                            : "rgba(255,255,255,0.06)",
                        }}
                      >
                        {point.id}
                      </span>

                      <div>
                        {/* Icon + Title */}
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className="transition-colors duration-500"
                            style={{
                              color: isActive
                                ? point.accent
                                : "rgba(255,255,255,0.2)",
                            }}
                          >
                            {point.icon}
                          </span>
                          <h3
                            className="font-orbitron font-bold text-sm tracking-wide transition-colors duration-500"
                            style={{
                              color: isActive
                                ? "#e8f4ff"
                                : "rgba(255,255,255,0.25)",
                            }}
                          >
                            {point.title}
                          </h3>
                        </div>

                        {/* Description */}
                        <p
                          className="font-mono text-xs leading-relaxed transition-all duration-500"
                          style={{
                            color: isActive
                              ? "rgba(160,196,224,0.8)"
                              : "rgba(255,255,255,0.12)",
                          }}
                        >
                          {point.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Bottom padding */}
              <div className="h-24" />
            </div>
          </div>

          {/* ── RIGHT: sticky panel with browser mockup ─────────────────── */}
          <div className="hidden lg:flex w-1/2 h-full sticky top-0 items-center justify-center px-10 py-12">
            <OverwhelmPanel activeIndex={activeIndex} />
          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none z-20"
          style={{
            background: "linear-gradient(to bottom, transparent, #080d1a)",
          }}
        />
      </section>
    </>
  );
}

export default WhyPage;
