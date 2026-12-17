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
          blurb="No fake mastery percentages. Fundamentals I've learned, skills I'm learning right now (this site proves the Next.js ones), and the pillars I'm building toward."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {skillTiers.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 0.1} className="h-full">
              <TiltCard max={6} className="glass rounded-3xl p-6">
                <div className={`h-1.5 w-14 rounded-full bg-gradient-to-r ${tier.accent}`} />
                <h3 className="font-display mt-4 text-xl font-bold">{tier.title}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-70">{tier.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tier.skills.map((s) => (
                    <span key={s} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[13px] font-semibold dark:border-white/15 dark:bg-white/5">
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
