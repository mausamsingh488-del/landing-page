import {
  Shield,
  Mail,
  Target,
  AlertTriangle,
  Ban,
  ScrollText,
  Handshake,
} from "lucide-react";
import Header2 from "./Header";
import Footer2 from "./Footer";
import { ArenaCard, SectionHeader } from "../ui";

const Section = ({ icon: Icon, title, children }) => (
  <ArenaCard className="p-6">
    <h2
      className="font-heading text-lg font-bold mb-4 inline-flex items-center gap-2.5"
      style={{ color: "var(--ca-text)" }}
    >
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg border shrink-0"
        style={{
          borderColor: "rgba(255, 181, 71, 0.4)",
          backgroundColor: "rgba(255, 181, 71, 0.14)",
          color: "var(--ca-cta)",
        }}
      >
        <Icon size={16} aria-hidden="true" />
      </span>
      <span>{title}</span>
    </h2>
    <div
      className="text-sm leading-relaxed space-y-2"
      style={{ color: "var(--ca-text-secondary)" }}
    >
      {children}
    </div>
  </ArenaCard>
);

export default function BugBountyPage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--ca-bg)", color: "var(--ca-text)" }}
    >
      <Header2 />

      <main className="flex-grow py-16">
        <div className="ca-container max-w-5xl">
          <div className="flex justify-center mb-4">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl border"
              style={{
                borderColor: "rgba(255, 181, 71, 0.45)",
                backgroundColor: "rgba(255, 181, 71, 0.14)",
                color: "var(--ca-cta)",
              }}
            >
              <Shield size={28} aria-hidden="true" />
            </span>
          </div>

          <SectionHeader
            eyebrow="Security Program"
            title="7CodeArena Bug Bounty Program"
            subtitle="Help us secure the platform. Report vulnerabilities responsibly and earn rewards."
          />

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <Section icon={Target} title="Eligibility">
              <ul className="list-disc ml-5 space-y-1">
                <li>Arbitrary Code Execution</li>
                <li>SQL Injection</li>
                <li>Privilege Escalation</li>
                <li>Authentication Bypass</li>
                <li>Permission Model Bypass</li>
                <li>Cross-Site Request Forgery (CSRF)</li>
                <li>Cross-Site Scripting (XSS)</li>
              </ul>
            </Section>

            <Section icon={AlertTriangle} title="Known / Excluded Issues">
              <ul className="list-disc ml-5 space-y-1">
                <li>Self-XSS or user-controlled JS</li>
                <li>Rich Text Editor JS execution</li>
                <li>XSS via headers (Referer, Host)</li>
                <li>CDN file uploads</li>
                <li>Non-sensitive cookie issues</li>
                <li>CSRF on login/logout/signup</li>
                <li>Email/SPF/DKIM issues</li>
                <li>User enumeration</li>
                <li>Missing security headers</li>
                <li>Content spoofing pages</li>
                <li>Brute force attacks</li>
              </ul>
            </Section>

            <Section icon={Ban} title="Ineligible Vulnerabilities">
              <ul className="list-disc ml-5 space-y-1">
                <li>Denial of Service (DoS/DDoS)</li>
                <li>Social Engineering / Phishing</li>
                <li>Weak password or rate limits</li>
                <li>Physical access attacks</li>
                <li>OS-level vulnerabilities</li>
                <li>Intentional architecture decisions</li>
              </ul>
            </Section>

            <Section icon={ScrollText} title="Rules for Participation">
              <ul className="list-disc ml-5 space-y-1">
                <li>Do not access other users’ data</li>
                <li>No destructive testing</li>
                <li>No public disclosure before fix</li>
                <li>Test only owned resources</li>
                <li>No automated scanners</li>
                <li>No social engineering</li>
              </ul>
            </Section>

            <Section icon={Handshake} title="Our Commitment">
              <ul className="list-disc ml-5 space-y-1">
                <li>We respond quickly</li>
                <li>We keep you updated</li>
                <li>No legal action if rules followed</li>
              </ul>
            </Section>

            <Section icon={Mail} title="Contact">
              <p>Submit reports with:</p>
              <ul className="list-disc ml-5 space-y-1">
                <li>Description</li>
                <li>Steps to reproduce</li>
                <li>Proof of Concept</li>
              </ul>
              <a
                href="mailto:support@7codearena.com"
                className="inline-flex items-center gap-2 mt-3 font-medium hover:underline"
                style={{ color: "var(--ca-cta)" }}
              >
                <Mail size={16} aria-hidden="true" />
                support@7codearena.com
              </a>
            </Section>
          </div>

          <p className="text-right mt-8 text-xs" style={{ color: "var(--ca-text-muted)" }}>
            Last modified: {new Date().toLocaleDateString()}
          </p>
        </div>
      </main>

      <Footer2 />
    </div>
  );
}
