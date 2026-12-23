import { NavLink, Link } from "react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, Star } from "lucide-react";
import { useTheme } from "../../../hooks/useTheme";

const CODEARENA_LOGO = "/7CodeArenaLogo.webp";

const PremiumButton = ({ onClick, className = "" }) => (
  <Link
    to="/premium"
    onClick={onClick}
    className={`ca-btn ca-btn-sm ${className}`}
    style={{
      borderColor: "rgba(255, 181, 71, 0.55)",
      backgroundColor: "rgba(255, 181, 71, 0.14)",
      color: "var(--ca-text)",
    }}
  >
    <Star
      size={14}
      aria-hidden="true"
      style={{ color: "var(--ca-cta)", fill: "var(--ca-cta)" }}
    />
    <span>Premium</span>
  </Link>
);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 72;
      const top =
        element.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  const navBtnClass =
    "px-3 py-2 rounded-lg text-sm font-medium transition-opacity duration-150 hover:opacity-100 opacity-85 cursor-pointer whitespace-nowrap";

  const mobileNavBtnClass =
    "w-full text-left px-4 py-3 rounded-xl text-sm font-medium cursor-pointer transition-opacity hover:opacity-100 opacity-90";

  return (
    <header
      data-testid="main-header"
      className="sticky top-0 z-50 w-full border-b backdrop-blur-md"
      style={{
        backgroundColor: "var(--ca-header-bg)",
        borderColor: "var(--ca-border)",
        color: "var(--ca-text)",
      }}
    >
      <div className="ca-container flex min-h-[72px] items-center justify-between gap-4">
        {/* LEFT – Existing Logo */}
        <Link
          to="/"
          data-testid="logo-container"
          className="flex items-center gap-2.5 shrink-0 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
        >
          <img
            src={CODEARENA_LOGO}
            alt="7CodeArena"
            className="h-10 w-10 sm:h-11 sm:w-11 object-contain"
          />
          <span
            className="font-heading text-lg sm:text-xl font-bold tracking-tight"
            style={{ color: "var(--ca-text)" }}
          >
            7CodeArena
          </span>
        </Link>

        {/* CENTER – Desktop Navigation */}
        <nav
          data-testid="main-nav"
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-1"
        >
          <button
            type="button"
            data-testid="nav-explore"
            onClick={() => scrollToSection("explore")}
            className={navBtnClass}
            style={{ color: "var(--ca-text-secondary)" }}
          >
            Explore
          </button>

          <button
            type="button"
            data-testid="nav-battle"
            onClick={() => scrollToSection("battleArena")}
            className={navBtnClass}
            style={{ color: "var(--ca-text-secondary)" }}
          >
            Battle/Arena
          </button>

          <button
            type="button"
            data-testid="nav-insideus"
            onClick={() => scrollToSection("insideUs")}
            className={navBtnClass}
            style={{ color: "var(--ca-text-secondary)" }}
          >
            About Us
          </button>

          <button
            type="button"
            data-testid="nav-feedback"
            onClick={() => scrollToSection("feedback")}
            className={navBtnClass}
            style={{ color: "var(--ca-text-secondary)" }}
          >
            Feedback
          </button>
        </nav>

        {/* RIGHT – Desktop Actions */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <PremiumButton />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            data-testid="theme-toggle-desktop"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95"
            style={{
              backgroundColor: "var(--ca-surface)",
              borderColor: "var(--ca-border)",
              color: "var(--ca-text)",
            }}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <NavLink
            data-testid="signin-link"
            to="/accounts/login"
            className="ca-btn ca-btn-sm ca-btn-secondary"
          >
            Sign in
          </NavLink>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            data-testid="theme-toggle"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border cursor-pointer"
            style={{
              backgroundColor: "var(--ca-surface)",
              borderColor: "var(--ca-border)",
              color: "var(--ca-text)",
            }}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="landing-mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border cursor-pointer"
            style={{
              backgroundColor: "var(--ca-surface)",
              borderColor: "var(--ca-border)",
              color: "var(--ca-text)",
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="landing-mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden border-t backdrop-blur-md"
            style={{
              backgroundColor: "var(--ca-surface)",
              borderColor: "var(--ca-border)",
              boxShadow: "var(--ca-shadow-md)",
            }}
          >
            <nav
              data-testid="mobile-nav"
              aria-label="Mobile navigation"
              className="ca-container flex flex-col gap-1 py-4"
            >
              <button
                type="button"
                data-testid="mobile-nav-explore"
                onClick={() => scrollToSection("explore")}
                className={mobileNavBtnClass}
                style={{ color: "var(--ca-text)" }}
              >
                Explore
              </button>

              <button
                type="button"
                data-testid="mobile-nav-battle"
                onClick={() => scrollToSection("battleArena")}
                className={mobileNavBtnClass}
                style={{ color: "var(--ca-text)" }}
              >
                Battle/Arena
              </button>

              <button
                type="button"
                data-testid="mobile-nav-insideus"
                onClick={() => scrollToSection("insideUs")}
                className={mobileNavBtnClass}
                style={{ color: "var(--ca-text)" }}
              >
                About Us
              </button>

              <button
                type="button"
                data-testid="mobile-nav-feedback"
                onClick={() => scrollToSection("feedback")}
                className={mobileNavBtnClass}
                style={{ color: "var(--ca-text)" }}
              >
                Feedback
              </button>

              <div
                className="my-2 border-t"
                style={{ borderColor: "var(--ca-border)" }}
              />

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <PremiumButton
                  onClick={() => setMenuOpen(false)}
                  className="w-full justify-center"
                />
                <NavLink
                  data-testid="mobile-signin-link"
                  to="/accounts/login"
                  onClick={() => setMenuOpen(false)}
                  className="ca-btn ca-btn-sm ca-btn-primary w-full"
                >
                  Sign in
                </NavLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
