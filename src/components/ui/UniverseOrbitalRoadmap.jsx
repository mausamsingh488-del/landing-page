import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SEVEN_UNIVERSES } from "./universes";
import SectionHeader from "./SectionHeader";
import UniverseBadge from "./UniverseBadge";

const ORBIT_NODES = [
  { x: 90, y: 215 },
  { x: 225, y: 120 },
  { x: 365, y: 230 },
  { x: 500, y: 95 },
  { x: 635, y: 230 },
  { x: 775, y: 120 },
  { x: 910, y: 215 },
];

const ORBIT_PATH =
  "M 90 215 C 145 140, 175 120, 225 120 C 285 120, 310 230, 365 230 C 425 230, 440 95, 500 95 C 560 95, 575 230, 635 230 C 690 230, 715 120, 775 120 C 825 120, 855 140, 910 215";

export default function UniverseOrbitalRoadmap() {
  const sectionRef = useRef(null);
  const [litCount, setLitCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) {
      setLitCount(SEVEN_UNIVERSES.length);
      return;
    }

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.15;
      const raw = (start - rect.top) / (start - end + rect.height * 0.25);
      const clamped = Math.max(0, Math.min(1, raw));
      const count = Math.max(1, Math.min(7, Math.ceil(clamped * 7)));
      setLitCount((prev) => (count !== prev ? count : prev));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeUniverse = SEVEN_UNIVERSES[activeIndex] || SEVEN_UNIVERSES[0];
  const ActiveIcon = activeUniverse.Icon;
  const pathProgress = (litCount - 1) / (SEVEN_UNIVERSES.length - 1);

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="relative py-16 sm:py-24 border-y"
      style={{
        backgroundColor: "var(--ca-bg-alt)",
        borderColor: "var(--ca-border)",
        scrollMarginTop: "72px",
      }}
    >
      <div className="ca-container">
        <SectionHeader
          eyebrow="The 7-Universe Roadmap"
          title="Seven Universes, One Journey"
          subtitle="Select a domain from the 7-Problem Hub to practice, compete, and master core computer science fundamentals."
        />

        {/* ── DESKTOP ORBITAL PATH (lg+) ─────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block mt-14"
        >
          <div
            className="relative mx-auto w-full max-w-[1080px] rounded-3xl border px-6 py-8 overflow-hidden"
            style={{
              backgroundColor: "var(--ca-surface)",
              borderColor: "var(--ca-border)",
              boxShadow: "var(--ca-shadow-md)",
            }}
          >
            <div className="relative w-full" style={{ aspectRatio: "1000 / 340" }}>
              <svg
                viewBox="0 0 1000 340"
                className="w-full h-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="caOrbitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF6B6B" />
                    <stop offset="17%" stopColor="#FFB547" />
                    <stop offset="33%" stopColor="#84CC16" />
                    <stop offset="50%" stopColor="#2DD4A7" />
                    <stop offset="67%" stopColor="#38BDF8" />
                    <stop offset="83%" stopColor="#6C63FF" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                </defs>

                {/* Subtle background orbital rings */}
                <ellipse
                  cx="500"
                  cy="170"
                  rx="440"
                  ry="120"
                  fill="none"
                  stroke="var(--ca-border)"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                  opacity="0.7"
                />
                <ellipse
                  cx="500"
                  cy="170"
                  rx="300"
                  ry="82"
                  fill="none"
                  stroke="var(--ca-border)"
                  strokeWidth="1"
                  opacity="0.5"
                />

                {/* Base muted orbital path */}
                <path
                  d={ORBIT_PATH}
                  fill="none"
                  stroke="var(--ca-border-strong)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Scroll-lit progress path */}
                <path
                  d={ORBIT_PATH}
                  fill="none"
                  stroke="url(#caOrbitGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={String(1 - pathProgress)}
                  style={{
                    transition: "stroke-dashoffset 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />

                {/* Realistic traveling orbital pulse traveling along the journey */}
                <circle r="5" fill="#FFB547">
                  <animateMotion dur="9s" repeatCount="indefinite" path={ORBIT_PATH} />
                </circle>
                <circle r="9" fill="none" stroke="#FFB547" strokeWidth="1.5" opacity="0.45">
                  <animateMotion dur="9s" repeatCount="indefinite" path={ORBIT_PATH} />
                </circle>
              </svg>

              {/* Interactive Orbital Node Buttons */}
              {SEVEN_UNIVERSES.map((u, idx) => {
                const pos = ORBIT_NODES[idx];
                const isLit = idx < litCount;
                const isSelected = idx === activeIndex;
                const NodeIcon = u.Icon;
                const labelBelow = idx % 2 === 0;

                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    aria-label={`Universe ${u.order}: ${u.title}`}
                    className="group absolute flex flex-col items-center cursor-pointer focus-visible:outline-2"
                    style={{
                      left: `${(pos.x / 1000) * 100}%`,
                      top: `${(pos.y / 340) * 100}%`,
                      transform: `translate(-50%, -50%) scale(${isSelected ? 1.09 : 1})`,
                      opacity: isLit ? 1 : 0.55,
                      transition:
                        "transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease",
                    }}
                  >
                    <span
                      className="relative flex h-14 w-14 items-center justify-center rounded-full border-2"
                      style={{
                        backgroundColor: "var(--ca-bg)",
                        borderColor: isLit || isSelected ? u.color : "var(--ca-border-strong)",
                      }}
                    >
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="ca-beacon-ring absolute inset-0 rounded-full border-2"
                          style={{ borderColor: u.color }}
                        />
                      )}
                      <NodeIcon
                        size={22}
                        style={{
                          color: isLit || isSelected ? u.color : "var(--ca-text-muted)",
                        }}
                        aria-hidden="true"
                      />
                      <span
                        className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full font-code text-[10px] font-bold"
                        style={{
                          backgroundColor: isLit ? u.color : "var(--ca-surface-elevated)",
                          color: isLit ? "#0B1020" : "var(--ca-text-muted)",
                        }}
                      >
                        {u.order}
                      </span>
                    </span>

                    <span
                      className={`absolute whitespace-nowrap font-heading text-xs font-semibold ${
                        labelBelow ? "top-16" : "bottom-16"
                      }`}
                      style={{
                        color: isSelected ? "var(--ca-text)" : "var(--ca-text-secondary)",
                      }}
                    >
                      {u.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Universe Detail Strip with smooth crossfade */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeUniverse.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-6 py-4"
                style={{
                  borderColor: `color-mix(in srgb, ${activeUniverse.color} 40%, transparent)`,
                  backgroundColor: "var(--ca-bg-alt)",
                }}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${activeUniverse.color} 16%, transparent)`,
                      color: activeUniverse.color,
                    }}
                  >
                    <ActiveIcon size={24} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <UniverseBadge accent={activeUniverse.accentKey} dot>
                        Universe 0{activeUniverse.order}
                      </UniverseBadge>
                      <h3
                        className="font-heading text-xl font-bold"
                        style={{ color: "var(--ca-text)" }}
                      >
                        {activeUniverse.title}
                      </h3>
                    </div>
                    <p
                      className="mt-1 text-sm"
                      style={{ color: "var(--ca-text-muted)" }}
                    >
                      {activeUniverse.desc}
                    </p>
                  </div>
                </div>

                <NavLink
                  to={activeUniverse.route}
                  className="group ca-btn ca-btn-sm ca-btn-secondary shrink-0"
                  style={{
                    borderColor: `color-mix(in srgb, ${activeUniverse.color} 55%, transparent)`,
                  }}
                >
                  <span>Open {activeUniverse.shortTitle}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </NavLink>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ── MOBILE / TABLET VERTICAL TIMELINE (< lg) ─────────────── */}
        <div className="lg:hidden mt-10 relative pl-10">
          <span
            aria-hidden="true"
            className="absolute left-[15px] top-4 bottom-4 w-0.5"
            style={{ backgroundColor: "var(--ca-border-strong)" }}
          />
          <ol className="space-y-4">
            {SEVEN_UNIVERSES.map((u, idx) => {
              const Icon = u.Icon;
              const isLit = idx < litCount;
              return (
                <motion.li
                  key={u.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-10 top-4 flex h-8 w-8 items-center justify-center rounded-full border-2 font-code text-xs font-bold"
                    style={{
                      backgroundColor: "var(--ca-bg)",
                      borderColor: isLit ? u.color : "var(--ca-border-strong)",
                      color: isLit ? u.color : "var(--ca-text-muted)",
                    }}
                  >
                    {u.order}
                  </span>

                  <NavLink
                    to={u.route}
                    className="group ca-card ca-card-interactive flex items-center justify-between gap-4 p-4"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${u.color} 15%, transparent)`,
                          color: u.color,
                        }}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3
                          className="font-heading text-base font-bold leading-snug"
                          style={{ color: "var(--ca-text)" }}
                        >
                          {u.title}
                        </h3>
                        <p
                          className="mt-0.5 text-sm leading-snug"
                          style={{ color: "var(--ca-text-muted)" }}
                        >
                          {u.desc}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      size={16}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: u.color }}
                      aria-hidden="true"
                    />
                  </NavLink>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Link to full 7-Problem Hub */}
        <div className="mt-8 flex justify-center">
          <NavLink to="/7problem" className="group ca-btn ca-btn-sm ca-btn-ghost">
            <span>View all 7 domains in 7Problem Hub</span>
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </NavLink>
        </div>
      </div>
    </section>
  );
}
