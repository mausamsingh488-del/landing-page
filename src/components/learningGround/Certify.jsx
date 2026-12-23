import Header2 from "./Header";
import Footer2 from "./Footer";
import { ArenaCard, UniverseBadge } from "../ui";

const ACCENTS = ["coral", "amber", "lime", "teal", "sky", "indigo", "violet"];

const CertCard = ({ title, iconText, accent = "indigo" }) => (
  <ArenaCard className="relative p-7 overflow-hidden flex flex-col justify-between min-h-[180px]">
    <div className="relative z-10">
      <div className="flex items-center justify-between gap-2 mb-6">
        <UniverseBadge accent={accent} dot>
          Verified
        </UniverseBadge>
        <span className="text-sm cursor-help" style={{ color: "var(--ca-text-muted)" }}>
          ⓘ
        </span>
      </div>
      <h3 className="font-heading text-lg font-bold mb-6" style={{ color: "var(--ca-text)" }}>
        {title}
      </h3>
      <button type="button" className="ca-btn ca-btn-sm ca-btn-secondary">
        Get Certified
      </button>
    </div>

    <div
      className="absolute -bottom-3 right-4 opacity-[0.07] select-none pointer-events-none"
      aria-hidden="true"
    >
      <span className="font-heading text-7xl font-bold italic" style={{ color: "var(--ca-text)" }}>
        {iconText}
      </span>
    </div>
  </ArenaCard>
);

const CertifyPage = () => {
  const roleCerts = [
    { title: "Frontend Developer (React)", iconText: "R" },
    { title: "Software Engineer", iconText: "</>" },
    { title: "Software Engineer Intern", iconText: "SE" },
  ];

  const skillCerts = [
    { title: "Angular (Basic)", iconText: "A" },
    { title: "Angular (Intermediate)", iconText: "A" },
    { title: "C# (Basic)", iconText: "C#" },
    { title: "Go (Intermediate)", iconText: "GO" },
    { title: "Go (Basic)", iconText: "GO" },
    { title: "Java (Basic)", iconText: "J" },
    { title: "JavaScript (Intermediate)", iconText: "JS" },
    { title: "JavaScript (Basic)", iconText: "JS" },
    { title: "Node.js (Intermediate)", iconText: "JS" },
    { title: "Problem Solving (Basic)", iconText: "[]" },
    { title: "Problem Solving (Intermediate)", iconText: "[]" },
    { title: "Python (Basic)", iconText: "Py" },
    { title: "React (Basic)", iconText: "R" },
    { title: "SQL (Advanced)", iconText: "SQL" },
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--ca-bg)", color: "var(--ca-text)" }}
    >
      <Header2 />

      <div
        className="border-b py-8"
        style={{ backgroundColor: "var(--ca-bg-alt)", borderColor: "var(--ca-border)" }}
      >
        <div className="ca-container">
          <span
            className="font-code text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--ca-primary)" }}
          >
            Certification Tests
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold mt-2" style={{ color: "var(--ca-text)" }}>
            Get Certified
          </h1>
        </div>
      </div>

      {/* Hero Banner */}
      <section
        className="border-b py-12"
        style={{ backgroundColor: "var(--ca-surface)", borderColor: "var(--ca-border)" }}
      >
        <div className="ca-container grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="font-heading text-lg font-bold mb-2" style={{ color: "var(--ca-text)" }}>
              Stand out from the crowd
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--ca-text-muted)" }}>
              Get certified in technical skills by taking the HackerRank Certification Test
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold mb-2" style={{ color: "var(--ca-text)" }}>
              Standardised Assessment
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--ca-text-muted)" }}>
              Assessments are organised around specific skills and are carefully curated based on years of recruiting data from 2000+ companies
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold mb-2" style={{ color: "var(--ca-text)" }}>
              Enrich your profile
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--ca-text-muted)" }}>
              Upon successfully clearing an assessment, you can promote yourself using the HackerRank certificate to peers and employers
            </p>
          </div>
        </div>
      </section>

      <main className="flex-grow py-12">
        <div className="ca-container space-y-14">
          <section>
            <h2 className="font-heading text-2xl font-bold mb-6" style={{ color: "var(--ca-text)" }}>
              Get Your Roles Certified
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {roleCerts.map((cert, i) => (
                <CertCard key={i} title={cert.title} iconText={cert.iconText} accent={ACCENTS[i % ACCENTS.length]} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-6" style={{ color: "var(--ca-text)" }}>
              Get Your Skills Certified
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillCerts.map((cert, i) => (
                <CertCard key={i} title={cert.title} iconText={cert.iconText} accent={ACCENTS[i % ACCENTS.length]} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer2 />
    </div>
  );
};

export default CertifyPage;
