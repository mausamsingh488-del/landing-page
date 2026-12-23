import { NavLink } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight, Swords } from "lucide-react";
import Typewriter from "../Typewriter";
import BattlePreviewDemo from "../../ui/BattlePreviewDemo";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

const HeroSection = () => {
  const scrollToArena = () => {
    const el = document.getElementById("battleArena");
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden ca-hero-grid"
      style={{
        backgroundColor: "var(--ca-bg)",
      }}
    >
      {/* Subtle orbital arcs in background (pure CSS/SVG, zero heavy glow) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        preserveAspectRatio="xMidYMid slice"
      >
        <ellipse
          cx="860"
          cy="300"
          rx="420"
          ry="210"
          fill="none"
          stroke="var(--ca-border)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <ellipse
          cx="860"
          cy="300"
          rx="560"
          ry="290"
          fill="none"
          stroke="var(--ca-border)"
          strokeWidth="1"
          opacity="0.55"
        />
        <circle cx="0" cy="0" r="3" fill="#6C63FF" opacity="0.7">
          <animateMotion
            dur="26s"
            repeatCount="indefinite"
            path="M 440 300 A 420 210 0 1 0 1280 300 A 420 210 0 1 0 440 300"
          />
        </circle>
        <circle cx="0" cy="0" r="2.5" fill="#FFB547" opacity="0.75">
          <animateMotion
            dur="34s"
            repeatCount="indefinite"
            path="M 300 300 A 560 290 0 1 1 1420 300 A 560 290 0 1 1 300 300"
          />
        </circle>
      </svg>

      {/* Restrained top atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px]"
        style={{
          background:
            "radial-gradient(60% 70% at 72% 28%, rgba(108, 99, 255, 0.14), transparent 72%)",
        }}
      />

      <div className="ca-container relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* LEFT: Existing Headline & Copy */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <motion.span
              {...fadeUp(0.04)}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-code text-xs font-medium tracking-wide"
              style={{
                borderColor: "var(--ca-border-strong)",
                backgroundColor: "var(--ca-surface)",
                color: "var(--ca-text-secondary)",
              }}
            >
              <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                <span
                  className="ca-beacon-ring absolute inset-0 rounded-full"
                  style={{ backgroundColor: "var(--ca-success)" }}
                />
                <span
                  className="relative h-2 w-2 rounded-full"
                  style={{ backgroundColor: "var(--ca-success)" }}
                />
              </span>
              Compete · Rank Up · Get Hired
            </motion.span>

            <motion.h1
              {...fadeUp(0.1)}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold tracking-[-0.03em] leading-[1.06]"
              style={{ color: "var(--ca-text)" }}
            >
              Step into the{" "}
              <NavLink
                to="/accounts/signup"
                className="inline-block transition-transform duration-200 hover:scale-[1.02]"
                style={{ color: "var(--ca-primary)" }}
              >
                <Typewriter text="7-Universe" />
              </NavLink>
            </motion.h1>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed"
              style={{ color: "var(--ca-text-muted)" }}
            >
              <strong
                className="font-semibold"
                style={{ color: "var(--ca-text)" }}
              >
                7CodeArena
              </strong>{" "}
              is the one-stop for developers. Our mission is to help you evolve
              and land your dream legacy.{" "}
              <strong
                className="font-semibold"
                style={{ color: "var(--ca-success)" }}
              >
                Level up your career!
              </strong>
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              {...fadeUp(0.26)}
              className="mt-8 flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3"
            >
              <NavLink
                to="/accounts/signup"
                className="group ca-btn ca-btn-lg ca-btn-cta"
              >
                <span>Create Account</span>
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </NavLink>

              <button
                type="button"
                onClick={scrollToArena}
                className="group ca-btn ca-btn-lg ca-btn-secondary"
              >
                <Swords
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:rotate-12"
                />
                <span>Explore Battle/Arena</span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT: Signature Live-Style 1v1 Battle Preview (Demo) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 w-full"
          >
            <div className="ca-float-slow">
              <BattlePreviewDemo />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
