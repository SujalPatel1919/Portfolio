"use client";

import { useState } from "react";
import { Mail, Linkedin, Send, Eye, Copy, Check, AlertCircle, Loader2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" }); // `website` is a honeypot

  const email = `${profile.emailParts[0]}@${profile.emailParts[1]}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable — reveal still shows the address */ }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please email me directly instead.");
      setStatus("sent");
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please email me directly instead.");
    }
  };

  const inputCls =
    "w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-[15px] placeholder:opacity-45 focus:border-violet-400 focus:outline-none dark:border-white/15 dark:bg-white/5";

  return (
    <section id="contact" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Contact" title="Let's talk internships & projects" blurb="Recruiters, mentors, collaborators — my inbox is open. The form goes straight to my email; no address is plastered in page source for spam bots." />
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <div className="flex h-full flex-col gap-4">
              <div className="glass rounded-3xl p-6">
                <p className="text-xs font-bold tracking-widest uppercase opacity-60">Email me at</p>
                {revealed ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <a href={`mailto:${email}`} className="font-display text-lg font-bold break-all text-violet-500 underline-offset-4 hover:underline dark:text-violet-300">{email}</a>
                    <button type="button" onClick={copyEmail} aria-label="Copy email address" className="glass rounded-full p-2 transition hover:scale-110">
                      {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                    </button>
                    {copied && <span className="text-xs font-semibold text-emerald-500">Copied!</span>}
                  </div>
                ) : (
                  <button type="button" onClick={() => setRevealed(true)} className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 font-semibold text-white transition hover:scale-[1.03]">
                    <Eye size={16} /> Reveal email address
                  </button>
                )}
              </div>

              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="glass group flex items-center justify-between rounded-3xl p-6 transition hover:scale-[1.01]">
                <span>
                  <span className="block text-xs font-bold tracking-widest uppercase opacity-60">LinkedIn</span>
                  <span className="font-display mt-1 block text-lg font-bold">Connect with me</span>
                </span>
                <Linkedin size={26} className="text-sky-500 transition group-hover:scale-110" />
              </a>

              <div className="glass rounded-3xl p-6">
                <p className="flex items-center gap-2 font-semibold"><span className="h-2 w-2 animate-pulseDot rounded-full bg-emerald-400" /> {profile.availability}</p>
                <p className="mt-2 text-sm leading-relaxed opacity-70">
                  Interested in AI/ML, Data Analyst, Full-Stack, and Mobile App internships — and in student collaborations/hackathon teams.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="glass rounded-3xl p-6 sm:p-8" noValidate={false}>
              {/* honeypot: real humans never see/fill this */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Your name</span>
                  <input required minLength={2} maxLength={80} className={inputCls} placeholder="Jane Recruiter" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Your email</span>
                  <input required type="email" maxLength={120} className={inputCls} placeholder="jane@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-sm font-semibold">Message</span>
                <textarea required minLength={10} maxLength={3000} rows={5} className={`${inputCls} resize-none`} placeholder="Hi Sujal, we'd like to talk about an internship…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>

              <button type="submit" disabled={status === "sending"}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:scale-[1.03] disabled:opacity-60">
                {status === "sending" ? <Loader2 size={17} className="animate-spin" /> : <Send size={17} />}
                {status === "sending" ? "Sending…" : "Send message"}
              </button>

              {status === "sent" && (
                <p role="status" className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-600 dark:text-emerald-300">
                  <Check size={17} /> Message sent — thank you! I'll reply soon.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl bg-red-500/15 px-4 py-3 text-sm font-semibold text-red-600 dark:text-red-300">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" /> <span>{errorMsg}</span>
                </p>
              )}
              <p className="mt-3 flex items-center gap-1.5 text-xs opacity-55"><Mail size={13} /> Prefer your own mail app? Reveal the email on the left and write directly.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
