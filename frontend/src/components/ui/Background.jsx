import React from "react";

function Background() {
  return (
    <>
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,245,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.035) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      {/* Scanlines */}
      {/* <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)",
          zIndex: 1,
        }}
      /> */}
      {/* Ambient glow top-center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center top, rgba(0,245,255,0.05) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />
    </>
  );
}

export default Background;
