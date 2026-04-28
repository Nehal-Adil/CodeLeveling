import React from "react";

function StatCard({ value, label, accent = "#00f5ff" }) {
  return (
    <div
      style={{
        flex: 1,
        textAlign: "center",
        padding: "10px 8px",
        borderRadius: 3,
        background: "rgba(0,0,0,0.25)",
        border: "1px solid rgba(0,245,255,0.08)",
      }}
    >
      <div
        className="orf"
        style={{ fontSize: 20, fontWeight: 900, color: accent, lineHeight: 1 }}
      >
        {value}
      </div>
      <div
        className="jbm"
        style={{
          fontSize: 9,
          color: "rgba(160,196,224,0.4)",
          marginTop: 4,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default StatCard;
