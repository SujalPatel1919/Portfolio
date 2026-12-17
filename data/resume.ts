import { profile, skillTiers, timeline, certifications, getEmail } from "./profile";
import { visibleProjects, categoryLabels } from "./projects";

/**
 * Resume content is DERIVED from profile/projects data, so editing those
 * files automatically updates /resume. Add hackathon detail here (or in
 * profile.timeline) as you recover it — nothing is invented.
 */
export const resume = {
  name: profile.name,
  title: "AI/ML · Data Analytics · Full-Stack · Mobile — B.Tech CSE '28",
  location: profile.location,
  email: getEmail(),
  linkedin: profile.socials.linkedin,
  github: profile.socials.github,
  summary:
    "Computer Science student (Karnavati University, B.Tech '28) building across AI/ML, data analytics, full-stack web, and mobile apps. Fundamentals in Python, Java, C++ and OOP; data/ML tools used in coursework and projects (Pandas, NumPy, SQL, Matplotlib, scikit-learn, TensorFlow), including a completed Deloitte Data Analytics simulation and a finished AI scam-call detection team project (app/UI & backend). Currently learning full-stack development with Next.js/TypeScript and mobile development with Dart/Flutter. Seeking internships where I can ship real, useful products.",
  education: [
    {
      school: profile.university,
      degree: profile.degree,
      period: "Expected 2028",
      location: profile.location,
      bullets: [
        "Relevant foundations: Python, Java, C++, Object-Oriented Programming, problem solving.",
        "Smart India Hackathon 2026 (Preliminary) — Team Codeblooded, nominated among Top 100 teams representing Karnavati University.",
      ],
    },
  ],
  skills: skillTiers.map((tier) => ({
    label: tier.title,
    items: [...tier.skills],
  })),
  // Only published projects appear on the resume — hidden/planned ones never leak in.
  projects: visibleProjects.map((p) => ({
    title: p.title,
    category: categoryLabels[p.category],
    stack: p.stack.join(" · "),
    bullets:
      p.status === "live"
        ? p.highlights
        : [`${p.description}`],
    link: p.githubUrl,
  })),
  certifications: certifications.map((c) => ({
    title: c.title,
    issuer: `${c.subtitle} — ${c.issuer}`,
    bullets: [
      c.highlight,
      ...(c.credentialId
        ? [`Credential ID: ${c.credentialId}${c.team ? ` · ${c.team}` : ""}`]
        : []),
    ],
  })),
  experience: timeline
    .filter((t) => t.tag === "Experience")
    .map((t) => ({
      title: t.title,
      subtitle: t.subtitle,
      period: t.period,
      bullets: [t.description],
    })),
};
