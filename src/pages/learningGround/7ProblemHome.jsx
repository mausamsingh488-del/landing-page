import Header2 from "../../components/learningGround/Header";
import Footer2 from "../../components/learningGround/Footer";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  Code2,
  Brain,
  Languages,
  Database,
  Network,
  Cpu,
  Layers,
  Globe,
  Puzzle,
  TableProperties,
  Lightbulb,
  GitFork,
  Infinity as InfinityIcon,
  Cloud,
  LineChart,
  BrainCircuit,
  BugPlay,
  ShieldAlert,
  Workflow,
} from "lucide-react";
import { ArenaCard, UniverseBadge } from "../../components/ui";

const SECTIONS = [
  {
    id: "dsa",
    order: 1,
    title: "DSA Arena",
    icons: [Code2],
    accentKey: "coral",
    color: "#FF6B6B",
    desc: "Solve complex algorithmic challenges.",
  },
  {
    id: "logic-literacy",
    order: 2,
    title: "Logic & Literacy",
    icons: [Puzzle, Brain, Lightbulb, Languages],
    accentKey: "amber",
    color: "#FFB547",
    desc: "Puzzle | Aptitude | Reasoning | English",
  },
  {
    id: "web",
    order: 3,
    title: "Web Development",
    icons: [Globe, ShieldAlert, BugPlay],
    accentKey: "lime",
    color: "#84CC16",
    desc: "Full Stack | Cyber Security | Testing",
  },
  {
    id: "cs",
    order: 4,
    title: "Core CS",
    icons: [Network, Cpu, Layers, Database, TableProperties],
    accentKey: "teal",
    color: "#2DD4A7",
    desc: "CN | OS | OOPS | DBMS | SQL",
  },
  {
    id: "system-design",
    order: 5,
    title: "System Design",
    icons: [GitFork, Workflow],
    accentKey: "sky",
    color: "#38BDF8",
    desc: "HLD | LLD | Architect scalable, distributed systems.",
  },
  {
    id: "devops",
    order: 6,
    title: "DevOps & Cloud",
    icons: [InfinityIcon, Cloud],
    accentKey: "indigo",
    color: "#6C63FF",
    desc: "Git, Linux, CI/CD, Docker, and scalable cloud infrastructure.",
  },
  {
    id: "ai",
    order: 7,
    title: "AI & Data Science",
    icons: [BrainCircuit, LineChart],
    accentKey: "violet",
    color: "#A78BFA",
    desc: "Core math, data models, and neural networks.",
  },
];

const UniverseDomainCard = ({
  order,
  title,
  desc,
  icons = [],
  accentKey,
  color,
  onClick,
}) => {
  return (
    <ArenaCard
      as="button"
      type="button"
      onClick={onClick}
      className="group w-full text-left p-6 sm:p-7 flex flex-col justify-between cursor-pointer h-full"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <UniverseBadge accent={accentKey} dot>
            Universe 0{order}
          </UniverseBadge>
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:translate-x-1"
            style={{
              borderColor: "var(--ca-border)",
              backgroundColor: "var(--ca-bg-alt)",
              color,
            }}
          >
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>

        <div className="flex gap-2 mb-5 flex-wrap">
          {icons.map((Icon, index) => (
            <div
              key={index}
              className="w-10 h-10 flex items-center justify-center rounded-xl border"
              style={{
                borderColor: `color-mix(in srgb, ${color} 35%, transparent)`,
                backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)`,
                color,
              }}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
          ))}
        </div>

        <h2
          className="font-heading text-xl font-bold tracking-tight"
          style={{ color: "var(--ca-text)" }}
        >
          {title}
        </h2>

        <p
          className="text-sm mt-2.5 leading-relaxed border-t pt-3"
          style={{
            color: "var(--ca-text-muted)",
            borderColor: "var(--ca-border)",
          }}
        >
          {desc}
        </p>
      </div>
    </ArenaCard>
  );
};

export default function SevenProblemHome() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "var(--ca-bg)",
        color: "var(--ca-text)",
      }}
    >
      <Header2 />

      <main className="flex-grow py-12 sm:py-16 ca-hero-grid">
        <div className="ca-container">
          <header className="mb-12 text-center max-w-2xl mx-auto">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-code text-xs font-semibold uppercase tracking-[0.14em] mb-5"
              style={{
                borderColor: "var(--ca-border-strong)",
                backgroundColor: "var(--ca-surface)",
                color: "var(--ca-text-muted)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--ca-success)" }}
                aria-hidden="true"
              />
              Engineers Learning Ground
            </span>

            <h1
              className="font-heading text-4xl sm:text-5xl font-bold tracking-[-0.03em]"
              style={{ color: "var(--ca-text)" }}
            >
              7-<span style={{ color: "var(--ca-primary)" }}>Problem</span> Hub
            </h1>

            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--ca-text-muted)" }}
            >
              Select a domain, unpack complex architectures, and master the core
              fundamentals of Computer Science.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTIONS.map((section, index) => {
              const isLastItem = index === SECTIONS.length - 1;
              const positioningClass =
                SECTIONS.length % 3 === 1 && isLastItem
                  ? "lg:col-start-2"
                  : "";

              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={positioningClass}
                >
                  <UniverseDomainCard
                    {...section}
                    onClick={() => navigate(`/7problem/solve/${section.id}`)}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer2 />
    </div>
  );
}
