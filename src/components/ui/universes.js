import {
  Code2,
  Puzzle,
  Globe,
  Cpu,
  GitFork,
  Cloud,
  BrainCircuit,
} from "lucide-react";

/**
 * The 7 real learning domains from src/pages/learningGround/7ProblemHome.jsx
 * paired strictly with the 7-Universe accent tokens:
 * coral, amber, lime, teal, sky, indigo, violet.
 */
export const SEVEN_UNIVERSES = [
  {
    id: "dsa",
    order: 1,
    title: "DSA Arena",
    shortTitle: "DSA Arena",
    desc: "Solve complex algorithmic challenges.",
    route: "/7problem/solve/dsa",
    accentKey: "coral",
    color: "#FF6B6B",
    Icon: Code2,
  },
  {
    id: "logic-literacy",
    order: 2,
    title: "Logic & Literacy",
    shortTitle: "Logic & Literacy",
    desc: "Puzzle | Aptitude | Reasoning | English",
    route: "/7problem/solve/logic-literacy",
    accentKey: "amber",
    color: "#FFB547",
    Icon: Puzzle,
  },
  {
    id: "web",
    order: 3,
    title: "Web Development",
    shortTitle: "Web Dev",
    desc: "Full Stack | Cyber Security | Testing",
    route: "/7problem/solve/web",
    accentKey: "lime",
    color: "#84CC16",
    Icon: Globe,
  },
  {
    id: "cs",
    order: 4,
    title: "Core CS",
    shortTitle: "Core CS",
    desc: "CN | OS | OOPS | DBMS | SQL",
    route: "/7problem/solve/cs",
    accentKey: "teal",
    color: "#2DD4A7",
    Icon: Cpu,
  },
  {
    id: "system-design",
    order: 5,
    title: "System Design",
    shortTitle: "System Design",
    desc: "HLD | LLD | Architect scalable, distributed systems.",
    route: "/7problem/solve/system-design",
    accentKey: "sky",
    color: "#38BDF8",
    Icon: GitFork,
  },
  {
    id: "devops",
    order: 6,
    title: "DevOps & Cloud",
    shortTitle: "DevOps & Cloud",
    desc: "Git, Linux, CI/CD, Docker, and scalable cloud infrastructure.",
    route: "/7problem/solve/devops",
    accentKey: "indigo",
    color: "#6C63FF",
    Icon: Cloud,
  },
  {
    id: "ai",
    order: 7,
    title: "AI & Data Science",
    shortTitle: "AI & Data",
    desc: "Core math, data models, and neural networks.",
    route: "/7problem/solve/ai",
    accentKey: "violet",
    color: "#A78BFA",
    Icon: BrainCircuit,
  },
];

export const UNIVERSE_COLORS = {
  coral: "#FF6B6B",
  amber: "#FFB547",
  lime: "#84CC16",
  teal: "#2DD4A7",
  sky: "#38BDF8",
  indigo: "#6C63FF",
  violet: "#A78BFA",
};
