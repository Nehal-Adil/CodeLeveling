const TAGS = [
  { label: "Arrays", active: true },
  { label: "Trees", active: false },
  { label: "Graphs", active: false },
  { label: "Dynamic Prog", active: true },
  { label: "Backtracking", active: false },
  { label: "Heaps", active: false },
  { label: "Strings", active: false },
];

function TagStrip() {
  return (
    <div className="relative z-10 flex flex-wrap justify-center gap-2 px-8 pb-6">
      {TAGS.map((tag) => (
        <span
          key={tag.label}
          className={`font-mono text-[10px] tracking-widest uppercase px-3 py-1 border transition-colors duration-200 cursor-crosshair
            ${
              tag.active
                ? "border-amber-400/40 text-amber-400/80 hover:border-amber-400 hover:text-amber-400"
                : "border-cyan-500/15 text-cyan-500/40 hover:border-cyan-500/40 hover:text-cyan-500/60"
            }`}
        >
          {tag.label}
        </span>
      ))}
    </div>
  );
}

export default TagStrip;
