import { useEffect, useRef, useState } from "react";

function TimelineSpine({ count }) {
  const spineRef = useRef(null);
  const [fillPercent, setFillPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!spineRef.current) return;

      // 1. Get the spine's position relative to the viewport
      const rect = spineRef.current.getBoundingClientRect();
      // console.log("RECT: ", rect);
      const windowH = window.innerHeight;

      // 2. Calculate how much of the spine is "visible" or "passed"
      // If rect.top is 0, the top of the spine is at the top of the screen.
      // We want the fill to increase as the spine moves UP (negative rect.top)
      const scrolledPastTop = windowH - rect.top;
      const totalHeight = rect.height;

      // 3. Convert to percentage (0 to 100)
      const percent = Math.min(
        100,
        Math.max(0, (scrolledPastTop / totalHeight) * 100),
      );

      //   console.table(windowH, scrolledPastTop, totalHeight);
      //   console.log("Percent: ", percent);

      setFillPercent(percent);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={spineRef}
      className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px"
      style={{ background: "rgba(0,245,255,0.08)" }}
    >
      {/* Filled portion */}
      <div
        className="absolute top-0 left-0 right-0 transition-all duration-300"
        style={{
          height: fillPercent + "%",
          background:
            "linear-gradient(to bottom, #00f5ff, #ffb800, #a78bfa, #ff4757)",
          boxShadow: "0 0 8px rgba(0,245,255,0.4)",
        }}
      />
    </div>
  );
}

export default TimelineSpine;
