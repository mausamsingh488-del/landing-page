import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import Header from "../../components/learningGround/landing/LandingHeader";
import HeroSection from "../../components/learningGround/landing/HeroSection";
import {
  BattlePreviewDemo,
  SectionHeader,
  UniverseOrbitalRoadmap,
} from "../../components/ui";
import ExploreSection from "../../components/learningGround/landing/ExploreSection";
import BattleSection from "../../components/learningGround/landing/BattleSection";
import StateAnalyticsSection from "../../components/learningGround/landing/StateAnalyticsSection";
import BackToTop from "../../components/learningGround/landing/BackToTop";
import LandingSEO from "../../components/learningGround/landing/LandingSEO";
import MobileWarning from "../../components/learningGround/landing/MobileWarning";
import RecommendSection from "../../components/learningGround/landing/RecommendSection";

import Footer from "../../components/learningGround/Footer";

function LandingPage() {
  const [showWarning, setShowWarning] = useState(false);
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    const isMobileOrTablet = window.matchMedia("(max-width: 1024px)").matches;
    const alreadyShown = localStorage.getItem(
      "7codearena_mobile_warning_shown"
    );

    if (isMobileOrTablet && alreadyShown !== "true") {
      setShowWarning(true);
      localStorage.setItem("7codearena_mobile_warning_shown", "true");
    }
  }, []);

  // Redirect logged-in users
  useEffect(() => {
    if (user) {
      navigate("/explore7", { replace: true });
    }
  }, [user, navigate]);

  if (user) return null;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "var(--ca-bg)",
        color: "var(--ca-text)",
      }}
    >
      <MobileWarning
        isOpen={showWarning}
        onClose={() => setShowWarning(false)}
      />

      <LandingSEO />

      <Header />

      <main className="flex-grow">
        <HeroSection />

        {/* Signature Live-Style 1v1 Battle Arena Demo Preview Band */}
        <section
          className="relative py-14 sm:py-20"
          style={{ backgroundColor: "var(--ca-bg-alt)" }}
        >
          <div className="ca-container">
            <SectionHeader
              eyebrow="Live-Style Match Preview"
              title="Head-to-Head Coding Arena"
              subtitle="See how real-time 1v1 coding duels play out with dual editors, live countdowns, and automated test-case progress."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-10 max-w-4xl ca-float-slow"
            >
              <BattlePreviewDemo />
            </motion.div>
          </div>
        </section>

        <UniverseOrbitalRoadmap />
        <ExploreSection />
        <BattleSection />

        <section id="insideUs" style={{ scrollMarginTop: "72px" }}>
          <RecommendSection />
        </section>

        <section id="feedback" style={{ scrollMarginTop: "72px" }}>
          <StateAnalyticsSection />
        </section>
      </main>

      <BackToTop />
      <Footer />
    </div>
  );
}

export default LandingPage;
