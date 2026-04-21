function CornerBracket({ className = "" }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" className={className}>
      <path
        d="M1 12 L1 1 L12 1"
        fill="none"
        stroke="rgba(0,245,255,0.4)"
        strokeWidth="1.5"
      />
      <circle cx="1" cy="1" r="1.5" fill="rgba(0,245,255,0.5)" />
    </svg>
  );
}

export default CornerBracket;
