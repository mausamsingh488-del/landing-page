import { ChevronRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { NavLink } from "react-router";
import { useTheme } from "../../hooks/useTheme";

const navigationLinks = [
  { label: "Explore", href: "/explore7" },
  { label: "7Problems", href: "/7problem" },
  { label: "7Course", href: "/7course" },
  { label: "Battle/Arena", href: "/game" },
  { label: "7Jobs", href: "/7jobs" },
];

const followUsOnLinks = [
  {
    label: "Instagram",
    icon: "/icons/instagram.svg",
    link: "https://www.instagram.com/7codearena/",
  },
  {
    label: "Facebook",
    icon: "/facebook.svg", // fixed broken /icons/facebook.svg path
    link: "https://www.facebook.com/people/7CodeArena/61575742351315/",
  },
  {
    label: "LinkedIn",
    icon: "/icons/linkedin.svg",
    link: "https://www.linkedin.com/company/7codearena/",
  },
  {
    label: "X (Twitter)",
    icon: "/icons/twitter.svg",
    link: "https://twitter.com/7codearena",
    invertInDark: true,
  },
];

const channelLinks = [
  {
    label: "Telegram",
    subtitle: "Get latest updates",
    icon: "/icons/telegram.svg",
    link: "https://t.me/official_7codearena",
    accent: "#38BDF8",
  },
  {
    label: "WhatsApp",
    subtitle: "Community Support",
    icon: "/icons/whatsapp.svg",
    link: "https://whatsapp.com/channel/0029Vb7WpkRCsU9U6gy4m109",
    accent: "#2DD4A7",
  },
];

const legalLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy/policy" },
  { label: "Refund Policy", href: "/refund/policy" },
  { label: "Cookie Policy", href: "/cookie/policy" },
];

const supportLinks = [
  { label: "Help Center", href: "/help" },
  { label: "Students", href: "/students" },
  { label: "Bug Bounty", href: "/bugbounty" },
  { label: "Careers", href: "/join/team" },
];

function FooterHeading({ children }) {
  return (
    <div className="mb-4">
      <h2
        className="font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
        style={{ color: "var(--ca-text)" }}
      >
        {children}
      </h2>
      <span
        aria-hidden="true"
        className="mt-2.5 block h-[3px] w-10 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, #00b8a3 0%, #2DD4A7 60%, rgba(108,99,255,0.6) 100%)",
        }}
      />
    </div>
  );
}

function FooterLink({ href, children, isDark }) {
  const classNames =
    "group flex items-center justify-between gap-3 border-b py-3 text-sm transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]";

  const inner = (
    <>
      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
        {children}
      </span>
      <ChevronRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        style={{ color: isDark ? "#7F8DB0" : "#94A3B8" }}
        aria-hidden="true"
      />
    </>
  );

  const style = {
    borderColor: isDark ? "rgba(108, 128, 178, 0.2)" : "#E2E8F0",
    color: isDark ? "#CBD5EE" : "#334155",
  };

  if (href.startsWith("/#")) {
    return (
      <a href={href} className={classNames} style={style}>
        {inner}
      </a>
    );
  }

  return (
    <NavLink to={href} className={classNames} style={style}>
      {inner}
    </NavLink>
  );
}

function ContactRow({ icon, children, isDark }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 hover:scale-105"
        style={
          isDark
            ? {
                background:
                  "linear-gradient(135deg, rgba(108,99,255,0.28), rgba(56,189,248,0.16))",
                borderColor: "rgba(108, 99, 255, 0.42)",
                color: "#93C5FD",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
              }
            : {
                backgroundColor: "#E0F2FE",
                borderColor: "rgba(59, 130, 246, 0.22)",
                color: "#2563EB",
              }
        }
      >
        {icon}
      </span>
      <div
        className="pt-2 text-sm leading-relaxed"
        style={{ color: isDark ? "#CBD5EE" : "#334155" }}
      >
        {children}
      </div>
    </li>
  );
}

