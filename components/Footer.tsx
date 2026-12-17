import { Github, Linkedin, Instagram, ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-gold/30 dark:border-gold/25 py-10 dark:border-gold/30 dark:border-gold/25">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 text-center">
        <p className="font-display text-lg font-bold"><span className="gradient-text">SP</span> · {profile.name}</p>
        <p className="max-w-md text-sm opacity-65">B.Tech CSE '28, {profile.university} · {profile.location} · Built with Next.js, TypeScript & Three.js</p>
        <div className="flex items-center gap-3">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass rounded-full p-2.5 transition hover:scale-110"><Github size={17} /></a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass rounded-full p-2.5 transition hover:scale-110"><Linkedin size={17} /></a>
          <a href={profile.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="glass rounded-full p-2.5 transition hover:scale-110"><Instagram size={17} /></a>
          <a href="#top" aria-label="Back to top" className="glass rounded-full p-2.5 transition hover:scale-110"><ArrowUp size={17} /></a>
        </div>
        <p className="text-xs opacity-45">© {year} {profile.name}. “{profile.tagline}”</p>
      </div>
    </footer>
  );
}
