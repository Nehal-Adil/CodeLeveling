import { useEffect, useRef } from "react";

function CrosshairCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
        cursorRef.current.style.opacity = "1";
      }
    };
    const leave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-999 opacity-0 transition-opacity duration-200"
      style={{ transform: "translate(-50%, -50%)" }}
    >
      {/* Horizontal line */}
      <div
        className="absolute left-0 top-1/2 w-7 h-px bg-cyan-400 opacity-80"
        style={{ transform: "translateY(-50%)" }}
      />
      {/* Vertical line */}
      <div
        className="absolute top-0 left-1/2 h-7 w-px bg-cyan-400 opacity-80"
        style={{ transform: "translateX(-50%)" }}
      />
      {/* Center dot */}
      <div
        className="absolute top-1/2 left-1/2 w-1 h-1 bg-cyan-400 rounded-full"
        style={{ transform: "translate(-50%, -50%)" }}
      />
    </div>
  );
}

export default CrosshairCursor;
