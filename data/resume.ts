import { profile, timeline, certifications, getEmail } from "./profile";
import { visibleProjects, categoryLabels } from "./projects";

/**
 * Resume content is DERIVED from profile/projects data, so editing those
 * files automatically updates /resume. Add hackathon detail here (or in
 * profile.timeline) as you recover it — nothing is invented.
 */
export const resume = {
  name: profile.name,
  title: "Computer Science Student | AI/ML · Data Analytics · Full-Stack · Mobile Development",
  targetRoles: "Seeking Internships: AI/ML · Data Analyst · Full-Stack Developer · Mobile App Developer",
  availability: "Open to Internships — India · Remote/Hybrid",
  location: profile.location,
  email: getEmail(),
  linkedin: profile.socials.linkedin,
  github: profile.socials.github,
  summary:
    "B.Tech Computer Science student (Karnavati University, Class of 2028) seeking internships in AI/ML, Data Analytics, Full-Stack Development, and Mobile App Development. Foundations in Python, Java, and C++ (OOP), with hands-on data/ML tooling (Pandas, NumPy, SQL, scikit-learn, TensorFlow) in coursework and projects. Completed Deloitte Data Analytics simulation; finished AI scam-call detection team project (app/UI & backend); Smart India Hackathon 2026 Top 100 team. Currently building with Next.js/TypeScript and Dart/Flutter.",
  education: [
    {
      school: profile.university,
      degree: profile.degree,
      period: "Expected 2028",
      location: profile.location,
      bullets: [
        "Relevant foundations: Programming in Python, Java and C++; Object-Oriented Programming (OOP); data analysis and machine learning tooling.",
      ],
    },
  ],
  // Grouped with the exact keywords recruiters/ATS search for. Learning skills
  // are labelled as such — nothing here claims mastery he hasn't stated.
  skills: [
    { label: "Programming Languages", items: ["Python", "Java", "C++", "Object-Oriented Programming (OOP)"] },
    { label: "Data & Machine Learning", items: ["Data Analysis", "Machine Learning", "Pandas", "NumPy", "SQL", "Matplotlib", "Jupyter Notebook", "scikit-learn", "TensorFlow"] },
    { label: "Web Development", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Full-Stack Development"] },
    { label: "Mobile Development (Learning)", items: ["Dart", "Flutter"] },
    { label: "Tools & Platforms", items: ["Git", "GitHub", "AWS"] },
  ],
  // Only published projects appear on the resume — hidden/planned ones never leak in.
  projects: visibleProjects.map((p) => ({
    title: p.title,
    category: categoryLabels[p.category],
    stack: p.stack.join(" · "),
    bullets:
      p.status === "live"
        ? p.highlights.slice(0, 3) // top 3 proof points keep the resume to one page
        : [`${p.description}`],
    link: p.githubUrl,
  })),
  certifications: certifications.map((c) => ({
    title: c.title,
    issuer: `${c.subtitle} — ${c.shortIssuer ?? c.issuer}`,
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
