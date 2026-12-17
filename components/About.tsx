import { GraduationCap, MapPin, CalendarClock, BriefcaseBusiness } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile } from "@/data/profile";

const facts = [
  { icon: GraduationCap, label: "Education", value: `${profile.degree} — ${profile.university}` },
  { icon: CalendarClock, label: "Graduating", value: `Class of ${profile.graduationYear}` },
  { icon: MapPin, label: "Based in", value: profile.location },
  { icon: BriefcaseBusiness, label: "Seeking", value: "Internships — AI/ML · Data · Full-Stack · Mobile" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="About" title="A student who builds, one pillar at a time" />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal>
            <div className="space-y-4 text-[16px] leading-relaxed opacity-85">
              {profile.about.map((p, i) => <p key={i}>{p}</p>)}
              <p className="border-l-4 border-gold pl-4 font-display text-lg italic opacity-90">“{profile.tagline}”</p>
            </div>
          </Reveal>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.07}>
                <div className="glass spotlight h-full rounded-2xl p-5">
                  <f.icon className="text-gold-deep dark:text-gold-light" size={22} />
                  <p className="mt-3 text-xs font-bold tracking-widest uppercase opacity-60">{f.label}</p>
                  <p className="mt-1 text-[15px] font-semibold leading-snug">{f.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
