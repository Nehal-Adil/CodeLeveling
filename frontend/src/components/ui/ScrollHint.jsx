function ScrollHint() {
  return (
    <div className="relative z-10 flex flex-col items-center gap-2 pb-8 animate-bounce-slow">
      <span className="font-mono text-[10px] tracking-[3px] uppercase text-cyan-500/40">
        Level Up
      </span>
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        className="text-cyan-500/40"
      >
        <path
          d="M1 4 L7 10 L13 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default ScrollHint;
