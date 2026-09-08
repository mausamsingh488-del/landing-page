import React, { useState } from "react";

const RecommendSection = () => {
  // Founder Insights first/default
  const [activeTab, setActiveTab] = useState("insights");

  const tabs = [
    { key: "insights", label: "Founder Insights" },
    { key: "partners", label: "Partners & Certifications" },
    { key: "team", label: "Team Recognition" },
  ];

  return (
    <section className="py-6 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Tab Buttons */}
        <div className="flex justify-center space-x-8 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-2 border-b-2 cursor-pointer font-bold transition-all ${
                activeTab === tab.key
                  ? "border-[#00b8a3] text-[#00b8a3]"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">

          {/* Founder Insights - LIVE */}
          {activeTab === "insights" && <InsightsView />}

          {/* Partners - COMING SOON */}
          {activeTab === "partners" && (
            <ComingSoonWrapper>
              <PartnersView />
            </ComingSoonWrapper>
          )}

          {/* Team - COMING SOON */}
          {activeTab === "team" && (
            <ComingSoonWrapper>
              <TeamView />
            </ComingSoonWrapper>
          )}

        </div>
      </div>
    </section>
  );
};


// --- Coming Soon Wrapper ---

const ComingSoonWrapper = ({ children }) => (
  <div className="relative min-h-[400px] overflow-hidden rounded-3xl">

    {/* Existing content - blurred */}
    <div className="blur-md opacity-60 pointer-events-none select-none">
      {children}
    </div>

    {/* Coming Soon Overlay */}
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/45 backdrop-blur-sm">

      <div className="text-center px-6">

        <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-gray-900 text-white text-[10px] font-bold tracking-[0.2em] uppercase shadow-lg">
          7CodeArena
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
          Coming Soon
        </h2>

        <p className="mt-3 text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
          We're working on something amazing. Stay tuned!
        </p>

      </div>

    </div>
  </div>
);


// --- Sub-components ---

const PartnersView = () => (
  <div className="grid md:grid-cols-3 gap-8">
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center"
      >
        <div className="w-16 h-16 bg-gray-100 mx-auto rounded-full mb-4" />

        <h3 className="font-black text-lg mb-2">
          DPIIT Certified
        </h3>

        <p className="text-gray-500 text-sm">
          Recognized under the Startup India initiative for innovation.
        </p>
      </div>
    ))}
  </div>
);


const InsightsView = () => (
  <section className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
    <div className="grid md:grid-cols-2 items-center">

      {/* =========================================================
          LEFT — FOUNDER PROFILE + SOCIAL
      ========================================================= */}
      <div className="relative flex flex-col items-center p-5 md:p-7 bg-gradient-to-br from-gray-50 via-white to-teal-50/40">

        {/* Decorative glow */}
        <div className="absolute top-4 left-6 w-24 h-24 bg-teal-200/20 rounded-full blur-2xl" />
        <div className="absolute bottom-16 right-6 w-28 h-28 bg-blue-200/20 rounded-full blur-2xl" />

        {/* Founder image */}
        <div className="relative w-full max-w-[270px]">

          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-lg border border-white">

            <img
              src="/founder.jpg"
              alt="Founder & CEO of 7CodeArena"
              className="w-full h-full object-cover"
            />

            {/* Image overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent p-4">
              <p className="text-white text-base font-bold">
                Founder & CEO
              </p>

              <p className="text-white/80 text-xs mt-0.5">
                7CodeArena
              </p>
            </div>
          </div>

          {/* Founder badge */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-md border border-gray-100 px-4 py-2 whitespace-nowrap">
            <p className="text-[10px] text-gray-400 font-medium text-center">
              NIMCET 2023
            </p>

            <p className="text-xs font-black text-gray-800 text-center">
              AIR 399
            </p>
          </div>

        </div>

        {/* =====================================================
            CONNECT WITH FOUNDER
        ===================================================== */}
        <div className="relative mt-8 flex flex-col items-center">

          <p className="text-[10px] uppercase tracking-[0.18em] font-bold text-gray-400">
            Connect with the Founder
          </p>

          <p className="text-xs text-gray-500 mt-1">
            Follow the journey of 7CodeArena
          </p>

          {/* Social links */}
          <div className="flex items-center gap-2.5 mt-3">

            {/* Instagram */}
            <a
              href="https://www.instagram.com/im_sa_ket/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:border-[#00b8a3] hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200"
            >
              <img
                src="/instagram.webp"
                alt="Instagram"
                className="w-4 h-4 object-contain"
              />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/saket-sky/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:border-[#00b8a3] hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200"
            >
              <img
                src="/linkedin.svg"
                alt="LinkedIn"
                className="w-4 h-4 object-contain"
              />
            </a>

            {/* Email */}
            <a
              href="mailto:ceo@7codearena.com"
              aria-label="Email"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:border-[#00b8a3] hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200"
            >
              <img
                src="/mail.png"
                alt="Email"
                className="w-4 h-4 object-contain"
              />
            </a>

          </div>
        </div>

      </div>


      {/* =========================================================
          RIGHT — FOUNDER VISION
      ========================================================= */}
      <div className="p-6 md:p-7">

        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-2">
          <span className="w-7 h-[2px] bg-[#00b8a3]" />

          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#00b8a3]">
            Founder’s Vision
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-gray-900 leading-tight">
          Building the future of
          <span className="text-[#00b8a3]">
            {" "}developer ecosystems.
          </span>
        </h2>

        {/* Founder credentials */}
        <div className="mt-3 flex flex-wrap gap-1.5">

          <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-[10px] font-semibold">
            Founder & CEO
          </span>

          <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-[10px] font-semibold">
            NIMCET 2023 • AIR 399
          </span>

          <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-[10px] font-semibold">
            NIT Kurukshetra • Former MCA Student
          </span>

          <span className="px-2.5 py-1 rounded-full bg-teal-50 text-[#008f80] text-[10px] font-semibold">
            Seed-Funded Startup
          </span>

        </div>

        {/* Vision */}
        <div className="mt-5 space-y-3.5">

          {/* Vision 1 */}
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-sm">
              🚀
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-0.5">
                A Global Developer Ecosystem
              </h3>

              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                Building 7CodeArena where learning, competitive coding,
                esports-style battles, and career opportunities come together.
              </p>
            </div>
          </div>

          {/* Vision 2 */}
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-sm">
              ⚔️
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-0.5">
                Making Coding Competitive
              </h3>

              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                Transforming problem-solving through real-time competition,
                skill, strategy, rankings, and rewards.
              </p>
            </div>
          </div>

          {/* Vision 3 */}
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-sm">
              🌐
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-0.5">
                From Skills to Opportunities
              </h3>

              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                Connecting developers with opportunities through verified
                skills, talent discovery, and global recruitment.
              </p>
            </div>
          </div>

          {/* Vision 4 */}
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-sm">
              🇮🇳
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-0.5">
                Built in India. Designed for the World.
              </h3>

              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                Building technology from India that empowers the next
                generation of students and developers.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  </section>
); 


const TeamView = () => (
  <div className="grid md:grid-cols-3 gap-8">
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        className="bg-white p-6 rounded-3xl border border-gray-100 text-center"
      >
        <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4" />

        <h4 className="font-bold">
          Team Member {i}
        </h4>

        <p className="text-[#00b8a3] text-sm font-medium mb-2">
          Lead Developer
        </p>

        <p className="text-xs text-gray-400">
          Joined: Jan 2024
        </p>
      </div>
    ))}
  </div>
);


export default RecommendSection;