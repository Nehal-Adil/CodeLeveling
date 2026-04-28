import React from "react";

function DiffBadge({ diff }) {
  const map = {
    EASY: {
      color: "#22c55e",
      bg: "rgba(34,197,94,0.12)",
      border: "rgba(34,197,94,0.3)",
    },
    MEDIUM: {
      color: "#ffb800",
      bg: "rgba(255,184,0,0.12)",
      border: "rgba(255,184,0,0.3)",
    },
    HARD: {
      color: "#ff4757",
      bg: "rgba(255,71,87,0.12)",
      border: "rgba(255,71,87,0.3)",
    },
  };

  const s = map[diff] || map.EASY;
  return (
    <span
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: 1,
        textTransform: "uppercase",
        padding: "2px 8px",
        borderRadius: 2,
        color: s.color,
        background: s.bg,
        border: `1px solid ${s.border}`,
      }}
    >
      {diff}
    </span>
  );
}

export default DiffBadge;
