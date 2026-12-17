"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, ExternalLink, Hammer, CalendarRange } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { projects, categoryLabels, type ProjectCategory } from "@/data/projects";

type Filter = "all" | ProjectCategory;
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "ai-data", label: "AI & Data" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "mobile", label: "Mobile" },
];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Projects"
          title="Proof of work, building in public"
          blurb="One shipped project so far — this portfolio. The rest are honest in-development cards that turn into live case studies as each pillar gets built."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by pillar">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4.5 py-2 text-sm font-semibold transition ${filter === f.id ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/25" : "glass hover:scale-[1.03]"}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className={p.id === "portfolio" ? "md:col-span-2" : ""}
              >
                <TiltCard max={5} className="glass group overflow-hidden rounded-3xl">
                  <div className={`h-2 bg-gradient-to-r ${p.accent}`} />
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="rounded-full bg-violet-600/15 px-3 py-1 text-violet-500 dark:text-violet-300">{categoryLabels[p.category]}</span>
                      <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 ${p.status === "live" ? "bg-emerald-500/15 text-emerald-500" : "bg-amber-500/15 text-amber-500"}`}>
                        {p.status !== "live" && <Hammer size={12} />} {p.statusLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 opacity-60"><CalendarRange size={12} /> {p.year}</span>
                    </div>

                    <h3 className="font-display mt-4 text-2xl font-bold tracking-tight">{p.title}</h3>
                    <p className="mt-2 leading-relaxed opacity-80">{p.description}</p>
                    <p className="mt-3 text-sm leading-relaxed opacity-65"><span className="font-bold opacity-90">The problem: </span>{p.problem}</p>

                    <ul className="mt-4 space-y-1.5 text-sm opacity-80">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-2"><span className="mt-0.5 text-cyan-400">▸</span>{h}</li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span key={s} className="rounded-md bg-white/8 px-2.5 py-1 text-xs font-semibold dark:bg-white/10">{s}</span>
                      ))}
                    </div>

                    {p.status !== "live" && typeof p.progress === "number" && (
                      <div className="mt-5">
                        <div className="flex justify-between text-xs font-semibold opacity-70"><span>Roadmap progress</span><span>{p.progress}%</span></div>
                        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                          <motion.div initial={{ width: 0 }} whileInView={{ width: `${p.progress}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                            className={`h-full rounded-full bg-gradient-to-r ${p.accent}`} />
                        </div>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap gap-3">
                      {p.githubUrl && (
                        <a href={p.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold transition hover:scale-[1.03] dark:bg-white/10">
                          <Github size={16} /> GitHub
                        </a>
                      )}
                      {p.demoUrl && (
                        <a href={p.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white transition hover:scale-[1.03]">
                          <ExternalLink size={16} /> Live Demo
                        </a>
                      )}
                      {p.status !== "live" && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/25 px-4 py-2 text-sm font-medium opacity-70 dark:border-white/25">
                          Follow along on GitHub — link added at launch
                        </span>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
