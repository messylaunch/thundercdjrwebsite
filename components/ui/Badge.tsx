import type { ReactNode } from "react";

type Tone = "volt" | "ink" | "charge" | "signal" | "outline";

const TONE_CLASSES: Record<Tone, string> = {
  volt: "bg-volt text-ink",
  ink: "bg-ink text-paper",
  charge: "bg-charge text-paper",
  signal: "bg-signal text-paper",
  outline: "bg-transparent text-ink border border-ink/30",
};

export default function Badge({
  children,
  tone = "ink",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-wider ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
