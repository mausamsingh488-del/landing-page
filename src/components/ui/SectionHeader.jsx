export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}) {
  const alignClass =
    align === "left"
      ? "items-start text-left"
      : "items-center text-center mx-auto";

  return (
    <div className={`flex flex-col max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-code text-[11px] font-semibold uppercase tracking-[0.14em]"
          style={{
            borderColor: "var(--ca-border-strong)",
            backgroundColor: "var(--ca-surface)",
            color: "var(--ca-text-muted)",
          }}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "var(--ca-primary)" }}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.12]"
        style={{ color: "var(--ca-text)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-base sm:text-lg leading-relaxed"
          style={{ color: "var(--ca-text-muted)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
