interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const titleColor = tone === "light" ? "text-paper" : "text-ink";
  const descColor = tone === "light" ? "text-mist" : "text-ink-soft/70";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow && (
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-volt px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.15em] text-ink">
          {eyebrow}
        </span>
      )}
      <h2 className={`text-balance font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl lg:text-5xl ${titleColor}`}>
        {title}
      </h2>
      {description && <p className={`text-balance text-base leading-relaxed sm:text-lg ${descColor}`}>{description}</p>}
    </div>
  );
}