function GlobeDecoration({ isDark }) {
  const dotFill = isDark ? "#6C8CFF" : "#60A5FA";
  const sphereOpacity = isDark ? 0.5 : 0.48;
  const line = isDark ? "#38BDF8" : "#93C5FD";
  const lineSoft = isDark ? "#6C63FF" : "#BFDBFE";
  const orbit = isDark ? "#A78BFA" : "#CBD5E1";
  const accent = isDark ? "#FFB547" : "#FDBA74";
  const nodeBlue = isDark ? "#38BDF8" : "#3B82F6";
  const nodeAccent = isDark ? "#FFB547" : "#F97316";
  const nodeTeal = isDark ? "#2DD4A7" : "#10B981";
  const nodeCoral = isDark ? "#FF6B6B" : "#F97316";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-24 right-[-140px] h-[520px] w-[520px] lg:-top-14 lg:right-[-150px] lg:h-[580px] lg:w-[580px] opacity-65 lg:opacity-80"
      style={{ animation: "footer-globe-rotate 60s linear infinite" }}
    >
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <pattern
            id={`fg-dots-${isDark ? "dark" : "light"}`}
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2.5" cy="2.5" r="1.45" fill={dotFill} />
          </pattern>
          <clipPath id={`fg-clip-${isDark ? "dark" : "light"}`}>
            <circle cx="200" cy="200" r="150" />
          </clipPath>
        </defs>

        <circle
          cx="200"
          cy="200"
          r="150"
          fill={`url(#fg-dots-${isDark ? "dark" : "light"})`}
          opacity={sphereOpacity}
        />

        <g
          clipPath={`url(#fg-clip-${isDark ? "dark" : "light"})`}
          opacity={isDark ? 0.6 : 0.45}
        >
          <ellipse cx="200" cy="200" rx="150" ry="60" fill="none" stroke={line} strokeWidth="1.4" />
          <ellipse cx="200" cy="200" rx="150" ry="110" fill="none" stroke={lineSoft} strokeWidth="1.2" />
          <ellipse cx="200" cy="200" rx="60" ry="150" fill="none" stroke={line} strokeWidth="1.4" />
          <ellipse cx="200" cy="200" rx="110" ry="150" fill="none" stroke={lineSoft} strokeWidth="1.2" />
        </g>

        <path
          d="M8 330 C120 250 300 268 396 150"
          fill="none"
          stroke={orbit}
          strokeWidth="1.5"
          strokeDasharray="4 7"
          opacity={isDark ? 0.78 : 0.85}
        />
        <path
          d="M24 388 C160 330 300 336 398 232"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeDasharray="5 7"
          opacity={isDark ? 0.9 : 0.75}
        />

        <circle cx="128" cy="262" r="5.5" fill={nodeBlue} />
        <circle cx="70" cy="342" r="4.5" fill={nodeCoral} />
        <circle cx="316" cy="122" r="5" fill={nodeAccent} />
        <circle cx="384" cy="60" r="5.5" fill={nodeAccent} />
        <circle cx="266" cy="316" r="4.5" fill={nodeTeal} />
        <circle cx="348" cy="216" r="5" fill={nodeBlue} />
      </svg>
    </div>
  );
}

function wavePathD({ y, amp, phase = 0, x0 = 0, x1 = 1440, wavelength = 360, closeY = null }) {
  const periods = (x1 - x0) / wavelength;
  const segments = Math.max(8, Math.round(periods * 8));
  const pts = [];
  for (let i = 0; i <= segments; i += 1) {
    const x = x0 + ((x1 - x0) * i) / segments;
    const t = i / segments;
    pts.push([x, y - amp * Math.sin(2 * Math.PI * (t * periods + phase))]);
  }
  const r = (n) => Math.round(n * 100) / 100;
  let d = `M${r(pts[0][0])},${r(pts[0][1])}`;
  for (let i = 0; i < segments; i += 1) {
    const prev = pts[Math.max(i - 1, 0)];
    const curr = pts[i];
    const next = pts[i + 1];
    const after = pts[Math.min(i + 2, segments)];
    const c1x = curr[0] + (next[0] - prev[0]) / 6;
    const c1y = curr[1] + (next[1] - prev[1]) / 6;
    const c2x = next[0] - (after[0] - curr[0]) / 6;
    const c2y = next[1] - (after[1] - curr[1]) / 6;
    d += ` C${r(c1x)},${r(c1y)} ${r(c2x)},${r(c2y)} ${r(next[0])},${r(next[1])}`;
  }
  if (closeY !== null) {
    d += ` L${r(x1)},${closeY} L${r(x0)},${closeY} Z`;
  }
  return d;
}

