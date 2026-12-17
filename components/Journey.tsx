import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { timeline } from "@/data/profile";

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Journey" title="Education, learning & hackathons" blurb="A student's timeline — degrees, what I'm learning now, and team hackathon building." />
        <div className="relative ml-2 border-l-2 border-violet-500/30 pl-8 sm:ml-6">
          {timeline.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <article className="group relative pb-10 last:pb-0">
                <span aria-hidden className="absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 ring-4 ring-[#07070d] transition group-hover:scale-125 dark:ring-[#07070d]" />
                <span className="rounded-full bg-violet-600/15 px-3 py-1 text-xs font-bold text-violet-500 dark:text-violet-300">{item.tag}</span>
                <span className="ml-3 text-xs font-semibold tracking-wide opacity-60 uppercase">{item.period}</span>
                <h3 className="font-display mt-2.5 text-xl font-bold">{item.title}</h3>
                <p className="text-sm font-semibold text-cyan-500">{item.subtitle}</p>
                <p className="mt-1.5 max-w-2xl leading-relaxed opacity-75">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
