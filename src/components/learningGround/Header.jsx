import { NavLink, Link, useLocation, useNavigate } from "react-router";
import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Menu, X, Moon, Sun, Star, Settings, Palette, Shield, Zap, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import socket from "../../utils/socket";
import { logoutUser } from "../../authSlice";
import { useTheme } from "../../hooks/useTheme";

const CODEARENA_LOGO = "/7CodeArenaLogo.webp";

const NAV_ITEMS = [
  ["/explore7", "Explore7"],
  ["/game", "Battle/Arena"],
  ["/7problem", "7Problem"],
  ["/7course", "7Course"],
  ["/7jobs", "7Jobs"],
];

const ADMIN_LINKS = [
  ["/admin/bundles", "Admin Bundle Manager"],
  ["/admin/rooms", "Admin Room Manager"],
  ["/admin/shop", "Admin Shop Manager"],
  ["/admin/actions", "Admin Action Manager"],
  ["/admin/achievements", "Admin Achievement Manager"],
  ["/admin/courses", "Admin Course Manager"],
  ["/admin/panel", "Admin DSA Problem Manager"],
  ["/admin/mcqPanel", "Admin MCQ Problem Manager"],
  ["/admin/recommend", "Admin Recommend Manager"],
  ["/admin/help/center", "Admin Help Center Manager"],
  ["/admin/jobpanel", "Admin Job Manager"],
];

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [appearance, setAppearance] = useState(() => {
    return localStorage.getItem("appearance") || "Default";
  });

  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);
  const isAdminOrSuperAdmin =
    user?.role === "admin" || user?.role === "super_admin";
  const isSuperAdmin = user?.role === "super_admin";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isAuthPage = location.pathname.startsWith("/accounts");

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setIsMobileNavOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      setIsMenuOpen(false);
      if (socket && socket.connected) {
        socket.disconnect();
      }
      localStorage.setItem("logout-event", Date.now().toString());
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const navLinkClass = ({ isActive }) =>
    [
      "relative inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-opacity duration-150",
      isActive ? "opacity-100 font-semibold" : "opacity-80 hover:opacity-100",
    ].join(" ");

  return (
    <header
      className="sticky top-0 z-40 w-full border-b backdrop-blur-md select-none"
      style={{
        backgroundColor: "var(--ca-header-bg)",
        borderColor: "var(--ca-border)",
        color: "var(--ca-text)",
      }}
    >
      <style>{`
        @keyframes avatarPulse {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-avatar-pulse { animation: avatarPulse 1.5s infinite ease-in-out; }
      `}</style>

      <nav className="ca-container flex min-h-[72px] items-center justify-between gap-4">
        {/* LEFT – Brand & Links */}
        <div className="flex items-center gap-6 min-w-0">
          <NavLink
            to="/"
            className="flex items-center gap-2.5 shrink-0 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            <img
              src={CODEARENA_LOGO}
              alt="7CodeArena"
              className="h-10 w-10 object-contain"
            />
            <span
              className="hidden sm:inline font-heading text-lg font-bold tracking-tight"
              style={{ color: "var(--ca-text)" }}
            >
              7CodeArena
            </span>
          </NavLink>

          <div className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={navLinkClass}
                style={({ isActive }) => ({
                  color: isActive ? "var(--ca-text)" : "var(--ca-text-secondary)",
                  backgroundColor: isActive ? "var(--ca-surface)" : "transparent",
                })}
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* RIGHT – Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95"
            style={{
              backgroundColor: "var(--ca-surface)",
              borderColor: "var(--ca-border)",
              color: "var(--ca-text)",
            }}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {!isAuthPage && (
            <>
              {isAuthenticated ? (
                <div className="flex items-center gap-2 relative" ref={dropdownRef}>
                  <button
                    type="button"
                    aria-label="Open user menu"
                    aria-expanded={isMenuOpen}
                    className={`cursor-pointer h-9 w-9 rounded-full border overflow-hidden relative transition-opacity ${
                      loading ? "animate-avatar-pulse" : "hover:opacity-90"
                    }`}
                    style={{ borderColor: "var(--ca-border-strong)" }}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                  >
                    {user?.avatar?.url ? (
                      <img
                        src={user.avatar.url}
                        alt={user?.username || "User"}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: "var(--ca-primary)" }}
                      >
                        {(user?.username || "U").charAt(0).toUpperCase()}
                      </div>
                    )}
                  </button>

                  <AnimatePresence>
                    {isMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="absolute right-0 top-12 w-72 rounded-2xl border py-3 z-[100] text-sm overflow-hidden origin-top-right max-h-[80vh] overflow-y-auto"
                        style={{
                          backgroundColor: "var(--ca-surface)",
                          borderColor: "var(--ca-border-strong)",
                          color: "var(--ca-text)",
                          boxShadow: "var(--ca-shadow-lg)",
                        }}
                      >
                        {/* User Info */}
                        <div className="px-4 pb-3 flex items-center gap-3">
                          <Link
                            to={`/user/${user?.username}`}
                            onClick={() => setIsMenuOpen(false)}
                            className="shrink-0 w-12 h-12 rounded-full border overflow-hidden"
                            style={{ borderColor: "var(--ca-border)" }}
                          >
                            {user?.avatar?.url ? (
                              <img
                                src={user.avatar.url}
                                className="w-full h-full object-cover"
                                alt="avatar"
                              />
                            ) : (
                              <div
                                className="w-full h-full flex items-center justify-center text-white font-bold"
                                style={{ backgroundColor: "var(--ca-primary)" }}
                              >
                                {(user?.username || "U").charAt(0).toUpperCase()}
                              </div>
                            )}
                          </Link>

                          <div className="overflow-hidden min-w-0">
                            <Link
                              to={`/user/${user?.username}`}
                              onClick={() => setIsMenuOpen(false)}
                              className="font-heading font-bold truncate block hover:underline"
                              style={{ color: "var(--ca-text)" }}
                            >
                              {user?.username || "Guest User"}
                            </Link>
                            <Link
                              to="/premium"
                              onClick={() => setIsMenuOpen(false)}
                              className="text-[11px] leading-tight hover:underline block mt-0.5"
                              style={{ color: "var(--ca-cta)" }}
                            >
                              Access all features with our Premium subscription!
                            </Link>
                          </div>
                        </div>

                        <div
                          className="h-px mx-4 my-1"
                          style={{ backgroundColor: "var(--ca-border)" }}
                        />

                        <button
                          type="button"
                          onClick={() => {
                            navigate("/profile");
                            setIsMenuOpen(false);
                          }}
                          className="w-full px-4 py-2.5 text-left flex items-center gap-3 cursor-pointer hover:opacity-100 opacity-90"
                          style={{ color: "var(--ca-text)" }}
                        >
                          <Settings size={15} style={{ color: "var(--ca-text-muted)" }} />
                          <span>Settings</span>
                        </button>

                        <div className="px-2 py-1">
                          <button
                            type="button"
                            onClick={() => setAppearanceOpen(!appearanceOpen)}
                            className="w-full px-2 py-2 rounded-lg flex items-center justify-between cursor-pointer"
                            style={{ color: "var(--ca-text)" }}
                          >
                            <span className="flex items-center gap-3">
                              <Palette size={15} style={{ color: "var(--ca-text-muted)" }} />
                              <span>Appearance</span>
                            </span>
                            <span
                              className="text-xs font-code"
                              style={{ color: "var(--ca-text-muted)" }}
                            >
                              {appearance} &gt;
                            </span>
                          </button>

                          {appearanceOpen && (
                            <div className="ml-8 mt-1 mb-2 space-y-1">
                              {["Default", "Light"].map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => {
                                    setAppearance(opt);
                                    localStorage.setItem("appearance", opt);
                                    setAppearanceOpen(false);
                                  }}
                                  className="w-full text-left px-3 py-1.5 rounded-lg text-xs cursor-pointer"
                                  style={{
                                    backgroundColor:
                                      appearance === opt
                                        ? "var(--ca-primary-soft)"
                                        : "transparent",
                                    color:
                                      appearance === opt
                                        ? "var(--ca-text)"
                                        : "var(--ca-text-muted)",
                                    fontWeight: appearance === opt ? 600 : 400,
                                  }}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {isAdminOrSuperAdmin && (
                          <>
                            <div
                              className="h-px mx-4 my-1.5"
                              style={{ backgroundColor: "var(--ca-border)" }}
                            />
                            {ADMIN_LINKS.map(([path, label]) => (
                              <button
                                key={path}
                                type="button"
                                onClick={() => {
                                  navigate(path);
                                  setIsMenuOpen(false);
                                }}
                                className="w-full px-4 py-2 text-left flex items-center gap-3 text-xs font-semibold cursor-pointer hover:opacity-100 opacity-90"
                                style={{ color: "var(--ca-primary)" }}
                              >
                                <Shield size={14} />
                                <span>{label}</span>
                              </button>
                            ))}
                          </>
                        )}

                        {isSuperAdmin && (
                          <>
                            <div
                              className="h-px mx-4 my-1.5"
                              style={{ backgroundColor: "var(--ca-border)" }}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                navigate("/admin/super-admin");
                                setIsMenuOpen(false);
                              }}
                              className="w-full px-4 py-2 text-left flex items-center gap-3 text-xs font-bold cursor-pointer"
                              style={{ color: "var(--ca-cta)" }}
                            >
                              <Zap size={14} />
                              <span>Super Admin Manager</span>
                            </button>
                          </>
                        )}

                        <div
                          className="h-px mx-4 my-1.5"
                          style={{ backgroundColor: "var(--ca-border)" }}
                        />

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full px-4 py-2.5 text-left flex items-center gap-3 cursor-pointer hover:opacity-100 opacity-85"
                          style={{ color: "var(--ca-danger)" }}
                        >
                          <LogOut size={15} />
                          <span>Sign Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <NavLink
                    to={`/accounts/signup?redirectTo=${location.pathname}`}
                    state={{ backgroundLocation: location }}
                    className="ca-btn ca-btn-sm ca-btn-ghost"
                  >
                    Register
                  </NavLink>
                  <NavLink
                    to={`/accounts/login?redirectTo=${location.pathname}`}
                    state={{ backgroundLocation: location }}
                    className="ca-btn ca-btn-sm ca-btn-secondary"
                  >
                    Sign in
                  </NavLink>
                </div>
              )}
            </>
          )}

          <Link
            to="/premium"
            className="ca-btn ca-btn-sm max-sm:hidden"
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

          <button
            type="button"
            aria-label={
              isMobileNavOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMobileNavOpen}
            onClick={() => setIsMobileNavOpen((open) => !open)}
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border cursor-pointer"
            style={{
              backgroundColor: "var(--ca-surface)",
              borderColor: "var(--ca-border)",
              color: "var(--ca-text)",
            }}
          >
            {isMobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileNavOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="xl:hidden border-t backdrop-blur-md"
            style={{
              backgroundColor: "var(--ca-surface)",
              borderColor: "var(--ca-border)",
              boxShadow: "var(--ca-shadow-md)",
            }}
          >
            <nav className="ca-container flex flex-col gap-1 py-4">
              {NAV_ITEMS.map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setIsMobileNavOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium"
                  style={({ isActive }) => ({
                    backgroundColor: isActive
                      ? "var(--ca-primary-soft)"
                      : "transparent",
                    color: isActive ? "var(--ca-text)" : "var(--ca-text-secondary)",
                  })}
                >
                  {label}
                </NavLink>
              ))}

              {!isAuthenticated && !isAuthPage && (
                <div
                  className="mt-2 pt-3 border-t flex gap-2"
                  style={{ borderColor: "var(--ca-border)" }}
                >
                  <NavLink
                    to={`/accounts/signup?redirectTo=${location.pathname}`}
                    state={{ backgroundLocation: location }}
                    onClick={() => setIsMobileNavOpen(false)}
                    className="ca-btn ca-btn-sm ca-btn-secondary flex-1"
                  >
                    Register
                  </NavLink>
                  <NavLink
                    to={`/accounts/login?redirectTo=${location.pathname}`}
                    state={{ backgroundLocation: location }}
                    onClick={() => setIsMobileNavOpen(false)}
                    className="ca-btn ca-btn-sm ca-btn-primary flex-1"
                  >
                    Sign in
                  </NavLink>
                </div>
              )}

              <div className="mt-2 flex justify-center">
                <Link
                  to="/premium"
                  onClick={() => setIsMobileNavOpen(false)}
                  className="ca-btn ca-btn-sm w-full"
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
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
