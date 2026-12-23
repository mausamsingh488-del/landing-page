import Header2 from "./Header";
import Footer2 from "./Footer";
import axiosClient from "../../utils/axiosClient";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";
import { useState, useEffect } from "react";
import { ArenaCard, SectionHeader } from "../ui";

const COLORS = ["#6C63FF", "#2DD4A7", "#FFB547", "#FF6B6B"];

const useCountUp = (end, duration = 900) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!end) {
      setValue(0);
      return;
    }
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setValue(end);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);

  return value;
};

const AnimatedNumber = ({ value, suffix = "" }) => {
  const count = useCountUp(value);
  return (
    <p
      className="font-code text-2xl sm:text-3xl font-bold mt-2 tabular-nums"
      style={{ color: "var(--ca-text)" }}
    >
      {count.toLocaleString()}+{suffix}
    </p>
  );
};

const ComingSoonCard = ({ children }) => (
  <ArenaCard interactive={false} className="relative overflow-hidden min-h-[280px]">
    <div className="relative z-10 h-full p-6 blur-[5px] opacity-45 pointer-events-none select-none">
      {children}
    </div>
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/15 backdrop-blur-[2px]">
      <span
        className="rounded-full border px-5 py-2 font-code text-xs font-semibold uppercase tracking-[0.16em]"
        style={{
          backgroundColor: "var(--ca-surface)",
          borderColor: "var(--ca-border-strong)",
          color: "var(--ca-cta)",
          boxShadow: "var(--ca-shadow-md)",
        }}
      >
        Coming Soon
      </span>
    </div>
  </ArenaCard>
);

const StatsGrid = ({ stats }) => {
  const items = [
    { label: "Total Accounts", value: stats.totalUsers, accent: "#6C63FF" },
    { label: "DAU", value: 0, accent: "#38BDF8" },
    { label: "Games", value: 0, accent: "#2DD4A7" },
    { label: "Tournaments", value: 0, accent: "#FFB547" },
    { label: "Lines of Code", value: 0, accent: "#A78BFA" },
    { label: "Avg Win Time", value: 0, accent: "#FF6B6B", suffix: "min" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {items.map((item) => (
        <ArenaCard key={item.label} className="p-5">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: item.accent }}
            />
            <p
              className="text-xs font-medium truncate"
              style={{ color: "var(--ca-text-muted)" }}
            >
              {item.label}
            </p>
          </div>
          <AnimatedNumber value={item.value} suffix={item.suffix} />
        </ArenaCard>
      ))}
    </div>
  );
};

const PodiumItem = ({ rank, name, score, isWinner }) => {
  const height = rank === 1 ? "h-32" : rank === 2 ? "h-24" : "h-20";
  const badgeColor =
    rank === 1 ? "#FFB547" : rank === 2 ? "#CBD5EE" : "#FF6B6B";

  return (
    <div className="flex flex-col items-center w-24">
      <div
        className="w-12 h-12 rounded-full mb-2 border-2"
        style={{
          backgroundColor: "var(--ca-surface-elevated)",
          borderColor: isWinner ? "#FFB547" : "var(--ca-border-strong)",
        }}
      />
      <p
        className="text-xs font-semibold text-center truncate w-full"
        style={{ color: "var(--ca-text)" }}
      >
        {name}
      </p>
      <p className="text-[11px] font-code" style={{ color: "var(--ca-text-muted)" }}>
        {score}+
      </p>
      <div
        className={`mt-2 w-full ${height} rounded-t-xl flex items-center justify-center font-heading font-bold text-[#0B1020]`}
        style={{ backgroundColor: badgeColor }}
      >
        #{rank}
      </div>
    </div>
  );
};

