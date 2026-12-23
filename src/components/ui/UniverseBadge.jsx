import { UNIVERSE_COLORS } from "./universes";

/**
 * Compact badge restricted strictly to the 7-Universe accent palette
 * (for roadmap nodes, ranks, and achievement badges).
 */
export default function UniverseBadge({
  accent = "indigo",
  children,
  className = "",
  dot = false,
}) {
  const color = UNIVERSE_COLORS[accent] || UNIVERSE_COLORS.indigo;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${className}`}
      style={{
        borderColor: `color-mix(in srgb, ${color} 42%, transparent)`,
        backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`,
        color: "var(--ca-text)",
      }}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full shrink-0"
          style={{ backgroundColor: color }}
        />
      )}
      {children}
    </span>
  );
}
