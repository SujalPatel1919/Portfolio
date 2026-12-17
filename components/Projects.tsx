"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import {
  visibleProjects,
  categoryLabels,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

type Filter = "all" | ProjectCategory;

/**
 * Link safety: only https:// URLs (or same-site "/" paths) are ever rendered.
 * javascript:, data:, vbscript:, protocol-relative and malformed values are dropped.
 */
function safeUrl(url?: string): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? url : undefined;
  } catch {
    return undefined;
  }
}

function ProjectCard({ project }: { project: Project }) {
  const isLive = project.status === "live";
  const demoUrl = isLive ? safeUrl(project.demoUrl) : undefined;
  const githubUrl = isLive ? safeUrl(project.githubUrl) : undefined;
  const demoExternal = demoUrl?.startsWith("https://");

  return (
    <article className="glass flex h-full flex-col rounded-2xl p-6 transition-shadow hover:shadow-[0_16px_48px_rgba(46,36,16,0.12)] sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[11px] font-bold tracking-[0.18em] text-gold-deep uppercase dark:text-gold-light">
          {categoryLabels[project.category]}
        </p>
        <p className="font-mono text-xs opacity-55">{project.year}</p>
      </div>

      <h3 className="font-display mt-3 text-2xl font-bold tracking-tight">{project.title}</h3>

      <p className="mt-2 flex items-center gap-2 text-[13px] font-semibold">
        <span
          aria-hidden
          className={`h-2 w-2 rounded-full ${isLive ? "bg-emerald-500" : "bg-amber-500"}`}
        />
        {isLive ? "Live" : "In development"}
      </p>

      <p className="mt-4 text-[15px] leading-relaxed opacity-85">{project.description}</p>

      <div className="mt-5">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase opacity-50">Problem</p>
        <p className="mt-1.5 text-sm leading-relaxed opacity-75">{project.problem}</p>
      </div>

      <div className="mt-5">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase opacity-50">Highlights</p>
        <ul className="mt-2 space-y-1.5 text-sm leading-relaxed opacity-85">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5">
              <span aria-hidden className="mt-px font-bold text-gold">—</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded border border-gold/35 px-2 py-1 font-mono text-[11px] font-medium dark:border-gold/25"
          >
            {s}
          </span>
        ))}
      </div>

      {(demoUrl || githubUrl) && (
        <div className="mt-auto flex flex-wrap gap-3 border-t border-gold/25 pt-6">
          {demoUrl && (
            <a
              href={demoUrl}
              {...(demoExternal ? { target: "_blank", rel: "noreferrer" } : {})}
              className="btn-primary"
            >
              Live Demo <ArrowUpRight size={16} />
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noreferrer" className="btn-outline">
              <Github size={16} /> Code
            </a>
          )}
        </div>
      )}
      {!demoUrl && !githubUrl && (
        <p className="mt-auto pt-6 text-sm font-medium opacity-60">
          Link will be published here at launch.
        </p>
      )}
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const presentCategories = useMemo(
    () => [...new Set(visibleProjects.map((p) => p.category))],
    []
  );
  const showFilters = presentCategories.length > 1;

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All Work" },
    ...presentCategories.map((c) => ({ id: c as Filter, label: categoryLabels[c] })),
  ];

  const visible =
    filter === "all"
      ? visibleProjects
      : visibleProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Proof of Work"
          title="Selected work"
          blurb="Shipped projects presented as case studies. A project appears here only once it is finished and deployed — new work is added in public as it ships."
        />

        {showFilters && (
          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={filter === f.id ? "btn-primary" : "btn-outline"}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {visible.length === 0 ? (
          <div className="glass rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-bold">Nothing shipped in this category yet</p>
            <p className="mx-auto mt-2 max-w-md text-sm opacity-70">
              This section only lists finished, deployed work. The next project is being built now — it will appear here at launch.
            </p>
          </div>
        ) : (
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className={
              visible.length === 1
                ? "mx-auto max-w-3xl"
                : "grid gap-6 md:grid-cols-2"
            }
          >
            {visible.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08} className="h-full">
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
