"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Download, Github, Linkedin } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/profile";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? "glass shadow-lg shadow-black/10" : ""}`}>
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link href="#top" className="font-display text-lg font-bold tracking-tight" onClick={() => setOpen(false)}>
          <span className="gradient-text">SP</span>
          <span className="ml-2 hidden sm:inline">{profile.name}</span>
        </Link>

        <div className="hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="opacity-80 transition hover:text-violet-400 hover:opacity-100">{label}</a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass hidden rounded-full p-2.5 transition hover:scale-105 sm:block"><Github size={17} /></a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass hidden rounded-full p-2.5 transition hover:scale-105 sm:block"><Linkedin size={17} /></a>
          <ThemeToggle />
          <Link href="/resume" className="no-print hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:scale-[1.03] sm:inline-flex">
            <Download size={15} /> Resume
          </Link>
          <button type="button" className="glass rounded-full p-2.5 md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass mx-4 mb-4 rounded-2xl p-4 md:hidden">
          <div className="flex flex-col gap-1 text-[15px] font-medium">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 hover:bg-white/10">{label}</a>
            ))}
            <Link href="/resume" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 font-semibold text-white">
              <Download size={16} /> View Resume
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
