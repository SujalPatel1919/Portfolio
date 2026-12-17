"use client";

import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { skillTiers } from "@/data/profile";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Skills"
          title="Honest skills, organized by stage"
          blurb="No fake mastery percentages. Programming fundamentals, data & AI/ML tools I've used in coursework and projects, and skills I'm learning right now — this site itself proves the Next.js ones."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {skillTiers.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 0.1} className="h-full">
              <TiltCard max={6} className="glass rounded-3xl p-6">
                <div className="h-[3px] w-12 rounded-full bg-gold" />
                <h3 className="font-display mt-4 text-xl font-bold">{tier.title}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-70">{tier.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tier.skills.map((s) => (
                    <span key={s} className="rounded-full border border-gold/40 bg-white/40 px-3 py-1.5 text-[13px] font-semibold dark:border-gold/30 dark:bg-white/5">
                      {s}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
