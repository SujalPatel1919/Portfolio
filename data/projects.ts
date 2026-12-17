/**
 * Project data — edit here, the homepage (filter + cards) updates automatically.
 * STATUS MATTERS: only "live" projects get demo/GitHub buttons.
 * "building" / "planned" cards are shown honestly as in-development roadmap items,
 * never dressed up as finished work.
 */

export type ProjectCategory = "ai-data" | "full-stack" | "mobile";
export type ProjectStatus = "live" | "building" | "planned";

export const categoryLabels: Record<ProjectCategory, string> = {
  "ai-data": "AI & Data",
  "full-stack": "Full-Stack",
  mobile: "Mobile",
};

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusLabel: string;
  year: string;
  description: string;
  problem: string;
  stack: string[];
  highlights: string[];
  accent: string;
  githubUrl?: string;
  demoUrl?: string;
  progress?: number; // 0-100, only for building/planned
}

export const projects: Project[] = [
  {
    id: "portfolio",
    title: "3D Portfolio Website",
    category: "full-stack",
    status: "live",
    statusLabel: "Live — you are looking at it",
    year: "2026",
    description:
      "A 3D, animated portfolio built with Next.js — with a rotating-roles hero, a real-time 3D scene, tilt cards, dark mode, a printable resume page generated from the same data, and a working contact form.",
    problem:
      "A student with fundamentals but no shipped projects needs proof of work recruiters can open in 10 seconds — on mobile, without a login.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion"],
    highlights: [
      "Real-time 3D hero scene (Three.js) that degrades gracefully on mobile",
      "Single data source drives both the website and the one-page resume",
      "Server-side contact form with validation and honeypot anti-spam",
      "Live GitHub stats fetched from the GitHub API",
    ],
    accent: "from-violet-500 via-fuchsia-500 to-cyan-400",
    // TODO: point this to the repo once the portfolio is pushed to GitHub.
    githubUrl: "https://github.com/SujalPatel1919",
    progress: 100,
  },
  {
    id: "data-dashboard",
    title: "Data Analysis Dashboard",
    category: "ai-data",
    status: "building",
    statusLabel: "In development",
    year: "Next",
    description:
      "Planned: analyse a real-world dataset end-to-end in Python — cleaning, exploratory analysis, clear charts, and written insights a non-technical reader can act on.",
    problem:
      "Turn a messy public dataset into answers: what happened, why, and what to do next.",
    stack: ["Python", "Pandas", "Data Visualisation", "SQL (learning)"],
    highlights: [
      "Data cleaning + exploratory analysis notebook",
      "A dashboard/report with charts and takeaways",
      "Honest write-up of findings, not just code",
    ],
    accent: "from-cyan-400 to-sky-600",
    progress: 15,
  },
  {
    id: "ai-fullstack-app",
    title: "AI-Powered Web App",
    category: "full-stack",
    status: "planned",
    statusLabel: "Planned",
    year: "Upcoming",
    description:
      "Planned: a full-stack web app with a genuinely useful AI feature — pick a problem (study help, notes, planning), build the UI, API and data layer around it.",
    problem:
      "Prove full-stack + AI together in one shipped, usable product instead of a tutorial clone.",
    stack: ["Next.js", "TypeScript", "AI API", "Database (learning)"],
    highlights: [
      "End-to-end: UI, API routes, and persistent data",
      "One focused AI feature, done well",
      "Deployed live with a README case study",
    ],
    accent: "from-violet-500 to-indigo-600",
    progress: 0,
  },
  {
    id: "flutter-app",
    title: "Flutter Mobile App",
    category: "mobile",
    status: "planned",
    statusLabel: "Planned",
    year: "Upcoming",
    description:
      "Planned: a small but polished cross-platform app built with Dart + Flutter — clean UI, real state management, and a use case from everyday student life.",
    problem:
      "Mobile is a target pillar: ship one real app, not just follow a Flutter tutorial.",
    stack: ["Dart", "Flutter", "Mobile UI"],
    highlights: [
      "Cross-platform Android/iOS codebase in Dart",
      "Polished, responsive mobile UI",
      "Demo video + GitHub repo with setup steps",
    ],
    accent: "from-fuchsia-500 to-pink-600",
    progress: 0,
  },
];
