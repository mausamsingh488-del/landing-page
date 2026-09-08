import React from "react";
import { motion } from "framer-motion";
import Header2 from "./Header";
import Footer2 from "./Footer";

const Section = ({ title, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-800
               hover:border-yellow-400 transition-all duration-300 transform hover:scale-105"
  >
    <h2 className="text-xl font-semibold mb-4 text-yellow-400">
      {title}
    </h2>

    <div className="text-gray-300 text-sm leading-relaxed space-y-3">
      {children}
    </div>
  </motion.div>
);

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">

      {/* ================= HEADER ================= */}
      <div className="sticky top-0 z-50 bg-black border-b border-gray-800">
        <Header2 />
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="p-6 md:p-12">

        {/* ================= HERO ================= */}
        <div className="max-w-5xl mx-auto text-center mb-12 bg-gray-900 rounded-3xl p-8 border border-gray-800">

          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            7CodeArena Privacy Policy
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Your privacy matters. This policy explains how we collect, use,
            and protect your data.
          </p>

        </div>


        {/* ================= SECTIONS ================= */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

          {/* =====================================================
              NEW — ACCOUNT INFORMATION
              ===================================================== */}
          <Section title="👤 Account Information">

            <p>
              When you create an account on 7CodeArena, we may collect
              information required to create and maintain your account.
            </p>

            <ul className="list-disc ml-5 space-y-1">
              <li>Name</li>
              <li>Email address</li>
              <li>Account credentials</li>
              <li>Account identifiers</li>
              <li>Login and session-related information</li>
            </ul>

            <p>
              This information is used to provide account access,
              authentication, communication, and core platform functionality.
            </p>

          </Section>


          {/* =====================================================
              NEW — AUTHENTICATION & PASSWORD RECOVERY
              ===================================================== */}
          <Section title="🔑 Authentication & Password Recovery">

            <p>
              We collect and process information necessary to securely
              authenticate users and provide password recovery functionality.
            </p>

            <p>
              When you request a password reset, we may process your email
              address and temporary password-reset information or tokens
              required to verify your request.
            </p>

            <p>
              Passwords are intended to be stored securely and are not
              intended to be stored in plain-text form.
            </p>

          </Section>


          {/* =====================================================
              NEW — JOB APPLICATION INFORMATION
              ===================================================== */}
          <Section title="💼 Job Application Information">

            <p>
              When you apply for a job through the 7CodeArena job portal,
              we may collect information that you voluntarily provide as
              part of your application.
            </p>

            <ul className="list-disc ml-5 space-y-1">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Resume or CV</li>
              <li>Education details</li>
              <li>Skills and qualifications</li>
              <li>Work experience</li>
              <li>Other job-related information provided by you</li>
            </ul>

            <p>
              Job application information is used to process applications
              and facilitate communication regarding employment opportunities.
            </p>

          </Section>


          {/* =====================================================
              NEW — JOB RECRUITERS / EMPLOYERS
              ===================================================== */}
          <Section title="🤝 Job Recruiters & Employers">

            <p>
              Information submitted as part of a job application may be
              shared with the relevant employer, recruiter, or organization
              responsible for the job opportunity.
            </p>

            <p>
              Such information is shared for recruitment, candidate
              evaluation, interview coordination, and related employment
              purposes.
            </p>

            <p>
              We do not sell your job application information as a product
              or for unrelated advertising purposes.
            </p>

          </Section>


          {/* =====================================================
              NEW — HOW WE USE INFORMATION
              ===================================================== */}
          <Section title="🎯 How We Use Your Information">

            <p>
              Information collected through 7CodeArena may be used for the
              following purposes:
            </p>

            <ul className="list-disc ml-5 space-y-1">
              <li>Create and manage user accounts</li>
              <li>Authenticate users</li>
              <li>Provide password recovery functionality</li>
              <li>Process job applications</li>
              <li>Connect applicants with relevant employers or recruiters</li>
              <li>Provide platform features and services</li>
              <li>Maintain platform security</li>
              <li>Detect and prevent misuse or unauthorized activity</li>
              <li>Monitor platform performance and reliability</li>
              <li>Communicate important account or platform information</li>
              <li>Comply with applicable legal requirements</li>
            </ul>

          </Section>


          {/* =====================================================
              EXISTING — INFORMATION COLLECTION
              ===================================================== */}
          <Section title="📊 Information Collection">

            <p>
              We collect limited personal information such as IP address
              and persistent identifiers to support internal operations
              of 7CodeArena.
            </p>

            <p>
              This data is used strictly for platform functionality,
              security, and performance monitoring.
            </p>

          </Section>


          {/* =====================================================
              EXISTING — COOKIES
              ===================================================== */}
          <Section title="🍪 Cookies & Tracking">

            <p>
              We use cookies to enhance user experience, enable features,
              and analyze traffic.
            </p>

            <p>
              You can disable cookies in your browser, but some features
              may not function properly.
            </p>

          </Section>


          {/* =====================================================
              EXISTING — INFORMATION SHARING
              ===================================================== */}
          <Section title="🔄 Information Sharing">

            <p className="font-semibold text-white">
              We DO NOT sell your personal data.
            </p>

            <ul className="list-disc ml-5 space-y-1">
              <li>Shared only for internal operations</li>
              <li>Limited data shared with service providers</li>
              <li>Aggregated data may be used for analytics</li>
              <li>Legal compliance when required</li>
            </ul>

          </Section>


          {/* =====================================================
              EXISTING — SERVICE PROVIDERS
              ===================================================== */}
          <Section title="🛠 Service Providers">

            <p>
              We may use trusted third-party services (hosting, analytics,
              payments).
            </p>

            <p>
              These providers access data only to perform tasks on our
              behalf and cannot misuse it.
            </p>

          </Section>


          {/* =====================================================
              EXISTING — LEGAL COMPLIANCE
              ===================================================== */}
          <Section title="⚖️ Legal Compliance">

            <p>
              We may disclose information if required by law, court orders,
              or to protect platform integrity, users, and security.
            </p>

          </Section>


          {/* =====================================================
              EXISTING — BUSINESS TRANSFERS
              ===================================================== */}
          <Section title="🏢 Business Transfers">

            <p>
              In case of merger, acquisition, or sale, user data may be
              transferred as part of business assets under legal compliance.
            </p>

          </Section>


          {/* =====================================================
              EXISTING — SECURITY
              ===================================================== */}
          <Section title="🔐 Security">

            <p>
              We implement industry-standard security practices to protect
              your data.
            </p>

            <p>
              However, no system is 100% secure. Use the platform at your
              own risk.
            </p>

          </Section>


          {/* =====================================================
              EXISTING — INTERNATIONAL TRANSFERS
              ===================================================== */}
          <Section title="🌍 International Transfers">

            <p>
              Your data may be stored and processed outside your country
              where laws may differ.
            </p>

            <p>
              By using our platform, you consent to such transfers.
            </p>

          </Section>


          {/* =====================================================
              EXISTING — THIRD PARTY LINKS
              ===================================================== */}
          <Section title="🔗 Third-Party Links">

            <p>
              Our platform may contain links to third-party services.
            </p>

            <p>
              We are not responsible for their privacy practices. Review
              their policies separately.
            </p>

          </Section>


          {/* =====================================================
              EXISTING — ACCOUNT DELETION
              ===================================================== */}
          <Section title="🗑 Account Deletion">

            <ul className="list-disc ml-5 space-y-1">
              <li>Request deletion anytime</li>
              <li>15-day recovery (cool-off) period</li>
              <li>Permanent deletion after 15 days</li>
              <li>Loss of all data, subscriptions, and assets</li>
              <li>Some public content may remain anonymous</li>
            </ul>

          </Section>


          {/* =====================================================
              EXISTING — DELETION RESTRICTIONS
              ===================================================== */}
          <Section title="⚠️ Deletion Restrictions">

            <ul className="list-disc ml-5 space-y-1">
              <li>No active subscriptions</li>
              <li>No pending orders</li>
              <li>No remaining credits/assets</li>
              <li>No suspicious activity</li>
            </ul>

          </Section>


          {/* =====================================================
              EXISTING — POLICY UPDATES
              ===================================================== */}
          <Section title="🔄 Policy Updates">

            <p>
              We may update this Privacy Policy periodically.
            </p>

            <p>
              Continued use of 7CodeArena means you accept updated policies.
            </p>

          </Section>


          {/* =====================================================
              EXISTING — CONTACT
              ===================================================== */}
          <Section title="📩 Contact">

            <p>
              For questions or concerns:
            </p>

            <p className="text-yellow-400">
              support@7codearena.com
            </p>

          </Section>

        </div>


        {/* ================= LAST MODIFIED ================= */}
        <div className="flex justify-end mt-4 text-gray-400 text-sm">
          Last modified: {new Date().toLocaleDateString()}
        </div>

      </div>


      {/* ================= FOOTER ================= */}
      <div className="bg-black border-t border-gray-800">
        <Footer2 />
      </div>

    </div>
  );
}