import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  showTagline?: boolean;
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="10" fill="var(--color-ink)" />
      <path
        d="M27 8 L15 26 H22.5 L20 40 L34 20 H26.5 L27 8 Z"
        fill="var(--color-volt)"
        stroke="var(--color-volt)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ variant = "light", className = "", showTagline = true }: LogoProps) {
  const textColor = variant === "light" ? "text-paper" : "text-ink";
  const subColor = variant === "light" ? "text-mist" : "text-ink-soft";
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`} aria-label="Thunder CDJR home">
      <LogoMark className="h-10 w-10 shrink-0 transition-transform group-hover:-rotate-3" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-bold tracking-tight ${textColor}`}>
          THUNDER <span className="text-volt">CDJR</span>
        </span>
        {showTagline && (
          <span className={`mt-0.5 font-display text-[10px] font-medium uppercase tracking-[0.2em] ${subColor}`}>
            Don&rsquo;t Dream It. Drive It.
          </span>
        )}
      </span>
    </Link>
  );
}