function waveValues(makeD, startPhase = 0, steps = 8, direction = 1) {
  const values = [];
  for (let k = 0; k < steps; k += 1) {
    values.push(makeD(startPhase + (direction * k) / steps));
  }
  values.push(values[0]);
  return values.join(";");
}

function WaveFlow({ makeD, dur, startPhase = 0, direction = 1 }) {
  return (
    <animate
      attributeName="d"
      dur={dur}
      repeatCount="indefinite"
      values={waveValues(makeD, startPhase, 8, direction)}
    />
  );
}

function WavesDecoration({ isDark }) {
  const fillBack = (p) => wavePathD({ y: 168, amp: 18, phase: p, closeY: 240 });
  const fillMid = (p) => wavePathD({ y: 190, amp: 19, phase: p, closeY: 240 });
  const fillFront = (p) => wavePathD({ y: 210, amp: 16, phase: p, closeY: 240 });
  const crestA = (p) => wavePathD({ y: 170, amp: 20, phase: p, x0: -20, x1: 1460 });
  const crestB = (p) => wavePathD({ y: 180, amp: 17, phase: p, x0: -20, x1: 1460 });
  const accent = (p) => wavePathD({ y: 168, amp: 14, phase: p, x0: 820, x1: 1460 });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-52"
    >
      <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={isDark ? "ca-fw-d1" : "ca-fw-l1"} x1="0" y1="0" x2="1" y2="0">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="38%" stopColor="#6C63FF" />
                <stop offset="72%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#FFB547" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#93C5FD" />
                <stop offset="55%" stopColor="#BFDBFE" />
                <stop offset="100%" stopColor="#C0AAFE" />
              </>
            )}
          </linearGradient>
          <linearGradient id={isDark ? "ca-fw-d2" : "ca-fw-l2"} x1="0" y1="0" x2="1" y2="0">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#2DD4A7" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#6C63FF" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="60%" stopColor="#93C5FD" />
                <stop offset="100%" stopColor="#383ACF" />
              </>
            )}
          </linearGradient>
        </defs>

        <path
          d={fillBack(0)}
          fill={`url(#${isDark ? "ca-fw-d1" : "ca-fw-l1"})`}
          opacity={isDark ? 0.14 : 0.48}
        >
          <WaveFlow makeD={fillBack} dur="5.2s" />
        </path>

        <path
          d={fillMid(0.35)}
          fill={`url(#${isDark ? "ca-fw-d2" : "ca-fw-l2"})`}
          opacity={isDark ? 0.18 : 0.3}
        >
          <WaveFlow makeD={fillMid} dur="4.4s" startPhase={0.35} direction={-1} />
        </path>

        <path
          d={fillFront(0.65)}
          fill={`url(#${isDark ? "ca-fw-d1" : "ca-fw-l1"})`}
          opacity={isDark ? 0.12 : 0.56}
        >
          <WaveFlow makeD={fillFront} dur="3.8s" startPhase={0.65} />
        </path>

        <path
          d={crestA(0.1)}
          fill="none"
          stroke={`url(#${isDark ? "ca-fw-d1" : "ca-fw-l2"})`}
          strokeWidth={isDark ? 2.5 : 3}
          opacity={isDark ? 0.88 : 0.85}
        >
          <WaveFlow makeD={crestA} dur="4.6s" startPhase={0.1} />
        </path>

        <path
          d={crestB(0.45)}
          fill="none"
          stroke={`url(#${isDark ? "ca-fw-d2" : "ca-fw-l2"})`}
          strokeWidth="2"
          opacity={isDark ? 0.72 : 0.55}
        >
          <WaveFlow makeD={crestB} dur="5.4s" startPhase={0.45} direction={-1} />
        </path>

        <path
          d={accent(0.5)}
          fill="none"
          stroke={isDark ? "#FFB547" : "#3244E6"}
          strokeWidth="2.2"
          opacity={isDark ? 0.85 : 0.8}
        >
          <WaveFlow makeD={accent} dur="4.8s" startPhase={0.5} direction={-1} />
        </path>
      </svg>
    </div>
  );
}

