import { useState, useEffect } from "react";
import { NavLink } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  Globe,
  Heart,
  Rocket,
  Swords,
} from "lucide-react";
import axiosClient from "../../../utils/axiosClient";
import { ArenaCard, SectionHeader } from "../../ui";

const VISION_ICON_MAP = {
  "🚀": Rocket,
  "⚔️": Swords,
  "🌐": Globe,
};

function VisionIcon({ icon, index }) {
  const Icon =
    VISION_ICON_MAP[icon] || [Rocket, Swords, Globe][index % 3] || Rocket;
  return <Icon size={17} aria-hidden="true" style={{ color: "var(--ca-primary)" }} />;
}

const RecommendSection = () => {
  const [activeTab, setActiveTab] = useState("insights");
  const [recommendationsData, setRecommendationsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        const res = await axiosClient.get("/recommendations/getrecommendations");
        const list = res.data?.data || res.data || [];
        setRecommendationsData(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error("Failed to fetch recommendation sections:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  const insightsRecord =
    recommendationsData.find((r) => r.sectionType === "insights") || {};
  const partnersRecord =
    recommendationsData.find((r) => r.sectionType === "partners") || {};
  const accreditationsRecord =
    recommendationsData.find((r) => r.sectionType === "accreditations") || {};
  const teamRecord =
    recommendationsData.find((r) => r.sectionType === "team") || {};

  const tabs = [
    { key: "insights", label: "Founder Insights" },
    { key: "partners", label: "Partnerships & Accreditations" },
    { key: "team", label: "Team Recognition & Voices" },
  ];

  return (
    <section
      className="py-16 sm:py-24"
      style={{
        backgroundColor: "var(--ca-bg)",
      }}
    >
      <div className="ca-container">
        <SectionHeader
          eyebrow="About 7CodeArena"
          title="Built for developers, backed by vision"
          subtitle="Explore founder insights, ecosystem collaborations, official accreditations, and the team behind 7CodeArena."
        />

        {/* Accessible Underline Tabs */}
        <div
          role="tablist"
          aria-label="About 7CodeArena sections"
          className="mt-10 flex flex-wrap justify-center gap-2 border-b pb-0"
          style={{ borderColor: "var(--ca-border)" }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className="relative px-4 py-3 text-sm font-heading font-semibold cursor-pointer transition-opacity duration-150"
                style={{
                  color: isActive ? "var(--ca-text)" : "var(--ca-text-muted)",
                  marginBottom: "-1px",
                }}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="aboutTabIndicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-0.5"
                    style={{ backgroundColor: "var(--ca-primary)" }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-10 min-h-[380px]">
          {loading ? (
            <div
              className="flex items-center justify-center py-20 text-sm"
              style={{ color: "var(--ca-text-muted)" }}
            >
              Loading ecosystem insights...
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeTab === "insights" && (
                  <InsightsView data={insightsRecord.founder} />
                )}

                {activeTab === "partners" && (
                  <PartnersView
                    partnersList={partnersRecord.partners}
                    accreditationsList={accreditationsRecord.accreditations}
                  />
                )}

                {activeTab === "team" && (
                  <TeamView teamMembersList={teamRecord.teamMembers} />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
};

/* --- Sub-components --- */

const PartnersView = ({ partnersList, accreditationsList }) => {
  const partners = partnersList?.length ? partnersList : [1, 2, 3, 4];
  const accreditations = accreditationsList?.length ? accreditationsList : [];

  return (
    <div className="space-y-8">
      {/* Strategic & Ecosystem Partners */}
      <ArenaCard interactive={false} className="p-6 sm:p-10">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span
            className="inline-flex rounded-full border px-3 py-1 font-code text-[11px] font-semibold uppercase tracking-[0.16em]"
            style={{
              borderColor: "var(--ca-border-strong)",
              backgroundColor: "var(--ca-primary-soft)",
              color: "var(--ca-primary)",
            }}
          >
            Collaborations &amp; Ecosystem
          </span>
          <p
            className="text-sm mt-3"
            style={{ color: "var(--ca-text-muted)" }}
          >
            Empowering developer growth through future-ready industry alliances.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {partners.map((partner, i) => (
            <div
              key={partner._id || i}
              className="flex flex-col items-center justify-center rounded-2xl border border-dashed p-5 text-center transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                borderColor: "var(--ca-border-strong)",
                backgroundColor: "var(--ca-bg-alt)",
              }}
            >
              <div
                className="mb-3 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border"
                style={{
                  borderColor: "var(--ca-border)",
                  backgroundColor: "var(--ca-surface)",
                  color: "var(--ca-text-muted)",
                }}
              >
                {partner.logoUrl ? (
                  <img
                    src={partner.logoUrl}
                    alt={partner.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-code text-xs font-semibold">Logo</span>
                )}
              </div>
              <span
                className="font-heading text-sm font-semibold"
                style={{ color: "var(--ca-text)" }}
              >
                {partner.name || "Partnering Soon"}
              </span>
              <span
                className="mt-0.5 text-xs"
                style={{ color: "var(--ca-text-muted)" }}
              >
                {partner.category || "Ecosystem Ally"}
              </span>
            </div>
          ))}
        </div>
      </ArenaCard>

      {/* Official Accreditations & Certificates */}
      <ArenaCard interactive={false} className="p-6 sm:p-10">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span
            className="inline-flex rounded-full border px-3 py-1 font-code text-[11px] font-semibold uppercase tracking-[0.16em]"
            style={{
              borderColor: "rgba(45, 212, 167, 0.4)",
              backgroundColor: "var(--ca-success-soft)",
              color: "var(--ca-success)",
            }}
          >
            Legal &amp; Government Recognition
          </span>
          <p
            className="text-sm mt-3"
            style={{ color: "var(--ca-text-muted)" }}
          >
            7CodeArena Private Limited is officially registered, recognized, and
            compliant.
          </p>
        </div>

        {accreditations.length === 0 ? (
          <p
            className="text-center text-sm py-8"
            style={{ color: "var(--ca-text-muted)" }}
          >
            Recognition records will appear here once published.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {accreditations.map((item, idx) => (
              <div
                key={item._id || idx}
                className="flex flex-col justify-between rounded-2xl border p-5"
                style={{
                  borderColor: "var(--ca-border)",
                  backgroundColor: "var(--ca-bg-alt)",
                }}
              >
                <div>
                  <div
                    className="relative mb-4 h-32 w-full overflow-hidden rounded-xl border"
                    style={{
                      borderColor: "var(--ca-border)",
                      backgroundColor: "var(--ca-surface)",
                    }}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 font-code text-[10px] text-white">
                      Watermarked
                    </span>
                  </div>
                  <span
                    className="mb-1.5 inline-block rounded px-2 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: "var(--ca-success-soft)",
                      color: "var(--ca-success)",
                    }}
                  >
                    {item.badgeText}
                  </span>
                  <p
                    className="font-heading text-sm font-bold"
                    style={{ color: "var(--ca-text)" }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: "var(--ca-text-muted)" }}
                  >
                    {item.description}
                  </p>
                </div>
                <div
                  className="mt-4 flex items-center justify-between border-t pt-3 text-xs font-medium"
                  style={{
                    borderColor: "var(--ca-border)",
                    color: "var(--ca-text-muted)",
                  }}
                >
                  <span>{item.statusText || "Status: Active"}</span>
                  <span
                    className="font-semibold"
                    style={{ color: "var(--ca-success)" }}
                  >
                    {item.verificationBadge || "Verified"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </ArenaCard>
    </div>
  );
};

const InsightsView = ({ data }) => {
  const founder = data || {
    name: "Saket Kumar (SKy)",
    role: "Founder & CEO",
    tagline: "7CodeArena",
    image: "/founder.png",
    examBadge: { exam: "NIMCET 2023", rank: "AIR 399" },
    socials: {
      instagram: "https://www.instagram.com/im_sa_ket/",
      linkedin: "https://www.linkedin.com/in/saket-sky/",
      email: "mailto:ceo@7codearena.com",
      topmate: "https://topmate.io/ceo_7codearena/",
    },
    visions: [
      {
        icon: "🚀",
        title: "A Global Developer Ecosystem",
        description:
          "Building 7CodeArena where learning, competitive coding, esports-style battles, and career opportunities come together.",
      },
      {
        icon: "⚔️",
        title: "Making Coding Competitive",
        description:
          "Transforming problem-solving through real-time competition, skill, strategy, rankings, and rewards.",
      },
      {
        icon: "🌐",
        title: "From Skills to Opportunities",
        description:
          "Connecting developers with opportunities through verified skills, talent discovery, and global recruitment.",
      },
    ],
  };

  return (
    <ArenaCard interactive={false} className="overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* LEFT — FOUNDER PROFILE */}
        <div
          className="md:col-span-5 flex flex-col items-center justify-between p-6 sm:p-8 md:border-r border-b md:border-b-0"
          style={{
            backgroundColor: "var(--ca-bg-alt)",
            borderColor: "var(--ca-border)",
          }}
        >
          <div className="flex flex-col items-center w-full">
            <div className="relative w-full max-w-[260px]">
              <div
                className="relative aspect-square overflow-hidden rounded-2xl border"
                style={{
                  borderColor: "var(--ca-border-strong)",
                  backgroundColor: "var(--ca-surface)",
                }}
              >
                <img
                  src={founder.image || "/founder.png"}
                  alt={founder.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                  <p className="font-heading text-base font-bold text-white">
                    {founder.role || "Founder & CEO"}
                  </p>
                  <p className="text-xs text-white/80">
                    {founder.tagline || "7CodeArena"}
                  </p>
                </div>
              </div>

              <div
                className="mx-auto -mt-5 relative z-10 w-fit rounded-xl border px-4 py-2 text-center"
                style={{
                  backgroundColor: "var(--ca-surface)",
                  borderColor: "var(--ca-border-strong)",
                  boxShadow: "var(--ca-shadow-sm)",
                }}
              >
                <p
                  className="font-code text-[10px] font-medium uppercase tracking-wider"
                  style={{ color: "var(--ca-text-muted)" }}
                >
                  {founder.examBadge?.exam || "NIMCET 2023"}
                </p>
                <p
                  className="font-heading text-xs font-bold"
                  style={{ color: "var(--ca-text)" }}
                >
                  {founder.examBadge?.rank || "AIR 399"}
                </p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p
                className="font-code text-[11px] uppercase tracking-[0.16em] font-semibold"
                style={{ color: "var(--ca-text-muted)" }}
              >
                Connect with the Founder
              </p>
              <p
                className="mt-1 text-xs"
                style={{ color: "var(--ca-text-muted)" }}
              >
                Follow the journey of 7CodeArena
              </p>

              <div className="mt-4 flex items-center justify-center gap-3">
                {founder.socials?.instagram && (
                  <a
                    href={founder.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-150 hover:-translate-y-0.5"
                    style={{
                      borderColor: "var(--ca-border-strong)",
                      backgroundColor: "var(--ca-surface)",
                    }}
                  >
                    <img
                      src="/instagram.webp"
                      alt=""
                      className="h-4 w-4 object-contain"
                    />
                  </a>
                )}
                {founder.socials?.linkedin && (
                  <a
                    href={founder.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-150 hover:-translate-y-0.5"
                    style={{
                      borderColor: "var(--ca-border-strong)",
                      backgroundColor: "var(--ca-surface)",
                    }}
                  >
                    <img
                      src="/linkedin.svg"
                      alt=""
                      className="h-4 w-4 object-contain"
                    />
                  </a>
                )}
                {founder.socials?.email && (
                  <a
                    href={founder.socials.email}
                    aria-label="Email"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-150 hover:-translate-y-0.5"
                    style={{
                      borderColor: "var(--ca-border-strong)",
                      backgroundColor: "var(--ca-surface)",
                    }}
                  >
                    <img
                      src="/mail.png"
                      alt=""
                      className="h-4 w-4 object-contain"
                    />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div
            className="mt-8 flex w-full items-center justify-center md:justify-start gap-1.5 border-t pt-4 text-xs"
            style={{
              borderColor: "var(--ca-border)",
              color: "var(--ca-text-muted)",
            }}
          >
            <span>Made with</span>
            <Heart
              size={13}
              aria-label="love"
              className="ca-heartbeat shrink-0"
              style={{ color: "#FF6B6B", fill: "#FF6B6B" }}
            />
            <span>Developed by</span>
            <span
              className="font-heading font-bold"
              style={{ color: "var(--ca-success)" }}
            >
              SKy
            </span>
          </div>
        </div>

        {/* RIGHT — FOUNDER VISION */}
        <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="h-0.5 w-6"
              style={{ backgroundColor: "var(--ca-primary)" }}
            />
            <span
              className="font-code text-[11px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: "var(--ca-primary)" }}
            >
              Founder&apos;s Vision
            </span>
          </div>

          <h3
            className="font-heading text-2xl sm:text-3xl font-bold tracking-tight leading-tight"
            style={{ color: "var(--ca-text)" }}
          >
            Building the future of{" "}
            <span style={{ color: "var(--ca-success)" }}>
              developer ecosystems.
            </span>
          </h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Founder & CEO",
              "NIMCET 2023 • AIR 399",
              "NIT Kurukshetra • Former MCA Student",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border px-3 py-1 text-xs font-medium"
                style={{
                  borderColor: "var(--ca-border)",
                  backgroundColor: "var(--ca-bg-alt)",
                  color: "var(--ca-text-secondary)",
                }}
              >
                {pill}
              </span>
            ))}
            <span
              className="rounded-full border px-3 py-1 text-xs font-semibold"
              style={{
                borderColor: "rgba(45, 212, 167, 0.4)",
                backgroundColor: "var(--ca-success-soft)",
                color: "var(--ca-success)",
              }}
            >
              Seed-Funded Startup
            </span>
          </div>

          <div className="mt-6 space-y-4">
            {founder.visions?.map((vision, idx) => (
              <div key={idx} className="flex gap-3.5">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: "var(--ca-border)",
                    backgroundColor: "var(--ca-primary-soft)",
                  }}
                >
                  <VisionIcon icon={vision.icon} index={idx} />
                </div>
                <div>
                  <h4
                    className="font-heading text-sm font-bold"
                    style={{ color: "var(--ca-text)" }}
                  >
                    {vision.title}
                  </h4>
                  <p
                    className="mt-0.5 text-sm leading-relaxed"
                    style={{ color: "var(--ca-text-muted)" }}
                  >
                    {vision.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="flex gap-3.5 pt-2">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                style={{
                  borderColor: "rgba(255, 181, 71, 0.4)",
                  backgroundColor: "rgba(255, 181, 71, 0.14)",
                  color: "var(--ca-cta)",
                }}
              >
                <Calendar size={16} aria-hidden="true" />
              </div>
              <div>
                <a
                  href={
                    founder.socials?.topmate ||
                    "https://topmate.io/ceo_7codearena/"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-heading text-sm font-bold hover:underline"
                  style={{ color: "var(--ca-text)" }}
                >
                  <span>Book a Call with Me!</span>
                  <span
                    className="inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-code text-[10px] font-semibold"
                    style={{
                      borderColor: "var(--ca-border-strong)",
                      color: "var(--ca-cta)",
                    }}
                  >
                    topmate <ExternalLink size={10} aria-hidden="true" />
                  </span>
                </a>
                <p
                  className="mt-0.5 text-sm leading-relaxed"
                  style={{ color: "var(--ca-text-muted)" }}
                >
                  Let&apos;s Discuss about Startup Ideas, Career, Funding &amp;
                  Partnerships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ArenaCard>
  );
};

const TeamView = ({ teamMembersList }) => {
  const teamMembers = teamMembersList?.length
    ? teamMembersList
    : [
        {
          id: 1,
          name: "Team Member Name",
          position: "Lead Software Developer",
          employmentType: "Full-Time",
          period: "Jan 2024 - Present",
          image: "/team-1.png",
          feedback:
            "“Building scalable systems and robust architecture at 7CodeArena has been an incredible journey of innovation and growth.”",
          socials: {
            github: "https://github.com/",
            instagram: "https://www.instagram.com/",
            linkedin: "https://www.linkedin.com/",
            email: "mailto:dev@7codearena.com",
          },
        },
      ];

  return (
    <ArenaCard interactive={false} className="p-6 sm:p-10">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span
          className="inline-flex rounded-full border px-3 py-1 font-code text-[11px] font-semibold uppercase tracking-[0.16em]"
          style={{
            borderColor: "var(--ca-border-strong)",
            backgroundColor: "var(--ca-primary-soft)",
            color: "var(--ca-primary)",
          }}
        >
          People &amp; Culture
        </span>
        <p
          className="text-sm mt-3"
          style={{ color: "var(--ca-text-muted)" }}
        >
          Meet the minds driving excellence and innovation at 7CodeArena Private
          Limited.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {teamMembers.map((member, idx) => (
          <div
            key={member._id || member.id || idx}
            className="flex flex-col justify-between rounded-2xl border p-5"
            style={{
              borderColor: "var(--ca-border)",
              backgroundColor: "var(--ca-bg-alt)",
            }}
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border"
                  style={{
                    borderColor: "var(--ca-border-strong)",
                    backgroundColor: "var(--ca-surface)",
                  }}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <div className="min-w-0">
                  <p
                    className="font-heading text-sm font-bold truncate"
                    style={{ color: "var(--ca-text)" }}
                  >
                    {member.name}
                  </p>
                  <p
                    className="text-xs font-semibold truncate"
                    style={{ color: "var(--ca-success)" }}
                  >
                    {member.position}
                  </p>
                  <p
                    className="text-[11px] mt-0.5 truncate"
                    style={{ color: "var(--ca-text-muted)" }}
                  >
                    7CodeArena Private Limited
                  </p>
                </div>
              </div>

              <div
                className="mb-4 flex items-center justify-between rounded-lg border px-3 py-1.5 text-xs"
                style={{
                  borderColor: "var(--ca-border)",
                  backgroundColor: "var(--ca-surface)",
                  color: "var(--ca-text-muted)",
                }}
              >
                <span
                  className="font-semibold"
                  style={{ color: "var(--ca-primary)" }}
                >
                  {member.employmentType}
                </span>
                <span className="font-code text-[11px]">{member.period}</span>
              </div>

              <blockquote
                className="mb-5 rounded-xl border p-4 text-sm italic leading-relaxed"
                style={{
                  borderColor: "var(--ca-border)",
                  backgroundColor: "var(--ca-surface)",
                  color: "var(--ca-text-secondary)",
                }}
              >
                {member.feedback}
              </blockquote>
            </div>

            <div
              className="flex items-center justify-between border-t pt-4"
              style={{ borderColor: "var(--ca-border)" }}
            >
              <span
                className="font-code text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: "var(--ca-text-muted)" }}
              >
                Connect
              </span>
              <div className="flex items-center gap-2">
                {member.socials?.github && (
                  <a
                    href={member.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: "var(--ca-border-strong)",
                      backgroundColor: "var(--ca-surface)",
                      color: "var(--ca-text)",
                    }}
                  >
                    <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </a>
                )}
                {member.socials?.instagram && (
                  <a
                    href={member.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: "var(--ca-border-strong)",
                      backgroundColor: "var(--ca-surface)",
                    }}
                  >
                    <img
                      src="/instagram.webp"
                      alt=""
                      className="h-3.5 w-3.5 object-contain"
                    />
                  </a>
                )}
                {member.socials?.linkedin && (
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: "var(--ca-border-strong)",
                      backgroundColor: "var(--ca-surface)",
                    }}
                  >
                    <img
                      src="/linkedin.svg"
                      alt=""
                      className="h-3.5 w-3.5 object-contain"
                    />
                  </a>
                )}
                {member.socials?.email && (
                  <a
                    href={member.socials.email}
                    aria-label="Email"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: "var(--ca-border-strong)",
                      backgroundColor: "var(--ca-surface)",
                    }}
                  >
                    <img
                      src="/mail.png"
                      alt=""
                      className="h-3.5 w-3.5 object-contain"
                    />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        className="flex flex-col items-center justify-center border-t pt-8 text-center"
        style={{ borderColor: "var(--ca-border)" }}
      >
        <p
          className="text-sm mb-4"
          style={{ color: "var(--ca-text-muted)" }}
        >
          Interested in building the future of developer ecosystems with us?
        </p>
        <NavLink to="/join/team" className="ca-btn ca-btn-md ca-btn-primary">
          <span>Join Our Team</span>
          <ArrowRight size={16} aria-hidden="true" />
        </NavLink>
      </div>
    </ArenaCard>
  );
};

export default RecommendSection;
