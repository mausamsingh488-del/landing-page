import React from "react";
import { motion } from "framer-motion";
import Header2 from "./Header";
import Footer2 from "./Footer";
import { Users, Gift, Trophy } from "lucide-react";

const FadeUp = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);

const FAQItem = ({ q, a }) => (
  <div className="border-b border-gray-800 py-4 last:border-b-0">
    <h3 className="font-semibold text-white">{q}</h3>

    <p className="text-gray-400 text-sm mt-2">
      {a}
    </p>
  </div>
);

export default function StudentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">

      {/* =====================================================
          HEADER
          ===================================================== */}
      <div className="sticky top-0 z-[100] bg-black border-b border-gray-800">
        <Header2 />
      </div>


      {/* =====================================================
          MAIN CONTENT
          ===================================================== */}
      <div className="relative">

        {/* =================================================
            ACTUAL STUDENT PAGE CONTENT
            ================================================= */}
        <div className="p-6 md:p-12">

          {/* ================= HERO ================= */}
          <FadeUp>
            <div className="max-w-5xl mx-auto text-center bg-gray-900 border border-gray-800 rounded-3xl p-10 shadow-lg">

              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                Bring 7CodeArena to Your Campus 🚀
              </h1>

              <p className="text-gray-400 max-w-2xl mx-auto mb-6">
                Gather your classmates and unlock exclusive student pricing
                on premium features.
              </p>

              {/* Pricing */}
              <div className="flex items-center justify-center gap-4 mb-6">

                <span className="text-gray-500 line-through text-xl">
                  ₹999
                </span>

                <span className="text-4xl font-bold text-yellow-400">
                  ₹499
                </span>

                <span className="text-gray-400">
                  /year
                </span>

              </div>

              {/* Condition */}
              <p className="text-sm text-gray-500 mb-6">
                *Available when 50+ students from your campus join
              </p>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row justify-center gap-4">

                <button
                  className="
                    bg-yellow-400
                    text-black
                    px-6
                    py-3
                    rounded-xl
                    font-semibold
                    hover:scale-105
                    transition
                  "
                >
                  Join Event
                </button>

                <button
                  className="
                    border
                    border-gray-700
                    px-6
                    py-3
                    rounded-xl
                    hover:border-yellow-400
                    transition
                  "
                >
                  Login / Sign Up
                </button>

              </div>

            </div>
          </FadeUp>


          {/* ================= FEATURES ================= */}
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mt-12">

            {/* Build Community */}
            <FadeUp>
              <div
                className="
                  bg-gray-900
                  p-6
                  rounded-2xl
                  border
                  border-gray-800
                  hover:scale-105
                  transition
                "
              >

                <Users className="text-yellow-400 mb-3" />

                <h3 className="font-semibold mb-2">
                  Build Community
                </h3>

                <p className="text-gray-400 text-sm">
                  Collaborate with your college peers and grow together.
                </p>

              </div>
            </FadeUp>


            {/* Exclusive Pricing */}
            <FadeUp>
              <div
                className="
                  bg-gray-900
                  p-6
                  rounded-2xl
                  border
                  border-gray-800
                  hover:scale-105
                  transition
                "
              >

                <Gift className="text-yellow-400 mb-3" />

                <h3 className="font-semibold mb-2">
                  Exclusive Pricing
                </h3>

                <p className="text-gray-400 text-sm">
                  Unlock premium features at a heavily discounted price.
                </p>

              </div>
            </FadeUp>


            {/* Rewards */}
            <FadeUp>
              <div
                className="
                  bg-gray-900
                  p-6
                  rounded-2xl
                  border
                  border-gray-800
                  hover:scale-105
                  transition
                "
              >

                <Trophy className="text-yellow-400 mb-3" />

                <h3 className="font-semibold mb-2">
                  Rewards & Recognition
                </h3>

                <p className="text-gray-400 text-sm">
                  Earn rewards for referrals and top participation.
                </p>

              </div>
            </FadeUp>

          </div>


          {/* ================= HOW IT WORKS ================= */}
          <FadeUp>
            <div
              className="
                max-w-5xl
                mx-auto
                mt-16
                bg-gray-900
                border
                border-gray-800
                rounded-2xl
                p-8
              "
            >

              <h2 className="text-2xl font-bold mb-6 text-yellow-400">
                How it Works
              </h2>

              <ol className="list-decimal ml-5 space-y-3 text-gray-300">

                <li>
                  Register for the student program
                </li>

                <li>
                  Invite your classmates using referral link
                </li>

                <li>
                  Reach 50+ verified students
                </li>

                <li>
                  Unlock discounted premium access
                </li>

              </ol>

            </div>
          </FadeUp>


          {/* ================= FAQ ================= */}
          <FadeUp>
            <div className="max-w-5xl mx-auto mt-16">

              <h2 className="text-2xl font-bold mb-6 text-yellow-400">
                Frequently Asked Questions
              </h2>

              <div
                className="
                  bg-gray-900
                  rounded-2xl
                  p-6
                  border
                  border-gray-800
                "
              >

                <FAQItem
                  q="How can I participate?"
                  a="Sign up on 7CodeArena and join the student program. You'll receive a referral link."
                />

                <FAQItem
                  q="How do I unlock the discounted price?"
                  a="Once 50+ students from your campus join using referral links, the offer unlocks."
                />

                <FAQItem
                  q="What if I already have a subscription?"
                  a="Your current plan will be extended or adjusted based on the student offer."
                />

                <FAQItem
                  q="Are there rewards?"
                  a="Yes! Top referrers and campus leaders receive special rewards and recognition."
                />

              </div>

            </div>
          </FadeUp>

        </div>


        {/* =================================================
            COMING SOON OVERLAY

            ONLY MAIN CONTENT IS COVERED
            HEADER + FOOTER ARE NOT COVERED
            ================================================= */}
        <div
          className="
            absolute
            inset-0
            z-[90]
            flex
            items-center
            justify-center
            bg-black/45
            backdrop-blur-[8px]
          "
        >

          <div className="text-center px-8 max-w-xl">

            {/* ================= BADGE ================= */}
            <div
              className="
                inline-block
                px-5
                py-2
                mb-5
                rounded-full
                bg-white/10
                border
                border-white/25
                text-xs
                font-bold
                tracking-[3px]
                text-white
              "
            >
              STUDENT PROGRAM
            </div>


            {/* ================= TITLE ================= */}
            <h1
              className="
                text-5xl
                md:text-7xl
                font-extrabold
                tracking-tight
                text-white
                drop-shadow-[0_4px_25px_rgba(0,0,0,0.8)]
              "
            >
              Coming Soon
            </h1>


            {/* ================= DESCRIPTION ================= */}
            <p
              className="
                mt-5
                text-base
                md:text-lg
                leading-relaxed
                text-white/70
                max-w-lg
                mx-auto
              "
            >
              The Student Campus Program is currently under development.
              Get ready to bring 7CodeArena to your campus.
            </p>

          </div>

        </div>

      </div>


      {/* =====================================================
          FOOTER
          ===================================================== */}
      <div className="bg-black border-t border-gray-800 relative z-[100]">
        <Footer2 />
      </div>

    </div>
  );
}