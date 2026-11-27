import React from "react";

function TagPill({ label }) {
  return (
    <span className="font-jetbrains-mono text-xs px-2 py-0.5 rounded-sm border border-[rgba(0,245,255,0.2)] text-[rgba(0,245,255,0.6)] bg-[rgba(0,245,255,0.04)] whitespace-nowrap">
      {label}
    </span>
  );
}

export default TagPill;
