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
    "So far I've learned Python, Java, C++ and OOP at university. Right now I'm learning full-stack development (this portfolio is built with Next.js + TypeScript) and Dart/Flutter for mobile. My goal is an internship where I can turn that learning into shipped, useful products.",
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
    accent: "from-violet-500 to-purple-500",
    skills: ["Python", "Java", "C++", "OOP", "Git & GitHub"],
  },
  {
    id: "learning",
    title: "Currently Learning",
    description: "In progress right now. Next.js/TypeScript below is proven by this very portfolio.",
    accent: "from-cyan-400 to-sky-500",
    skills: [
      "Full-Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Dart",
      "Flutter",
    ],
  },
  {
    id: "building",
    title: "Building Toward",
    description: "The four pillars I'm targeting for internships — each gets a shipped project.",
    accent: "from-fuchsia-500 to-pink-500",
    skills: ["AI / ML", "Data Analytics", "Full-Stack Apps", "Mobile Apps"],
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
    period: "Ongoing",
    title: "Full-Stack Development",
    subtitle: "Learning · Next.js · React · TypeScript",
    description:
      "Learning end-to-end web development by building and shipping real projects — starting with this portfolio site.",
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
    period: "University events",
    title: "Hackathons",
    subtitle: "Team prototypes",
    // TODO: add hackathon names, year, what your team built, and repo/demo links when you recover them.
    description:
      "Built team prototypes at university hackathons. Details and links will be added here as they're recovered.",
    tag: "Experience",
  },
] as const;
