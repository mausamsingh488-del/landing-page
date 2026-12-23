import { NavLink } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight, Swords } from "lucide-react";
import Typewriter from "../Typewriter";
import { useTheme } from "../../../hooks/useTheme";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

const HeroSection = () => {
  const { isDark } = useTheme();
  const heroImg = isDark ? "/hero/hero-dark.jpg" : "/hero/hero-light.jpg";

  const scrollToArena = () => {
    const el = document.getElementById("battleArena");
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: isDark ? "#050A14" : "#FFFFFF",
      }}
    >
      {/* ── DESKTOP FULL-BLEED BESPOKE ARENA ARTWORK (lg+) ───────── */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.img
          key={heroImg}
          src={heroImg}
          alt=""
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-[74%_48%]"
        />

        {/* Silky seamless left-to-right fade so headline stays razor-sharp */}
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "linear-gradient(90deg, #080C18 0%, rgba(8,12,24,0.92) 30%, rgba(8,12,24,0.48) 50%, rgba(8,12,24,0.06) 72%, rgba(8,12,24,0.18) 100%)"
              : "linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0.96) 32%, rgba(255,255,255,0.62) 50%, rgba(255,255,255,0.04) 70%, rgba(255,255,255,0.08) 100%)",
          }}
        />

        {/* Seamless top & bottom vignette into next section */}
        <div
          className="absolute inset-x-0 top-0 h-24"
          style={{
            background: isDark
              ? "linear-gradient(180deg, #080C18 0%, transparent 100%)"
              : "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: isDark
              ? "linear-gradient(0deg, #0D1326 0%, rgba(13,19,38,0.55) 45%, transparent 100%)"
              : "linear-gradient(0deg, #F6F8FC 0%, rgba(246,248,252,0.4) 45%, transparent 100%)",
          }}
        />
      </div>

      {/* ── HERO CONTENT ──────────────────────────────────────────── */}
      <div className="ca-container relative z-10 flex flex-col justify-center py-14 sm:py-20 lg:py-0 lg:min-h-[640px] xl:min-h-[700px]">
        <div className="max-w-xl xl:max-w-2xl flex flex-col items-start text-left">
          <motion.span
            {...fadeUp(0.04)}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-code text-xs font-medium tracking-wide backdrop-blur-md"
            style={{
              borderColor: isDark
                ? "rgba(114, 105, 255, 0.35)"
                : "var(--ca-border-strong)",
              backgroundColor: isDark
                ? "rgba(18, 26, 48, 0.76)"
                : "rgba(255, 255, 255, 0.9)",
              color: "var(--ca-text-secondary)",
            }}
          >
            <span
              className="relative flex h-2 w-2 items-center justify-center"
              aria-hidden="true"
            >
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
            className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem] font-bold tracking-[-0.03em] leading-[1.06]"
            style={{ color: "var(--ca-text)" }}
          >
            Step into the{" "}
            <br className="hidden sm:block" />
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
            className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed"
            style={{ color: isDark ? "#CBD5EE" : "#334155" }}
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

          {/* Primary & Secondary CTAs */}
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
              className="group ca-btn ca-btn-lg ca-btn-secondary backdrop-blur-md"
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

        {/* ── MOBILE / TABLET CLEAN ARTWORK FRAME (< lg) ──────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="lg:hidden mt-10 w-full overflow-hidden rounded-3xl border"
          style={{
            borderColor: "var(--ca-border-strong)",
            backgroundColor: isDark ? "#050A14" : "#FFFFFF",
            boxShadow: "var(--ca-shadow-lg)",
          }}
        >
          <img
            src={heroImg}
            alt="7CodeArena developer competing in a coding arena"
            className="w-full h-auto aspect-[4/3] sm:aspect-[16/9] object-cover object-right origin-right scale-[1.35] sm:scale-[1.15]"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
