import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { IndiaMap } from "@vishalvoid/react-india-map";
import axiosClient from "../../../utils/axiosClient";
import { useTheme } from "../../../hooks/useTheme";
import { ArenaCard } from "../../ui";

const MAP_ID_TO_NAME = {
  "IN-AN": "Andaman and Nicobar",
  "IN-AP": "Andhra Pradesh",
  "IN-AR": "Arunachal Pradesh",
  "IN-AS": "Assam",
  "IN-BR": "Bihar",
  "IN-CH": "Chandigarh",
  "IN-CT": "Chhattisgarh",
  "IN-DN": "Dadra and Nagar Haveli",
  "IN-DL": "Delhi",
  "IN-GA": "Goa",
  "IN-GJ": "Gujarat",
  "IN-HR": "Haryana",
  "IN-HP": "Himachal Pradesh",
  "IN-JK": "Jammu and Kashmir",
  "IN-JH": "Jharkhand",
  "IN-KA": "Karnataka",
  "IN-KL": "Kerala",
  "IN-LA": "Ladakh",
  "IN-LD": "Lakshadweep",
  "IN-MP": "Madhya Pradesh",
  "IN-MH": "Maharashtra",
  "IN-MN": "Manipur",
  "IN-ML": "Meghalaya",
  "IN-MZ": "Mizoram",
  "IN-NL": "Nagaland",
  "IN-OR": "Odisha",
  "IN-PY": "Puducherry",
  "IN-PB": "Punjab",
  "IN-RJ": "Rajasthan",
  "IN-SK": "Sikkim",
  "IN-TN": "Tamil Nadu",
  "IN-TG": "Telangana",
  "IN-TR": "Tripura",
  "IN-UP": "Uttar Pradesh",
  "IN-UT": "Uttarakhand",
  "IN-WB": "West Bengal",
};

export default function StateAnalyticsSection() {
  const [activeState, setActiveState] = useState("India");
  const [totalUsers, setTotalUsers] = useState(0);
  const [stateUsers, setStateUsers] = useState({});
  const [loading, setLoading] = useState(true);
  const mapRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const fetchStateStats = async () => {
      try {
        setLoading(true);
        const response = await axiosClient.get("/user/explore/stats");
        setTotalUsers(response.data?.totalUsers || 0);
        setStateUsers(response.data?.stateUsers || {});
      } catch (error) {
        console.error("Failed to fetch state analytics:", error);
        setTotalUsers(0);
        setStateUsers({});
      } finally {
        setLoading(false);
      }
    };

    fetchStateStats();
  }, []);

  const handleStateHover = (stateId) => {
    const stateName = MAP_ID_TO_NAME[stateId] || stateId;
    setActiveState(stateName);
  };

  const currentStateName = activeState === "India" ? "All India" : activeState;
  const currentUserCount =
    activeState === "India" ? totalUsers : stateUsers[activeState] || 0;

  return (
    <section
      className="relative w-full border-t py-16 sm:py-24"
      style={{
        backgroundColor: "var(--ca-bg-alt)",
        borderColor: "var(--ca-border)",
      }}
    >
      <style>{`
        .ca-india-map svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .ca-india-map svg path {
          fill: ${isDark ? "#1E2945" : "#DCE5F4"} !important;
          stroke: ${isDark ? "#0B1020" : "#FFFFFF"} !important;
          stroke-width: 1.2px !important;
          transition: opacity 0.2s ease, fill 0.2s ease;
          cursor: pointer;
        }
        .ca-india-map svg path[id]:hover {
          fill: #6C63FF !important;
          opacity: 1 !important;
        }
      `}</style>

      <div className="ca-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span
              className="mb-4 w-fit inline-flex items-center gap-2 rounded-full border px-3 py-1 font-code text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{
                borderColor: "var(--ca-border-strong)",
                backgroundColor: "var(--ca-surface)",
                color: "var(--ca-text-muted)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--ca-success)" }}
                aria-hidden="true"
              />
              Live regional statistics
            </span>

            <h2
              className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12]"
              style={{ color: "var(--ca-text)" }}
            >
              7CodeArena Users{" "}
              <span style={{ color: "var(--ca-success)" }}>Across India</span>
            </h2>

            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--ca-text-muted)" }}
            >
              Hover over any state to see the number of registered users.
              Currently exploring:{" "}
              <span
                className="font-semibold"
                style={{ color: "var(--ca-text)" }}
              >
                {currentStateName}
              </span>
            </p>

            {/* INFORMATION CARD */}
            <ArenaCard interactive={false} className="mt-8 p-6">
              <p
                className="font-code text-[11px] uppercase tracking-[0.16em] font-semibold"
                style={{ color: "var(--ca-text-muted)" }}
              >
                Regional User Analytics
              </p>

              <h3
                className="mt-2 font-heading text-xl font-bold"
                style={{ color: "var(--ca-text)" }}
              >
                Explore the 7CodeArena community
              </h3>

              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: "var(--ca-text-muted)" }}
              >
                Move your cursor over any state on the map to explore its
                registered user count.
              </p>

              <div
                className="mt-5 flex items-baseline justify-between gap-4 border-t pt-4"
                style={{ borderColor: "var(--ca-border)" }}
              >
                <div>
                  <p
                    className="font-code text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--ca-text-muted)" }}
                  >
                    Region Metrics
                  </p>
                  <p
                    className="font-heading text-base font-bold"
                    style={{ color: "var(--ca-text)" }}
                  >
                    {currentStateName}
                  </p>
                </div>
                <div className="text-right">
                  <motion.p
                    key={`${currentStateName}-${currentUserCount}`}
                    initial={{ opacity: 0.4, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="font-code text-3xl font-bold tabular-nums"
                    style={{ color: "var(--ca-cta)" }}
                  >
                    {loading ? "..." : currentUserCount.toLocaleString()}
                  </motion.p>
                  <p
                    className="text-xs"
                    style={{ color: "var(--ca-text-muted)" }}
                  >
                    registered users
                  </p>
                </div>
              </div>
            </ArenaCard>
          </div>

          {/* RIGHT — RESPONSIVE INDIA MAP */}
          <div className="lg:col-span-7">
            <div
              ref={mapRef}
              onMouseLeave={() => setActiveState("India")}
              className="ca-india-map relative flex w-full items-center justify-center rounded-3xl border p-4 sm:p-8"
              style={{
                backgroundColor: "var(--ca-surface)",
                borderColor: "var(--ca-border)",
                boxShadow: "var(--ca-shadow-md)",
              }}
            >
              <div className="w-full max-w-[460px] mx-auto">
                <IndiaMap onStateHover={handleStateHover} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