const PodiumContent = ({ title, data }) => {
  const [first, second, third] = data;
  return (
    <>
      <h3
        className="mb-8 font-heading text-lg font-bold"
        style={{ color: "var(--ca-text)" }}
      >
        {title}
      </h3>
      <div className="flex justify-center items-end gap-3 h-48">
        <PodiumItem {...second} rank={2} />
        <PodiumItem {...first} rank={1} isWinner />
        <PodiumItem {...third} rank={3} />
      </div>
    </>
  );
};

const RegionContent = ({ title, data }) => {
  const [first, second, third] = data;
  return (
    <>
      <h3
        className="mb-6 font-heading text-lg font-bold"
        style={{ color: "var(--ca-text)" }}
      >
        {title}
      </h3>
      <div className="flex justify-center items-end gap-3 h-48">
        <PodiumItem name={second.name} score={second.users} rank={2} />
        <PodiumItem name={first.name} score={first.users} rank={1} isWinner />
        <PodiumItem name={third.name} score={third.users} rank={3} />
      </div>
    </>
  );
};

const ExplorePage = () => {
  const [totalUsers, setTotalUsers] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axiosClient.get("/user/explore/stats");
        setTotalUsers(response.data.totalUsers || 0);
      } catch (error) {
        console.error("Failed to fetch total accounts:", error);
      }
    };
    fetchStats();
  }, []);

  const stats = {
    totalUsers,
    currentCountryTop3: [
      { name: "Revathi", score: 9821 },
      { name: "Sky", score: 9540 },
      { name: "Kunal", score: 9321 },
    ],
    previousCountryTop3: [
      { name: "Nidhi", score: 9400 },
      { name: "Saket", score: 9300 },
      { name: "Krishna", score: 9100 },
    ],
    cleanSweepTop3: [
      { name: "ShadowCoder", score: 12 },
      { name: "BugHunter", score: 10 },
      { name: "FastAlgo", score: 9 },
    ],
    legendaryTop3: [
      { name: "CodeTitan", score: 5 },
      { name: "AlgoKing", score: 4 },
      { name: "BinaryGod", score: 3 },
    ],
    languages: [
      { name: "JavaScript", value: 40 },
      { name: "C++", value: 25 },
      { name: "Python", value: 20 },
      { name: "Java", value: 15 },
    ],
    topRegions: [
      { name: "India", users: 54000 },
      { name: "USA", users: 22000 },
      { name: "Germany", users: 12000 },
    ],
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "var(--ca-bg)",
        color: "var(--ca-text)",
      }}
    >
      <Header2 />

      <main className="flex-grow py-12 sm:py-16">
        <div className="ca-container space-y-10">
          <SectionHeader
            eyebrow="7CodeArena Live Stats"
            title="Explore the Arena"
            subtitle="Live account totals and upcoming competitive leaderboards across regions and languages."
          />

          <StatsGrid stats={stats} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ComingSoonCard>
              <PodiumContent
                title="Current Country Leaderboard"
                data={stats.currentCountryTop3}
              />
            </ComingSoonCard>

            <ComingSoonCard>
              <PodiumContent
                title="Previous Country Leaderboard"
                data={stats.previousCountryTop3}
              />
            </ComingSoonCard>

            <ComingSoonCard>
              <PodiumContent
                title="Clean Sweep Coders (7h)"
                data={stats.cleanSweepTop3}
              />
            </ComingSoonCard>

            <ComingSoonCard>
              <PodiumContent
                title="Legendary Achievements (24h)"
                data={stats.legendaryTop3}
              />
            </ComingSoonCard>
          </div>

          <ComingSoonCard>
            <RegionContent title="Top Regions" data={stats.topRegions} />
          </ComingSoonCard>

          <ComingSoonCard>
            <div>
              <h3
                className="mb-4 font-heading text-lg font-bold"
                style={{ color: "var(--ca-text)" }}
              >
                Most Used Languages
              </h3>
              <div className="w-full h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.languages}
                      dataKey="value"
                      outerRadius={95}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {stats.languages.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </ComingSoonCard>
        </div>
      </main>

      <Footer2 />
    </div>
  );
};

export default ExplorePage;
