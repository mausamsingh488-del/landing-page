import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import axios from "axios";
import {
  Zap, Cpu, ShieldCheck, Code, MessageCircle, Cloud,
  Infinity as InfinityIcon, Percent, Plus, Terminal, X, ShoppingCart,
} from "lucide-react";

import Header2 from "./Header";
import Footer2 from "./Footer";
import { ArenaCard, SectionHeader } from "../ui";

const Premium = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, token } = useSelector((state) => state.auth);

  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({ name: "", price: 0 });

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleSubscribeClick = (name, price) => {
    if (!isAuthenticated) {
      navigate("/accounts/login?redirectTo=/premium");
    } else {
      setSelectedPlan({ name, price });
      setShowCheckout(true);
    }
  };

  const handlePayment = async () => {
    const isLoaded = await loadRazorpay();
    if (!isLoaded) return alert("Razorpay failed to load.");

    const { data: order } = await axios.post(
      "http://localhost:5000/api/payment/order",
      { amount: selectedPlan.price * 100 },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const options = {
      key: "rzp_test_YOUR_KEY_ID",
      amount: order.amount,
      currency: order.currency,
      name: "7CodeArena",
      description: `${selectedPlan.name} Pro`,
      order_id: order.id,
      handler: async (response) => {
        await axios.post(
          "http://localhost:5000/api/payment/verify",
          { ...response, planType: selectedPlan.name },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setShowCheckout(false);
        alert("Payment successful 🚀");
        window.location.reload();
      },
      prefill: {
        name: user?.username,
        email: user?.email,
      },
      theme: { color: "#0B1020" },
    };

    new window.Razorpay(options).open();
  };

  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--ca-bg)", color: "var(--ca-text)" }}
    >
      <Header2 />

      <main className="flex-grow py-16">
        <div className="ca-container">
          {/* HERO */}
          <SectionHeader
            eyebrow="7CodeArena Pro"
            title="Upgrade to 7CodeArena Pro"
            subtitle="Master coding with AI-powered tools, real-world challenges, and a gamified system designed to make you unstoppable."
          />

          {/* PRICING */}
          <section className="max-w-4xl mx-auto mt-14 grid md:grid-cols-2 gap-6 mb-20">
            <ArenaCard className="p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-heading text-xl font-bold mb-1" style={{ color: "var(--ca-text)" }}>
                  Monthly
                </h2>
                <p className="text-sm mb-6" style={{ color: "var(--ca-text-muted)" }}>
                  Flexible plan for short-term focus.
                </p>
                <div className="font-code text-5xl font-bold mb-8" style={{ color: "var(--ca-text)" }}>
                  ₹299{" "}
                  <span className="text-base font-normal" style={{ color: "var(--ca-text-muted)" }}>
                    /mo
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSubscribeClick("Monthly", 299)}
                className="ca-btn ca-btn-lg ca-btn-secondary w-full"
              >
                Get Started
              </button>
            </ArenaCard>

            <ArenaCard
              className="p-8 flex flex-col justify-between relative"
              style={{ borderColor: "rgba(255, 181, 71, 0.55)" }}
            >
              <div>
                <span
                  className="absolute top-5 right-5 rounded-full border px-3 py-1 font-code text-[11px] font-semibold"
                  style={{
                    borderColor: "rgba(255, 181, 71, 0.5)",
                    backgroundColor: "rgba(255, 181, 71, 0.14)",
                    color: "var(--ca-cta)",
                  }}
                >
                  Most Popular
                </span>
                <h2 className="font-heading text-xl font-bold mb-1" style={{ color: "var(--ca-text)" }}>
                  Yearly
                </h2>
                <p className="text-sm mb-6" style={{ color: "var(--ca-text-muted)" }}>
                  Save more and stay consistent.
                </p>
                <div className="font-code text-5xl font-bold mb-2" style={{ color: "var(--ca-text)" }}>
                  ₹1999{" "}
                  <span className="text-base font-normal" style={{ color: "var(--ca-text-muted)" }}>
                    /yr
                  </span>
                </div>
                <p className="text-sm font-semibold mb-6" style={{ color: "var(--ca-success)" }}>
                  Save 45% compared to monthly
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSubscribeClick("Yearly", 1999)}
                className="ca-btn ca-btn-lg ca-btn-cta w-full"
              >
                Go Pro
              </button>
            </ArenaCard>
          </section>

          {/* FEATURES */}
          <section className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
            <FeatureItem icon={<Cpu size={18} />} title="Arena AI" desc="AI assistant for solving, debugging, and learning faster." />
            <FeatureItem icon={<Zap size={18} />} title="Turbo Judge" desc="Faster code execution when it matters." />
            <FeatureItem icon={<ShieldCheck size={18} />} title="Elite Challenges" desc="Exclusive high-quality problems." />
            <FeatureItem icon={<Code size={18} />} title="Smart Autocomplete" desc="Write code faster with suggestions." />
            <FeatureItem icon={<Terminal size={18} />} title="Advanced Debugger" desc="Breakpoints and step execution." />
            <FeatureItem icon={<MessageCircle size={18} />} title="Battle Simulations" desc="Real interview-style challenges." />
            <FeatureItem icon={<Cloud size={18} />} title="Arena Sync" desc="Access your progress anywhere." />
            <FeatureItem icon={<InfinityIcon size={18} />} title="Infinite Labs" desc="Unlimited coding playgrounds." />
            <FeatureItem icon={<Percent size={18} />} title="Exclusive Discounts" desc="Save on premium content." />
          </section>

          {/* FAQ */}
          <section className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 pb-8">
            <div className="md:w-1/3">
              <h2 className="font-heading text-3xl font-bold" style={{ color: "var(--ca-text)" }}>
                Frequently asked questions
              </h2>
            </div>
            <div className="md:w-2/3 border-t" style={{ borderColor: "var(--ca-border)" }}>
              <FAQItem question="What do I get with a premium subscription?" />
              <FAQItem question="What are premium solutions? Can I see a sample?" />
              <FAQItem question="How do you group questions by company?" />
              <FAQItem question="What if I subscribe and want to cancel?" />
              <FAQItem question="Can I subscribe with my current rates?" />
            </div>
          </section>
        </div>
      </main>

      {/* CHECKOUT */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div
            className="rounded-2xl border w-full max-w-md overflow-hidden"
            style={{
              backgroundColor: "var(--ca-surface)",
              borderColor: "var(--ca-border-strong)",
              boxShadow: "var(--ca-shadow-lg)",
            }}
          >
            <div
              className="flex justify-between items-center p-5 border-b"
              style={{ borderColor: "var(--ca-border)" }}
            >
              <div className="font-heading font-semibold flex items-center gap-2">
                <ShoppingCart size={18} style={{ color: "var(--ca-cta)" }} /> Checkout
              </div>
              <button type="button" onClick={() => setShowCheckout(false)} aria-label="Close checkout">
                <X />
              </button>
            </div>
            <div className="p-6 text-sm" style={{ color: "var(--ca-text-secondary)" }}>
              <p>
                You&apos;re purchasing <b>{selectedPlan.name}</b> plan.
              </p>
              <button
                type="button"
                onClick={handlePayment}
                className="mt-6 ca-btn ca-btn-lg ca-btn-cta w-full"
              >
                Pay ₹{selectedPlan.price}
              </button>
              <p className="text-xs text-center mt-3" style={{ color: "var(--ca-text-muted)" }}>
                Secured by Razorpay
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer2 />

      {/* COMING SOON OVERLAY (preserved from original) */}
      <div className="fixed inset-0 z-[100] bg-black/45 backdrop-blur-md flex items-center justify-center p-6 pointer-events-none">
        <div
          className="text-center px-8 py-8 rounded-3xl border max-w-md pointer-events-auto"
          style={{
            backgroundColor: "var(--ca-surface)",
            borderColor: "var(--ca-border-strong)",
            boxShadow: "var(--ca-shadow-lg)",
          }}
        >
          <span
            className="inline-block px-4 py-1.5 mb-4 rounded-full font-code text-xs font-semibold tracking-widest uppercase"
            style={{
              backgroundColor: "rgba(255, 181, 71, 0.16)",
              color: "var(--ca-cta)",
            }}
          >
            7CodeArena Pro
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: "var(--ca-text)" }}>
            Coming Soon
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: "var(--ca-text-muted)" }}>
            Premium features are currently under development. Stay tuned — something powerful is coming.
          </p>
        </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ icon, title, desc }) => (
  <ArenaCard className="p-5 flex gap-3.5">
    <div
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
      style={{
        borderColor: "var(--ca-border)",
        backgroundColor: "var(--ca-primary-soft)",
        color: "var(--ca-primary)",
      }}
    >
      {icon}
    </div>
    <div>
      <h3 className="font-heading text-sm font-bold" style={{ color: "var(--ca-text)" }}>
        {title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ca-text-muted)" }}>
        {desc}
      </p>
    </div>
  </ArenaCard>
);

const FAQItem = ({ question }) => (
  <div
    className="flex justify-between items-center py-5 border-b cursor-pointer"
    style={{ borderColor: "var(--ca-border)" }}
  >
    <span className="font-medium text-sm sm:text-base" style={{ color: "var(--ca-text-secondary)" }}>
      {question}
    </span>
    <Plus className="w-5 h-5 shrink-0" style={{ color: "var(--ca-text-muted)" }} />
  </div>
);

export default Premium;
