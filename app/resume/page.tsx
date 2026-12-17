"use client";

import Link from "next/link";
import { ArrowLeft, Printer, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { resume } from "@/data/resume";
import { profile } from "@/data/profile";

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-6 border-b-2 border-gold pb-1 text-[13px] font-bold tracking-[0.18em] text-gold-deep uppercase">{children}</h2>;
}

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-zinc-200 py-8 dark:bg-zinc-900">
      <div className="no-print mx-auto mb-5 flex max-w-3xl flex-wrap items-center justify-between gap-3 px-5">
        <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-800 shadow transition hover:scale-[1.03] dark:bg-zinc-800 dark:text-zinc-100">
          <ArrowLeft size={16} /> Back to portfolio
        </Link>
        <button type="button" onClick={() => window.print()} className="btn-primary">
          <Printer size={16} /> Download / Print PDF
        </button>
      </div>
      <p className="no-print mx-auto mb-5 max-w-3xl px-5 text-center text-sm text-zinc-500 dark:text-zinc-400">
        Tip: in the print dialog choose “Save as PDF” — this sheet is formatted as a clean one-page A4 resume.
      </p>

      {/* Printable A4 sheet — always light, like a real printed resume */}
      <article className="resume-sheet mx-auto w-[min(820px,94vw)] bg-white p-8 text-zinc-900 shadow-2xl sm:p-11">
        <header className="text-center">
          <h1 className="font-display text-[34px] leading-none font-bold tracking-tight">{resume.name}</h1>
          <p className="mt-2 text-[15px] font-semibold text-gold-deep">{resume.title}</p>
          <p className="mt-1.5 text-[13.5px] font-bold text-zinc-800">{resume.targetRoles}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-zinc-600">
            <span className="inline-flex items-center gap-1"><MapPin size={13} /> {resume.location}</span>
            <span>{resume.availability}</span>
            <a className="inline-flex items-center gap-1 hover:text-gold-deep" href={`mailto:${resume.email}`}><Mail size={13} /> {resume.email}</a>
            <a className="inline-flex items-center gap-1 hover:text-gold-deep" href={resume.github} target="_blank" rel="noreferrer"><Github size={13} /> github.com/{profile.socials.githubUsername}</a>
            <a className="inline-flex items-center gap-1 hover:text-gold-deep" href={resume.linkedin} target="_blank" rel="noreferrer"><Linkedin size={13} /> {resume.linkedin.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
          </div>
        </header>

        <Heading>Professional Summary</Heading>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-zinc-700">{resume.summary}</p>

        <Heading>Education</Heading>
        {resume.education.map((ed) => (
          <div key={ed.school} className="mt-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-[15px] font-bold">{ed.school} <span className="font-semibold text-zinc-600">— {ed.degree}</span></p>
              <p className="text-[13px] font-semibold text-zinc-500">{ed.period} · {ed.location}</p>
            </div>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[14px] text-zinc-700">
              {ed.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
        ))}

        <Heading>Technical Skills</Heading>
        <div className="mt-2.5 space-y-1.5 text-[14px] text-zinc-700">
          {resume.skills.map((s) => (
            <p key={s.label}><span className="font-bold text-zinc-900">{s.label}:</span> {s.items.join(", ")}</p>
          ))}
        </div>

        <Heading>Projects</Heading>
        <div className="mt-2.5 space-y-3.5">
          {resume.projects.map((p) => (
            <div key={p.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[15px] font-bold">{p.title} <span className="text-[12px] font-semibold text-gold-deep">({p.category})</span></p>
              </div>
              <p className="text-[12.5px] font-semibold text-[#8a7a52]">{p.stack}</p>
              {p.link && (
                <p className="font-mono text-[11.5px] text-zinc-500">
                  GitHub: <a href={p.link} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">{p.link.replace("https://", "")}</a>
                </p>
              )}
              <ul className="mt-0.5 list-disc space-y-0.5 pl-5 text-[14px] text-zinc-700">
                {p.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>

        {resume.experience.length > 0 && (
          <>
            <Heading>Experience</Heading>
            {resume.experience.map((x) => (
              <div key={x.title} className="mt-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[15px] font-bold">{x.title} <span className="font-semibold text-zinc-600">— {x.subtitle}</span></p>
                  <p className="text-[13px] font-semibold text-zinc-500">{x.period}</p>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[14px] text-zinc-700">
                  {x.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            ))}
          </>
        )}

        {resume.certifications.length > 0 && (
          <>
            <Heading>Certifications</Heading>
            {resume.certifications.map((c) => (
              <div key={c.title} className="mt-2.5">
                <p className="text-[15px] font-bold">{c.title} <span className="font-semibold text-zinc-600">— {c.issuer}</span></p>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[14px] text-zinc-700">
                  {c.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            ))}
          </>
        )}

        <p className="no-print mt-8 border-t border-zinc-200 pt-3 text-center text-[12px] text-zinc-400">
          Full portfolio with project case studies: {profile.socials.github}
        </p>
      </article>
    </div>
  );
}
