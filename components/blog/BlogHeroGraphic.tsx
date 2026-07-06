const PALETTE = [
  { a: "#2454ff", b: "#0a0c10" },
  { a: "#ffd100", b: "#0a0c10" },
  { a: "#ff3b30", b: "#0a0c10" },
  { a: "#2454ff", b: "#ffd100" },
];

function hashSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export default function BlogHeroGraphic({
  seed,
  className = "",
}: {
  seed: string;
  className?: string;
}) {
  const palette = PALETTE[hashSeed(seed) % PALETTE.length];
  const uid = seed.replace(/[^a-z0-9]/gi, "");

  return (
    <svg viewBox="0 0 800 320" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.b} />
          <stop offset="100%" stopColor={palette.a} stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <rect width="800" height="320" fill={`url(#bg-${uid})`} />
      <g opacity="0.12" stroke="#ffffff" strokeWidth="2">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={-80 + i * 100} y1="0" x2={i * 100} y2="320" />
        ))}
      </g>
      <path
        d="M470 40 L370 170 H430 L390 280 L520 130 H460 L470 40 Z"
        fill="#ffffff"
        opacity="0.14"
      />
    </svg>
  );
}
