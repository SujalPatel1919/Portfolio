/**
 * ============================================================
 *  PROJECTS — only YOU can change these (by editing this file
 *  in your GitHub repo). There is no admin panel, no upload
 *  form, and no API that accepts new projects — so nobody
 *  else can add, edit, or inject a project on your site.
 *
 *  HOW TO PUBLISH A NEW PROJECT (when it's actually finished):
 *    1. Copy any block below.
 *    2. Set status: "live" and visible: true.
 *    3. Add real https:// GitHub + live-demo URLs.
 *    4. Commit + push. It appears on the site + resume automatically.
 *
 *  SAFETY RULES BUILT IN:
 *    - Secure by default: a project shows ONLY if visible === true.
 *      Forgetting the flag keeps it hidden (fail-closed).
 *    - Buttons render only for status "live" projects, and only
 *      for validated https:// (or same-site "/") URLs. Anything
 *      else (javascript:, data:, malformed) is silently dropped.
 *    - No HTML is ever injected from this file — text is rendered
 *      as plain React text, so markup/scripts can't execute.
 * ============================================================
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
  /** Publish switch — ONLY the repo owner flips this. Default absent = hidden. */
  visible?: boolean;
  year: string;
  description: string;
  problem: string;
  stack: string[];
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  /** Roadmap % shown only while hidden/in-development notes are referenced in your README. */
  progress?: number;
}

export const projects: Project[] = [
  {
    id: "portfolio",
    title: "3D Portfolio Website",
    category: "full-stack",
    status: "live",
    visible: true,
    year: "2026",
    description:
      "A cream-and-gold, glass-style portfolio built with Next.js — animated 3D hero, rotating-role headline, dark/light themes matched to my GitHub profile, a printable resume generated from the same data, and a validated contact form.",
    problem:
      "A student with fundamentals but no shipped projects needs proof of work a recruiter can judge in under a minute — on mobile, with no login.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion"],
    highlights: [
      "Real-time 3D hero scene that degrades gracefully on mobile and respects reduced-motion settings",
      "Single data source drives both the website and the one-page resume — they can never disagree",
      "Server-side contact form with validation and honeypot anti-spam",
      "Live GitHub statistics fetched from the GitHub API",
    ],
    githubUrl: "https://github.com/SujalPatel1919/Portfolio",
    demoUrl: "https://portfolio-gamma-rosy-67.vercel.app",
    progress: 100,
  },

  {
    id: "grimoire",
    title: "Grimoire — Cozy Fantasy PDF Reader",
    category: "full-stack",
    status: "live",
    visible: true,
    year: "2026",
    description:
      "A frontend-only PDF reader that turns any PDF into a large 3D book read by lamplight — curling Flip 3D, Slide and Scroll page-turn modes, reading-light presets, generative rain-and-piano ambience, and a personal library stored entirely in the browser (no server, no uploads).",
    problem:
      "Default PDF viewers are flat and joyless — and uploading personal documents to cloud readers feels wrong. Grimoire proves a rich, atmospheric reading experience can live entirely on-device.",
    stack: ["Vite", "Vanilla JavaScript", "PDF.js", "Dexie / IndexedDB", "pdf-lib", "Web Audio API"],
    highlights: [
      "Three page-turn modes — Slide, a segmented curling Flip 3D, and continuous Scroll — with pre-rendered pages so there are no blank-page flashes mid-flip",
      "Local accounts with salted/hashed passwords plus a guest mode with a signup gate; library, progress and bookmarks persist in IndexedDB",
      "Rain, piano and paper-rustle audio synthesized live with the Web Audio API — zero audio files, works offline",
      "Six reading-light presets plus a custom colour, and an original sample book generated at runtime with pdf-lib",
    ],
    githubUrl: "https://github.com/SujalPatel1919/Grimoire",
    // demoUrl: add the Vercel live URL here once Grimoire is deployed.
    progress: 100,
  },

  // ---- Hidden until published on HIS GitHub. Flip visible:true + status:"live" to publish. ----

  {
    // Finished 5th-semester team project. Sujal's role: App/UI & Backend.
    // Code is currently with teammates — publish only after a copy is on
    // SujalPatel1919's GitHub. TODO: add model stack (teammates' part),
    // exact features, screenshots/demo, and repo URL before flipping visible.
    id: "scam-call-detection",
    title: "AI-Powered Scam Call Detection",
    category: "ai-data",
    status: "building",
    visible: false,
    year: "5th Sem",
    description:
      "Finished semester team project that uses AI to detect scam calls. Sujal's part: app/UI and backend layer integrating the detection model built by teammates.",
    problem:
      "Phone scams are hard to spot in the moment — give a user a fast, clear warning signal during or right after a suspicious call.",
    stack: ["App / UI", "Backend", "AI Model Integration"],
    highlights: [
      "Built the app/UI and backend layer of a finished team project",
      "Integrated the AI scam-detection model into a usable flow",
      "End-to-end semester project: scope, build, and finish — not a tutorial clone",
    ],
    progress: 80,
  },

  {
    id: "data-dashboard",
    title: "Data Analysis Dashboard",
    category: "ai-data",
    status: "building",
    visible: false,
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
    progress: 15,
  },

  {
    id: "ai-fullstack-app",
    title: "AI-Powered Web App",
    category: "full-stack",
    status: "planned",
    visible: false,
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
    progress: 0,
  },

  {
    id: "flutter-app",
    title: "Flutter Mobile App",
    category: "mobile",
    status: "planned",
    visible: false,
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
    progress: 0,
  },
];

/** Only explicitly-published projects ever reach the UI or the resume. */
export const visibleProjects = projects.filter((p) => p.visible === true);
