import { NavLink } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";
import GameLandingPage from "../../../pages/battleArena/LandingPage";
import Typewriter from "../Typewriter";

const BattleSection = () => {
  return (
    <section
      id="battleArena"
      className="battle-section relative w-full overflow-hidden border-y py-16 sm:py-24"
      style={{
        backgroundColor: "var(--ca-bg-alt)",
        borderColor: "var(--ca-border)",
        scrollMarginTop: "72px",
      }}
    >
      <div className="ca-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* LEFT SIDE: Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-start text-left"
          >
            <div
              className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border"
              style={{
                backgroundColor: "var(--ca-primary-soft)",
                borderColor: "rgba(108, 99, 255, 0.35)",
                color: "var(--ca-primary)",
              }}
            >
              <Code2 size={26} aria-hidden="true" />
            </div>

            <h2
              className="battle-heading font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.1]"
              style={{ color: "var(--ca-text)" }}
            >
              Enter Into the <br />
              <NavLink
                to="/accounts/login?redirectTo=/game"
                aria-label="Battle Arena"
                className="inline-block transition-transform duration-200 hover:scale-[1.02]"
                style={{ color: "var(--ca-cta)" }}
              >
                <Typewriter text="Battle/Arena" />
              </NavLink>
            </h2>

            <p
              className="battle-text mt-6 max-w-md text-base sm:text-lg leading-relaxed"
              style={{ color: "var(--ca-text-muted)" }}
            >
              Don&apos;t just code,{" "}
              <span
                className="battle-accent-text font-semibold"
                style={{ color: "var(--ca-text)" }}
              >
                Compete
              </span>
              . Engage with a high-performance battle engine designed to test
              your logic in real-time.
            </p>

            {/* Existing Stats */}
            <div className="mt-8 flex flex-wrap gap-8">
              <div
                className="border-l-2 pl-4"
                style={{ borderColor: "var(--ca-primary)" }}
              >
                <p
                  className="battle-stat font-code text-2xl sm:text-3xl font-bold"
                  style={{ color: "var(--ca-text)" }}
                >
                  2+
                </p>
                <p
                  className="mt-1 text-xs font-medium uppercase tracking-wider"
                  style={{ color: "var(--ca-text-muted)" }}
                >
                  Languages
                </p>
              </div>

              <div
                className="border-l-2 pl-4"
                style={{ borderColor: "var(--ca-success)" }}
              >
                <p
                  className="battle-stat flex items-center gap-2 font-code text-2xl sm:text-3xl font-bold"
                  style={{ color: "var(--ca-text)" }}
                >
                  <span>Live</span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: "var(--ca-success)" }}
                    aria-hidden="true"
                  />
                </p>
                <p
                  className="mt-1 text-xs font-medium uppercase tracking-wider"
                  style={{ color: "var(--ca-text-muted)" }}
                >
                  PvP Battles
                </p>
              </div>
            </div>

            <div className="mt-8">
              <NavLink
                to="/accounts/login?redirectTo=/game"
                className="group ca-btn ca-btn-md ca-btn-cta"
              >
                <span>Enter Battle/Arena</span>
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
              </NavLink>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Existing Live Arena Embed */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 w-full"
          >
            <div
              className="battle-frame relative w-full overflow-hidden rounded-3xl border"
              style={{
                height: "clamp(340px, 52vw, 520px)",
                borderColor: "var(--ca-border-strong)",
                backgroundColor: "#0B1020",
                boxShadow: "var(--ca-shadow-lg)",
              }}
            >
              <div className="absolute inset-0 pointer-events-auto">
                <GameLandingPage />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BattleSection;
