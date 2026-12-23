import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, Trophy, Globe, Clock } from "lucide-react";
import { useGame } from "../../context/GameContext";

const tabs = ["My League", "Friends", "Country", "World"];

const RANK_ACCENTS = {
  1: "#FFB547",
  2: "#CBD5EE",
  3: "#FF6B6B",
};

export default function Leaderboard() {
  const { closeOverlay } = useGame();
  const [active, setActive] = useState(2); // default Country

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{
        backgroundColor: "#0B1020",
        color: "#F4F6FB",
      }}
    >
      {/* TOP BAR */}
      <div
        className="border-b px-4 py-3 shrink-0"
        style={{
          backgroundColor: "#141B30",
          borderColor: "#26304D",
        }}
      >
        <div className="flex items-center justify-between gap-3 mb-3">
          <button
            type="button"
            onClick={() => closeOverlay(null)}
            aria-label="Close leaderboard"
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-heading font-semibold cursor-pointer"
            style={{
              backgroundColor: "#1A233D",
              borderColor: "#26304D",
              color: "#F4F6FB",
            }}
          >
            <ArrowLeft size={15} />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2 font-heading text-sm font-bold">
            <Trophy size={16} style={{ color: "#FFB547" }} />
            <span>Leaderboard</span>
          </div>

          <div className="w-16" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-4 gap-1.5" role="tablist">
          {tabs.map((t, i) => {
            const isActive = active === i;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className="rounded-lg px-2 py-2 text-xs font-heading font-semibold cursor-pointer transition-opacity"
                style={{
                  backgroundColor: isActive ? "#6C63FF" : "#1A233D",
                  color: isActive ? "#FFFFFF" : "#9AA5C3",
                }}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto p-4">
        {active === 2 && <LeaderboardTable type="country" />}
        {active === 3 && <LeaderboardTable type="world" />}
        {(active === 0 || active === 1) && (
          <div
            className="flex flex-col items-center justify-center h-full rounded-2xl border p-8 text-center"
            style={{
              backgroundColor: "#141B30",
              borderColor: "#26304D",
            }}
          >
            <Trophy size={28} style={{ color: "#9AA5C3" }} className="mb-3" />
            <p className="font-heading text-base font-bold text-[#F4F6FB]">
              {tabs[active]}
            </p>
            <p className="mt-1 text-xs text-[#9AA5C3]">
              Rankings for this tab will populate once matches are recorded.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function LeaderboardTable({ type }) {
  const players = [
    { rank: 1, name: "O I 9 OLD", club: "PORTU AL 999^", coins: "44.75B", level: 646 },
    { rank: 2, name: "HBD ABDURRAHMAN", club: "UNIVERSO LATINO", coins: "35.30B", level: 382 },
    { rank: 3, name: "TG - @Tecsen007", club: "No Club", coins: "30.65B", level: 312 },
    { rank: 4, name: "Destroza lesvis", club: "CESAR.CDMX", coins: "26.80B", level: 453 },
    { rank: 5, name: "IMPERANTES", club: "", coins: "26.50B", level: 710 },
    { rank: 944063, name: "saket", club: "No Club", coins: "0", level: 2, me: true },
  ];

  return (
    <div className="space-y-3">
      {/* HEADER BAR */}
      <div
        className="flex flex-wrap items-center gap-3 rounded-xl border px-4 py-3"
        style={{
          backgroundColor: "#141B30",
          borderColor: "#26304D",
        }}
      >
        <div className="inline-flex items-center gap-2 font-heading text-sm font-bold text-[#F4F6FB]">
          <Globe size={16} style={{ color: "#38BDF8" }} />
          <span>{type === "country" ? "Country" : "World"}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 font-code text-xs text-[#9AA5C3]">
          <Clock size={13} style={{ color: "#FFB547" }} />
          <span>Ends in: 4d 22h 42m</span>
        </div>

        <div className="ml-auto flex items-center gap-2 font-code text-[11px]">
          <span className="text-[#FFB547]">1. 40</span>
          <span className="text-[#CBD5EE]">2. 20</span>
          <span className="text-[#FF6B6B]">3. 10</span>
        </div>

        <button
          type="button"
          className="rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer"
          style={{
            backgroundColor: "#1A233D",
            borderColor: "#37456D",
            color: "#F4F6FB",
          }}
        >
          Last week results
        </button>
      </div>

      {/* READABLE TABLE */}
      <div
        className="overflow-x-auto rounded-xl border"
        style={{
          backgroundColor: "#141B30",
          borderColor: "#26304D",
        }}
      >
        <table className="w-full text-left border-collapse">
          <thead>
            <tr
              className="border-b font-code text-[11px] uppercase tracking-wider text-[#9AA5C3]"
              style={{ borderColor: "#26304D", backgroundColor: "#0F162A" }}
            >
              <th className="px-4 py-2.5 w-20">Rank</th>
              <th className="px-4 py-2.5">Player</th>
              <th className="px-4 py-2.5 w-24">Level</th>
              <th className="px-4 py-2.5 text-right w-40">Weekly Winnings</th>
            </tr>
          </thead>
          <tbody>
            {players.map((p) => {
              const badgeColor = RANK_ACCENTS[p.rank];
              return (
                <tr
                  key={`${p.rank}-${p.name}`}
                  className="border-b last:border-b-0"
                  style={{
                    borderColor: "#26304D",
                    backgroundColor: p.me ? "rgba(45, 212, 167, 0.12)" : "transparent",
                  }}
                >
                  <td className="px-4 py-3 font-code text-sm font-bold">
                    {badgeColor ? (
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-[#0B1020]"
                        style={{ backgroundColor: badgeColor }}
                      >
                        {p.rank}
                      </span>
                    ) : (
                      <span className="text-[#9AA5C3]">#{p.rank}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-heading text-xs font-bold"
                        style={{
                          backgroundColor: "#1A233D",
                          borderColor: p.me ? "#2DD4A7" : "#37456D",
                          color: "#F4F6FB",
                        }}
                      >
                        {p.name.charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <div className="font-heading text-sm font-bold text-[#F4F6FB] truncate">
                          {p.name}
                          {p.me && (
                            <span className="ml-2 rounded px-1.5 py-0.5 font-code text-[10px] font-semibold bg-[#2DD4A7]/20 text-[#2DD4A7]">
                              You
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#9AA5C3] truncate">
                          {p.club || "No Club"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-code text-xs">
                    <span
                      className="rounded-md border px-2 py-1"
                      style={{
                        borderColor: "#26304D",
                        backgroundColor: "#1A233D",
                        color: "#CBD5EE",
                      }}
                    >
                      Lv {p.level}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-code text-sm font-bold text-[#FFB547] tabular-nums">
                    {p.coins}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
