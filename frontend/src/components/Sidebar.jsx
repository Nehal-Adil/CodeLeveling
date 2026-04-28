import { Bookmark, BookOpen, LayoutGrid, Trophy, User } from "lucide-react";
import React from "react";
import StatCard from "./ui/StatCard";

const NAV_ITEMS = [
  { icon: <LayoutGrid size={13} />, label: "Problems", active: true },
  { icon: <BookOpen size={13} />, label: "My Paths", active: false },
  { icon: <Trophy size={13} />, label: "Leaderboard", active: false },
  { icon: <Bookmark size={13} />, label: "Playlists", active: false },
];

function Sidebar({
  authUser,
  topicFilter,
  setTopicFilter,
  diffFilter,
  setDiffFilter,
  allTags,
  solved,
  attempted,
  total,
}) {
  const TOPICS = ["ALL", ...allTags];
  const DIFFS = ["ALL", "EASY", "MEDIUM", "HARD"];

  return (
    <aside className="w-50 h-screen flex flex-col shrink-0 border-r border-[rgba(0,245,255,0.08)] bg-black/20">
      {/* Logo */}
      <div className="border-b border-[rgba(0,245,255,0.08)] pt-4 pl-3 pb-2.5">
        <div
          className="orf text-sm font-black text-cyan-400 tracking-[1px]"
          style={{ textShadow: "0 0 16px rgba(0,245,255,0.3)" }}
        >
          CODE<span style={{ color: "#ffb800" }}>//</span>NEXUS
        </div>
        <div className="flex items-center gap-1.5 mt-1.5">
          <div className="cp-pulse w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span className="jbm text-[9px] text-cyan-400/60 tracking-[1px] uppercase">
            Judge-0 Online
          </span>
        </div>
      </div>

      {/* Nav */}
      <div style={{ padding: "12px 0" }}>
        {NAV_ITEMS.map((item) => (
          <div
            key={item.label}
            className={`cp-nav-item flex items-center gap-2 px-4 py-2 cursor-pointer font-jetbrains-mono text-xs ${item.active ? "active" : ""} ${item.active ? "text-cyan-400" : "text-cyan-400/50"}`}
          >
            {item.icon} {item.label}
          </div>
        ))}
      </div>

      {/* Your Progress */}
      {/* <div
        style={{
          padding: "12px 12px 0",
          borderTop: "1px solid rgba(0,245,255,0.06)",
        }}
      >
        <div className="jbm text-[10px] text-cyan-400/50 tracking-[3px] uppercase mb-2">
          Your Progress
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <StatCard value={solved} label="Solved" accent="#00f5ff" />
          <StatCard value={attempted} label="Tried" accent="#ffb800" />
        </div>
        <div style={{ marginTop: 6 }}>
          <StatCard
            value={total - solved}
            label="Remaining"
            accent="rgba(160,196,224,0.3)"
          />
        </div>

        
        <div style={{ marginTop: 12 }}>
          <div
            style={{
              height: 3,
              borderRadius: 2,
              background: "rgba(0,245,255,0.08)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 2,
                background: "linear-gradient(90deg, #00f5ff, #ffb800)",
                width: `${total > 0 ? (solved / total) * 100 : 0}%`,
                transition: "width 0.5s ease",
                boxShadow: "0 0 8px rgba(0,245,255,0.4)",
              }}
            />
          </div>
          <div
            className="jbm"
            style={{
              fontSize: 9,
              color: "rgba(0,245,255,0.3)",
              marginTop: 4,
              letterSpacing: 1,
            }}
          >
            {total > 0 ? Math.round((solved / total) * 100) : 0}% complete
          </div>
        </div>
      </div> */}

      <div
        style={{
          height: 1,
          background: "rgba(0,245,255,0.06)",
          margin: "14px 12px",
        }}
      />

      <div className="cp-scroll flex-1 overflow-y-auto px-3">
        {/* Difficulty filter */}
        <div className="jbm text-[10px] text-[rgba(0,245,255,0.45)] uppercase tracking-[3px] mb-2">
          Difficulty
        </div>
        {DIFFS.map((d) => {
          const c =
            d === "EASY"
              ? "#22c55e"
              : d === "MEDIUM"
                ? "#ffb800"
                : d === "HARD"
                  ? "#ff4757"
                  : "rgba(160,196,224,0.45)";
          return (
            <div
              key={d}
              className={`cp-filter ${diffFilter === d ? "active" : ""} font-jetbrains-mono text-xs capitalize rounded-sm px-3 py-1 mb-0.5 cursor-pointer`}
              onClick={() => setDiffFilter(d)}
              style={{
                color: diffFilter === d ? c : "rgba(160,196,224,0.45)",
                borderLeft:
                  diffFilter === d ? `2px solid ${c}` : "2px solid transparent",
              }}
            >
              {d === "ALL" ? "All Levels" : d}
            </div>
          );
        })}

        <div
          style={{
            height: 1,
            background: "rgba(0,245,255,0.06)",
            margin: "14px 12px",
          }}
        />

        {/* Topics filter */}
        <div className="jbm text-[10px] text-[rgba(0,245,255,0.45)] uppercase tracking-[3px] mb-2">
          Topics
        </div>
        {TOPICS.map((t) => (
          <div
            key={t}
            className={`cp-filter ${topicFilter === t ? "active" : ""} font-jetbrains-mono text-xs capitalize rounded-sm px-3 py-1 mb-0.5 cursor-pointer`}
            onClick={() => setTopicFilter(t)}
            style={{
              color: topicFilter === t ? "#00f5ff" : "rgba(160,196,224,0.45)",
              borderLeft:
                topicFilter === t
                  ? "2px solid #00f5ff"
                  : "2px solid transparent",
            }}
          >
            {t === "ALL" ? "All Topics" : t}
          </div>
        ))}

        <div
          style={{
            height: 1,
            background: "rgba(0,245,255,0.06)",
            margin: "10px 0",
          }}
        />
      </div>

      {/* User strip */}
      {authUser && (
        <div
          style={{
            padding: "12px 16px",
            borderTop: "1px solid rgba(0,245,255,0.08)",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "rgba(0,245,255,0.1)",
              border: "1px solid rgba(0,245,255,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <User size={12} color="rgba(0,245,255,0.7)" />
          </div>
          <div>
            <div
              className="jbm"
              style={{ fontSize: 10, color: "#e8f4ff", letterSpacing: 1 }}
            >
              {authUser.name || authUser.email?.split("@")[0]}
            </div>
            <div
              className="jbm"
              style={{
                fontSize: 8,
                color: "rgba(0,245,255,0.35)",
                letterSpacing: 1,
              }}
            >
              {authUser.role?.toLowerCase()}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
