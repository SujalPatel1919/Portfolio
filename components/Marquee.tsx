import { Sparkle } from "lucide-react";

const items = [
  "AI / ML", "Data Analytics", "Full-Stack Development", "Mobile Apps",
  "Python", "Java", "C++", "OOP", "Next.js", "React", "TypeScript",
  "Dart", "Flutter", "Git & GitHub", "Open to Internships",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-white/10 bg-violet-600/10 py-3.5 dark:border-white/10">
      <div className="flex w-max animate-marquee gap-8 pr-8">
        {row.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-8 text-sm font-semibold tracking-wide whitespace-nowrap">
            {item} <Sparkle size={13} className="text-violet-400" />
          </span>
        ))}
      </div>
    </div>
  );
}
