/**
 * ============================================================
 *  EDIT YOUR WHOLE PORTFOLIO FROM THIS FILE (+ data/projects.ts)
 *  The homepage and the /resume page both read from here,
 *  so your site and resume can never disagree.
 *  Anything marked TODO: is a placeholder for you to fill in.
 * ============================================================
 */

export const profile = {
  name: "Sujal Patel",
  firstName: "Sujal",
  // Rotating headline — all 4 target roles, kept equal (your choice)
  roles: [
    "AI/ML Developer",
    "Data Analyst",
    "Full-Stack Developer",
    "Mobile App Developer",
  ],
  pillars: ["AI/ML", "Data Analytics", "Full-Stack", "Mobile Apps"] as const,
  headline:
    "B.Tech Computer Science '28 @ Karnavati University — building in AI, Data & Modern Apps from Gujarat, India.",
  location: "Gujarat, India",
  university: "Karnavati University",
  degree: "B.Tech — Computer Science",
  graduationYear: 2028,
  availability: "Open to Internships",
  tagline: "Dreaming's fine, just don't expect it to happen without putting in the work.",
  about: [
    "I'm a Computer Science student (B.Tech '28, Karnavati University) who enjoys building across the stack — from data and AI/ML, to full-stack web apps, to mobile apps with Flutter. I don't claim mastery in any single language yet; instead, I'm building strong fundamentals and proving them with real projects, one pillar at a time.",
    "So far I've learned Python, Java, C++ and OOP at university, and used data/ML tools — Pandas, NumPy, SQL, Matplotlib, scikit-learn and TensorFlow — in coursework and projects, including a completed Deloitte Data Analytics job simulation and a finished 5th-semester AI scam-call detection team project (my part: app/UI and backend). Right now I'm learning full-stack development — this portfolio is built with Next.js + TypeScript, and Grimoire, a frontend-only PDF reader built with Vite and vanilla JavaScript, is my latest shipped project — alongside Dart/Flutter for mobile. My goal is an internship where I can turn that learning into shipped, useful products.",
  ],
  // TODO: replace with a real photo later if you want — for now your GitHub avatar is used everywhere.
  avatarUrl:
    "https://avatars.githubusercontent.com/u/193693800?s=512&v=4",
  // Email is split so simple scrapers don't grab it; it assembles on click in the UI.
  emailParts: ["sujalpatel1498", "gmail.com"],
  socials: {
    github: "https://github.com/SujalPatel1919",
    githubUsername: "SujalPatel1919",
    linkedin: "https://www.linkedin.com/in/sujal-patel-aa4056377/",
    instagram: "https://www.instagram.com/sujalpatel_1919",
  },
};

export function getEmail(): string {
  return `${profile.emailParts[0]}@${profile.emailParts[1]}`;
}

/** Honest skill tiers — no fake "90% mastery" bars. */
export const skillTiers = [
  {
    id: "fundamentals",
    title: "Fundamentals Learned",
    description: "Covered at university — comfortable writing and reasoning with these.",
    skills: ["Python", "Java", "C++", "OOP", "Git & GitHub"],
  },
  {
    id: "data-ml",
    title: "Data & AI/ML Tools Used",
    description:
      "Used repeatedly in coursework and projects — including the Deloitte Data Analytics simulation and semester ML project work.",
    skills: [
      "Pandas",
      "NumPy",
      "SQL",
      "Jupyter Notebook",
      "Matplotlib",
      "scikit-learn",
      "TensorFlow",
      "AWS",
    ],
  },
  {
    id: "learning",
    title: "Currently Learning",
    description: "In progress right now. Next.js/TypeScript is proven by this very portfolio; Vite + vanilla JavaScript by Grimoire.",
    skills: [
      "Full-Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript",
      "Vite",
      "Dart",
      "Flutter",
    ],
  },
] as const;

export const timeline = [
  {
    period: "Expected 2028",
    title: "B.Tech — Computer Science",
    subtitle: "Karnavati University · Gujarat, India",
    description:
      "Undergraduate degree with focus on programming fundamentals (Python, Java, C++, OOP), problem solving, and modern software development.",
    tag: "Education",
  },
  {
    period: "5th Semester · Finished",
    title: "AI-Powered Scam Call Detection",
    subtitle: "Semester Team Project · App / UI & Backend",
    description:
      "Finished team project that uses AI to detect scam calls. My contribution was the app/UI and backend layer — building the interface and integrating the AI detection model developed by teammates.",
    tag: "Experience",
  },
  {
    period: "Virtual Experience",
    title: "Data Analytics Job Simulation",
    subtitle: "Deloitte · Forage · Certificate of Completion",
    description:
      "Completed Deloitte's data analytics job simulation (certificate held) — practical, work-style tasks analysing business data and communicating findings.",
    tag: "Certification",
  },
  {
    period: "Ongoing",
    title: "Full-Stack Development",
    subtitle: "Learning · Next.js · React · TypeScript",
    description:
      "Learning end-to-end web development by building and shipping real projects — starting with this portfolio site, followed by Grimoire, a frontend-only PDF reader (Vite, PDF.js, IndexedDB).",
    tag: "Learning",
  },
  {
    period: "Ongoing",
    title: "Mobile App Development",
    subtitle: "Learning · Dart · Flutter",
    description:
      "Learning Dart and Flutter to build cross-platform mobile apps as part of the Mobile pillar.",
    tag: "Learning",
  },
  {
    period: "10–11 Sept 2026",
    title: "Smart India Hackathon 2026 — Preliminary Round",
    subtitle: "Team Codeblooded · Top 100 Teams, Karnavati University",
    description:
      "Competed in the preliminary round of Smart India Hackathon 2026 at Karnavati University, Gandhinagar, with Team Codeblooded — nominated among the Top 100 teams representing the university (Certificate of Appreciation, ID KU-SIH36H-ACH-2026-0256).",
    tag: "Achievement",
  },
] as const;

export interface Certification {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  /** Short issuer for the one-page resume (website cards use the full issuer). */
  shortIssuer?: string;
  date: string;
  location?: string;
  team?: string;
  credentialId?: string;
  highlight: string;
  certificateUrl?: string;
  featured?: boolean;
}

export const certifications: Certification[] = [
  {
    id: "sih-2026",
    title: "Preliminary Smart India Hackathon 2026",
    subtitle: "Certificate of Appreciation",
    issuer: "Smart India Hackathon 2026 · MoE's Innovation Cell (Govt. of India) · AICTE · KIIF",
    shortIssuer: "MoE's Innovation Cell · AICTE · KIIF",
    date: "10–11 September 2026",
    location: "Karnavati University, Gandhinagar",
    team: "Team Codeblooded",
    credentialId: "KU-SIH36H-ACH-2026-0256",
    highlight:
      "Nominated among the Top 100 teams representing Karnavati University in the Smart India Hackathon 2026 preliminary round.",
    certificateUrl: "/certificates/smart-india-hackathon-2026.pdf",
    featured: true,
  },
  {
    id: "deloitte-simulation",
    title: "Data Analytics Job Simulation",
    subtitle: "Certificate of Completion",
    issuer: "Deloitte · Forage",
    date: "Completed",
    highlight:
      "Completed Deloitte's data analytics job simulation — practical, work-style tasks analysing business data and communicating findings. Certificate held.",
    // TODO: add certificateUrl with the Deloitte PDF once uploaded to public/certificates/.
  },
];
