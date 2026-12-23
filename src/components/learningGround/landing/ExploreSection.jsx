import { NavLink } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight, Rocket, Swords } from "lucide-react";
import TypingKeyboard from "./TypingKeyboard";
import BattleArenaFrames from "./DeveloperSectionFrames";
import { ArenaCard, SectionHeader } from "../../ui";

const ExploreSection = () => {
  return (
    <section
      id="explore"
      className="relative w-full py-16 sm:py-24"
      style={{
        backgroundColor: "var(--ca-bg)",
        scrollMarginTop: "72px",
      }}
    >
      <div className="ca-container">
        <SectionHeader
          eyebrow="Explore"
          title="Build momentum across every stage"
          subtitle="Track platform activity in Explore7 or sharpen fundamentals inside the 7Problem Hub before stepping into real-time battles."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* ─── LEFT CARD (Explore Card) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex"
          >
          <ArenaCard className="developer-card flex flex-col justify-between p-6 sm:p-8 lg:p-10 w-full">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <NavLink
                  to="/explore7"
                  aria-label="Open Explore7"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-200 hover:scale-105"
                  style={{
                    backgroundColor: "var(--ca-primary-soft)",
                    borderColor: "rgba(108, 99, 255, 0.35)",
                    color: "var(--ca-primary)",
                  }}
                >
                  <Rocket size={22} aria-hidden="true" />
                </NavLink>
                <span
                  className="rounded-full border px-3 py-1 font-code text-[11px] font-medium uppercase tracking-wider"
                  style={{
                    borderColor: "var(--ca-border)",
                    backgroundColor: "var(--ca-bg-alt)",
                    color: "var(--ca-text-muted)",
                  }}
                >
                  Explore7
                </span>
              </div>

              <h3
                className="font-heading text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: "var(--ca-text)" }}
              >
                Ignite Your Experience
              </h3>

              <div
                className="mt-6 flex h-[240px] sm:h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border pt-20 pb-2"
                style={{
                  borderColor: "var(--ca-border)",
                  backgroundColor: "var(--ca-bg-alt)",
                }}
              >
                <TypingKeyboard
                  autoTypeText="7CodeArena -- Battle Today | Hired Tomorrow     "
                  accentColor="#6C63FF"
                  secondaryAccent="#FFB547"
                  scale={0.56}
                />
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <NavLink
                to="/explore7"
                className="ca-btn ca-btn-md ca-btn-primary w-full sm:w-auto"
              >
                <span>Let&apos;s Explore</span>
                <ArrowRight size={16} aria-hidden="true" />
              </NavLink>
            </div>
          </ArenaCard>
          </motion.div>

          {/* ─── RIGHT CARD (Developer Battle Card) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex"
          >
          <ArenaCard className="developer-card flex flex-col justify-between p-6 sm:p-8 lg:p-10 w-full">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border"
                  style={{
                    backgroundColor: "var(--ca-success-soft)",
                    borderColor: "rgba(45, 212, 167, 0.35)",
                    color: "var(--ca-success)",
                  }}
                >
                  <Swords size={22} aria-hidden="true" />
                </div>

                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-code text-[11px] font-semibold uppercase tracking-wider"
                  style={{
                    borderColor: "rgba(45, 212, 167, 0.4)",
                    backgroundColor: "var(--ca-success-soft)",
                    color: "var(--ca-success)",
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: "var(--ca-success)" }}
                    aria-hidden="true"
                  />
                  Live Battle Problems
                </span>
              </div>

              <h3
                className="font-heading text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: "var(--ca-text)" }}
              >
                Level Up Your Skills
              </h3>

              <div className="mt-6 flex w-full justify-center">
                <BattleArenaFrames />
              </div>

              <p
                data-testid="developer-tagline"
                className="developer-tagline mt-5 text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--ca-text-muted)" }}
              >
                Prepare Yourself to Dominate Real Time Arena Battles
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <NavLink
                to="/7problem"
                className="ca-btn ca-btn-md ca-btn-cta w-full sm:w-auto"
              >
                <span>Let&apos;s Practice</span>
                <ArrowRight size={16} aria-hidden="true" />
              </NavLink>
            </div>
          </ArenaCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

ExploreSection.displayName = "ExploreSection";
export default ExploreSection;
