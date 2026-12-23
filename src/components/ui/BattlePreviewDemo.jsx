import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, CheckCircle2, Code2, Play, Trophy } from "lucide-react";

const LEFT_CODE = [
  "vector<int> twoSum(vector<int>& a, int t) {",
  "  unordered_map<int, int> seen;",
  "  for (int i = 0; i < (int)a.size(); i++) {",
  "    int need = t - a[i];",
  "    if (seen.count(need))",
  "      return { seen[need], i };",
  "    seen[a[i]] = i;",
  "  }",
  "  return {};",
  "}",
];

const RIGHT_CODE = [
  "int[] twoSum(int[] a, int target) {",
  "  var map = new HashMap<Integer, Integer>();",
  "  for (int i = 0; i < a.length; i++) {",
  "    int diff = target - a[i];",
  "    if (map.containsKey(diff))",
  "      return new int[] { map.get(diff), i };",
  "    map.put(a[i], i);",
  "  }",
  "  return new int[] {};",
  "}",
];

const TOTAL_SECONDS = 85; // 01:25 demo countdown

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function BattlePreviewDemo() {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) {
      setPrefersReduced(true);
      return;
    }

    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 14 ? TOTAL_SECONDS : prev - 1));
    }, 1000);

    return () => clearInterval(id);
  }, []);

  const cycleProgress = prefersReduced
    ? 0.72
    : Math.min(1, Math.max(0.18, (TOTAL_SECONDS - secondsLeft) / (TOTAL_SECONDS - 22)));

  const leftPct = Math.round(52 + cycleProgress * 48); // reaches 100%
  const rightPct = Math.round(40 + cycleProgress * 45); // reaches 85%
  const leftFinished = leftPct >= 100;

  const leftLinesShown = Math.min(
    LEFT_CODE.length,
    Math.max(5, Math.round(5 + cycleProgress * (LEFT_CODE.length - 5)))
  );
  const rightLinesShown = Math.min(
    RIGHT_CODE.length,
    Math.max(4, Math.round(4 + cycleProgress * (RIGHT_CODE.length - 4)))
  );

  return (
    <div
      className="ca-card w-full overflow-hidden"
      style={{
        backgroundColor: "var(--ca-surface)",
        borderColor: "var(--ca-border-strong)",
        boxShadow: "var(--ca-shadow-lg)",
      }}
      aria-label="Demo preview of a 1v1 coding battle"
    >
      {/* Window Top Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{
          borderColor: "var(--ca-border)",
          backgroundColor: "var(--ca-surface-elevated)",
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Code2
            size={15}
            style={{ color: "var(--ca-primary)" }}
            aria-hidden="true"
          />
          <span
            className="font-heading text-xs sm:text-sm font-semibold truncate"
            style={{ color: "var(--ca-text)" }}
          >
            1v1 Battle Arena
          </span>
          <span
            className="rounded-full border px-2 py-0.5 font-code text-[10px] font-semibold uppercase tracking-wider shrink-0"
            style={{
              borderColor: "rgba(255, 181, 71, 0.5)",
              backgroundColor: "rgba(255, 181, 71, 0.14)",
              color: "var(--ca-cta)",
            }}
          >
            Demo Preview
          </span>
        </div>

        <div
          className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-code text-xs font-semibold tabular-nums"
          style={{
            borderColor: "var(--ca-border)",
            backgroundColor: "var(--ca-code-bg)",
            color: "#F4F6FB",
          }}
        >
          <Clock size={12} style={{ color: "#FFB547" }} aria-hidden="true" />
          <span>{formatTime(secondsLeft)}</span>
        </div>
      </div>

      {/* Problem Prompt Strip */}
      <div
        className="flex items-center justify-between gap-2 border-b px-4 py-2.5 text-xs"
        style={{
          borderColor: "var(--ca-border)",
          backgroundColor: "var(--ca-bg-alt)",
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="rounded px-1.5 py-0.5 font-code text-[10px] font-semibold shrink-0"
            style={{
              backgroundColor: "rgba(255, 107, 107, 0.16)",
              color: "#FF6B6B",
            }}
          >
            DSA
          </span>
          <span
            className="font-medium truncate"
            style={{ color: "var(--ca-text-secondary)" }}
          >
            Two Sum — return indices adding up to target
          </span>
        </div>
        <span
          className="hidden sm:inline-flex items-center gap-1 font-code text-[10px] shrink-0"
          style={{ color: "var(--ca-text-muted)" }}
        >
          <Play size={10} aria-hidden="true" /> Sample
        </span>
      </div>

      {/* Two Split Code Editors */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x"
        style={{
          backgroundColor: "var(--ca-code-bg)",
          borderColor: "var(--ca-code-border)",
        }}
      >
        {/* Player A Editor */}
        <div className="flex flex-col min-w-0" style={{ borderColor: "var(--ca-code-border)" }}>
          <div
            className="flex items-center justify-between gap-2 border-b px-3.5 py-2"
            style={{ borderColor: "var(--ca-code-border)" }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-heading text-[11px] font-bold"
                style={{
                  backgroundColor: "rgba(108, 99, 255, 0.22)",
                  color: "#CBD5EE",
                }}
              >
                P1
              </span>
              <span className="text-xs font-semibold text-[#F4F6FB] truncate">
                Player A
              </span>
              <AnimatePresence>
                {leftFinished && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.22 }}
                    className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-code text-[9px] font-semibold bg-[#2DD4A7]/20 text-[#2DD4A7] shrink-0"
                  >
                    <Trophy size={9} aria-hidden="true" /> AC
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <span className="font-code text-[10px] text-[#9AA5C3] shrink-0">
              main.cpp
            </span>
          </div>

          <pre className="font-code text-[10px] xl:text-[10.5px] leading-[1.65] px-3 py-3 overflow-x-auto text-[#CBD5EE] min-h-[188px]">
            {LEFT_CODE.map((line, i) => (
              <div
                key={i}
                className="flex gap-2"
                style={{
                  opacity: i < leftLinesShown ? 1 : 0.2,
                  transition: "opacity 280ms ease",
                }}
              >
                <span className="select-none text-[#5B6785] w-3 text-right shrink-0">
                  {i + 1}
                </span>
                <code className="whitespace-pre">{line}</code>
              </div>
            ))}
          </pre>

          <div
            className="border-t px-3.5 py-2.5"
            style={{ borderColor: "var(--ca-code-border)" }}
          >
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="inline-flex items-center gap-1 font-code text-[#9AA5C3]">
                {leftFinished && (
                  <CheckCircle2 size={12} style={{ color: "#2DD4A7" }} aria-hidden="true" />
                )}
                Tests passed
              </span>
              <span className="font-code font-semibold text-[#2DD4A7] tabular-nums">
                {leftPct}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1E2945]">
              <div
                className="h-full w-full origin-left rounded-full"
                style={{
                  backgroundColor: "#2DD4A7",
                  transform: `scaleX(${leftPct / 100})`,
                  transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Player B Editor */}
        <div className="flex flex-col min-w-0" style={{ borderColor: "var(--ca-code-border)" }}>
          <div
            className="flex items-center justify-between gap-2 border-b px-3.5 py-2"
            style={{ borderColor: "var(--ca-code-border)" }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-heading text-[11px] font-bold"
                style={{
                  backgroundColor: "rgba(255, 181, 71, 0.2)",
                  color: "#FFB547",
                }}
              >
                P2
              </span>
              <span className="text-xs font-semibold text-[#F4F6FB] truncate">
                Player B
              </span>
            </div>
            <span className="font-code text-[10px] text-[#9AA5C3] shrink-0">
              Main.java
            </span>
          </div>

          <pre className="font-code text-[10px] xl:text-[10.5px] leading-[1.65] px-3 py-3 overflow-x-auto text-[#CBD5EE] min-h-[188px]">
            {RIGHT_CODE.map((line, i) => (
              <div
                key={i}
                className="flex gap-2"
                style={{
                  opacity: i < rightLinesShown ? 1 : 0.2,
                  transition: "opacity 280ms ease",
                }}
              >
                <span className="select-none text-[#5B6785] w-3 text-right shrink-0">
                  {i + 1}
                </span>
                <code className="whitespace-pre">{line}</code>
              </div>
            ))}
          </pre>

          <div
            className="border-t px-3.5 py-2.5"
            style={{ borderColor: "var(--ca-code-border)" }}
          >
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="font-code text-[#9AA5C3]">Tests passed</span>
              <span className="font-code font-semibold text-[#FFB547] tabular-nums">
                {rightPct}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1E2945]">
              <div
                className="h-full w-full origin-left rounded-full"
                style={{
                  backgroundColor: "#FFB547",
                  transform: `scaleX(${rightPct / 100})`,
                  transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div
        className="flex items-center justify-between gap-2 border-t px-4 py-2 text-[11px]"
        style={{
          borderColor: "var(--ca-border)",
          backgroundColor: "var(--ca-surface-elevated)",
          color: "var(--ca-text-muted)",
        }}
      >
        <span>Illustrative 1v1 match preview — not a live match.</span>
        <span className="font-code shrink-0">C++ · Java</span>
      </div>
    </div>
  );
}