function Footer() {
  const { isDark } = useTheme();

  return (
    <footer
      className="relative mt-auto overflow-hidden border-t"
      style={
        isDark
          ? {
              background:
                "linear-gradient(180deg, #070B17 0%, #0B1124 55%, #070B18 100%)",
              borderColor: "rgba(108, 99, 255, 0.25)",
              color: "#F4F6FB",
            }
          : {
              backgroundColor: "#FFFFFF",
              borderColor: "#E2E8F0",
              color: "#0F172A",
            }
      }
    >
      {/* Layered Corner Aurora / Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(760px 380px at 0% 0%, rgba(108, 99, 255, 0.22), transparent 62%), radial-gradient(780px 480px at 100% 10%, rgba(56, 189, 248, 0.16), transparent 64%), radial-gradient(660px 360px at 94% 100%, rgba(255, 181, 71, 0.16), transparent 60%), radial-gradient(620px 340px at 6% 100%, rgba(45, 212, 167, 0.14), transparent 62%)"
            : "radial-gradient(760px 380px at 2% 0%, rgba(59, 130, 246, 0.16), transparent 62%), radial-gradient(720px 460px at 98% 12%, rgba(147, 197, 253, 0.38), transparent 65%), radial-gradient(640px 380px at 92% 100%, rgba(249, 115, 22, 0.14), transparent 60%), radial-gradient(560px 320px at 8% 100%, rgba(59, 130, 246, 0.1), transparent 60%)",
        }}
      />

      {/* Rotating Dotted Orbital Globe */}
      <GlobeDecoration isDark={isDark} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-10 lg:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:gap-8">
          <section className="max-w-md">
            <NavLink
              to="/"
              aria-label="7CodeArena home"
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
            >
              <img
                src="/7CodeArenaLogo.webp"
                alt="7CodeArena"
                className="h-16 w-auto shrink-0 object-contain md:h-20"
              />
              <span>
                <span
                  className="block font-heading text-2xl leading-none font-extrabold tracking-tight md:text-3xl"
                  style={{ color: isDark ? "#F4F6FB" : "#0F172A" }}
                >
                  7CODE<span style={{ color: isDark ? "#2DD4A7" : "#00B8A3" }}>ARENA</span>
                </span>
                <span
                  className="mt-1.5 block font-code text-[11px] font-semibold tracking-[0.42em]"
                  style={{ color: isDark ? "#9AA5C3" : "#64748B" }}
                >
                  PRIVATE LIMITED
                </span>
              </span>
            </NavLink>

            <p
              className="mt-6 max-w-sm text-sm leading-relaxed"
              style={{ color: isDark ? "#9AA5C3" : "#475569" }}
            >
              Building communities, skills, and opportunities for the next
              generation of coders, creators, and problem solvers.
            </p>

            <ul className="mt-6 space-y-4">
              <ContactRow isDark={isDark} icon={<MapPin className="h-5 w-5" />}>
                Nawab Ganj, Katra, Patna City, Sampatchak, Patna - 800008, Bihar
              </ContactRow>
              <ContactRow isDark={isDark} icon={<Mail className="h-5 w-5" />}>
                <a
                  href="mailto:support@7codearena.com"
                  className="hover:underline"
                  style={{ color: isDark ? "#F4F6FB" : "#0F172A" }}
                >
                  support@7codearena.com
                </a>
              </ContactRow>
              <ContactRow isDark={isDark} icon={<MessageCircle className="h-5 w-5" />}>
                <a
                  href="https://wa.me/919279666140"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: isDark ? "#F4F6FB" : "#0F172A" }}
                >
                  +91 92796 66140
                </a>
                <span
                  className="block text-xs italic"
                  style={{ color: isDark ? "#9AA5C3" : "#64748B" }}
                >
                  (WhatsApp only)
                </span>
              </ContactRow>
            </ul>
          </section>

          <section
            className="lg:border-l lg:pl-8"
            style={{ borderColor: isDark ? "rgba(108, 128, 178, 0.2)" : "#E2E8F0" }}
          >
            <FooterHeading>Navigation</FooterHeading>
            <nav aria-label="Footer navigation">
              {navigationLinks.map((item) => (
                <FooterLink key={item.label} href={item.href} isDark={isDark}>
                  {item.label}
                </FooterLink>
              ))}
            </nav>
          </section>

          <section
            className="lg:border-l lg:pl-8"
            style={{ borderColor: isDark ? "rgba(108, 128, 178, 0.2)" : "#E2E8F0" }}
          >
            <FooterHeading>Legal</FooterHeading>
            <nav aria-label="Legal navigation">
              {legalLinks.map((item) => (
                <FooterLink key={item.label} href={item.href} isDark={isDark}>
                  {item.label}
                </FooterLink>
              ))}
            </nav>
          </section>

          <section
            className="lg:border-l lg:pl-8"
            style={{ borderColor: isDark ? "rgba(108, 128, 178, 0.2)" : "#E2E8F0" }}
          >
            <FooterHeading>Support</FooterHeading>
            <nav aria-label="Support navigation">
              {supportLinks.map((item) => (
                <FooterLink key={item.label} href={item.href} isDark={isDark}>
                  {item.label}
                </FooterLink>
              ))}
            </nav>
          </section>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-14">
          <section>
            <FooterHeading>Follow us On</FooterHeading>
            <div className="flex flex-wrap gap-4">
              {followUsOnLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="group flex w-24 flex-col items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                >
                  <span
                    className="flex h-16 w-24 items-center justify-center rounded-xl border backdrop-blur-md transition-transform duration-200 group-hover:-translate-y-1"
                    style={
                      isDark
                        ? {
                            backgroundColor: "rgba(20, 27, 48, 0.78)",
                            borderColor: "rgba(108, 99, 255, 0.28)",
                            boxShadow:
                              "inset 0 1px 0 rgba(255,255,255,0.08), 0 8px 24px rgba(3, 6, 18, 0.45)",
                          }
                        : {
                            backgroundColor: "#FFFFFF",
                            borderColor: "#E2E8F0",
                            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
                          }
                    }
                  >
                    <img
                      src={item.icon}
                      alt=""
                      className={`h-8 w-8 object-contain transition-transform duration-200 group-hover:scale-110 ${
                        isDark && item.invertInDark ? "invert" : ""
                      }`}
                    />
                  </span>
                  <span
                    className="text-xs font-medium"
                    style={{ color: isDark ? "#CBD5EE" : "#334155" }}
                  >
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section>
            <FooterHeading>Join Our Channels</FooterHeading>
            <div className="flex flex-col gap-4 sm:flex-row">
              {channelLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="group flex flex-1 items-center gap-4 rounded-2xl border px-5 py-4 backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                  style={
                    isDark
                      ? {
                          backgroundColor: "rgba(20, 27, 48, 0.78)",
                          borderColor: `color-mix(in srgb, ${item.accent} 34%, transparent)`,
                          boxShadow:
                            "inset 0 1px 0 rgba(255,255,255,0.08), 0 8px 24px rgba(3, 6, 18, 0.45)",
                        }
                      : {
                          backgroundColor: "#FFFFFF",
                          borderColor: "#E2E8F0",
                          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
                        }
                  }
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border"
                    style={
                      isDark
                        ? {
                            backgroundColor: "rgba(11, 16, 32, 0.85)",
                            borderColor: `color-mix(in srgb, ${item.accent} 35%, transparent)`,
                          }
                        : {
                            backgroundColor: "#FFFFFF",
                            borderColor: "#E2E8F0",
                            boxShadow: "0 1px 3px rgba(15, 23, 42, 0.08)",
                          }
                    }
                  >
                    <img src={item.icon} alt="" className="h-7 w-7 object-contain" />
                  </span>
                  <span className="min-w-0">
                    <span
                      className="block font-heading text-sm font-bold"
                      style={{ color: isDark ? "#F4F6FB" : "#0F172A" }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="block text-xs"
                      style={{ color: isDark ? "#9AA5C3" : "#64748B" }}
                    >
                      {item.subtitle}
                    </span>
                  </span>
                  <ChevronRight
                    className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: isDark ? item.accent : "#94A3B8" }}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Flowing Waves & Legal Strip */}
      <div className="relative z-10 mt-14 pt-12">
        <WavesDecoration isDark={isDark} />
        <div
          className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 pb-6 text-xs sm:flex-row sm:px-6 lg:px-10"
          style={{ color: isDark ? "#CBD5EE" : "#475569" }}
        >
          <p>
            © {new Date().getFullYear()} 7CodeArena Private Limited. All Rights
            Reserved.
          </p>
          <p
            className="flex items-center gap-2 font-heading font-semibold"
            style={{ color: isDark ? "#F4F6FB" : "#1E293B" }}
          >
            <span>Battle Today</span>
            <span aria-hidden="true" style={{ color: isDark ? "#6C63FF" : "#94A3B8" }}>
              |
            </span>
            <span>Hired Tomorrow</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
