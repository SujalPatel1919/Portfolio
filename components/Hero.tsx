"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, MapPin, BrainCircuit, BarChart3, Layers, Smartphone } from "lucide-react";
import { profile } from "@/data/profile";
import TiltCard from "./TiltCard";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

const pillarIcons = [BrainCircuit, BarChart3, Layers, Smartphone];
const badgePositions = [
  "-left-6 top-8 sm:-left-12",
  "-right-5 top-16 sm:-right-12",
  "-left-4 bottom-20 sm:-left-10",
  "-right-6 bottom-8 sm:-right-10",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const nameRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % profile.roles.length), 2200);
    return () => clearInterval(id);
  }, []);

  // Subtle 3D lean on the big name as the mouse moves over the hero.
  const onHeroMove = (e: React.MouseEvent) => {
    const el = nameRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const px = e.clientX / window.innerWidth - 0.5;
    const py = e.clientY / window.innerHeight - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 14}deg) rotateX(${-py * 10}deg)`;
  };

  return (
    <section id="top" onMouseMove={onHeroMove} className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      {/* gradient atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_20%_10%,rgba(139,92,246,.28),transparent),radial-gradient(50%_40%_at_85%_20%,rgba(34,211,238,.18),transparent),radial-gradient(55%_45%_at_50%_95%,rgba(232,121,249,.14),transparent)]" />
      <Scene3D />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-semibold">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulseDot" />
            {profile.availability}
            <span className="opacity-50">·</span>
            <span className="inline-flex items-center gap-1 opacity-80"><MapPin size={13} /> {profile.location}</span>
          </motion.div>

          <h1 ref={nameRef} className="font-display mt-6 text-[13vw] leading-[0.95] font-bold tracking-tight transition-transform duration-150 ease-out sm:text-7xl lg:text-[86px]" style={{ transformStyle: "preserve-3d" }}>
            <span className="text-3d block">Sujal</span>
            <span className="text-3d block">Patel</span>
          </h1>

          <div className="mt-6 flex h-9 items-center text-2xl font-semibold sm:text-3xl" aria-live="polite">
            <span className="opacity-60 mr-2">I'm a</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 14, rotateX: 60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -14, rotateX: -60 }}
                transition={{ duration: 0.35 }}
                className="gradient-text inline-block origin-bottom"
              >
                {profile.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-4 max-w-xl text-[16px] leading-relaxed opacity-75 sm:text-lg">{profile.headline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-xl shadow-violet-600/25 transition hover:scale-[1.04]">
              View Projects <ArrowDown size={17} />
            </a>
            <Link href="/resume" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:scale-[1.04]">
              <Download size={17} /> Resume
            </Link>
            <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="Sujal Patel on GitHub" className="glass rounded-full p-3 transition hover:scale-110"><Github size={19} /></a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="Sujal Patel on LinkedIn" className="glass rounded-full p-3 transition hover:scale-110"><Linkedin size={19} /></a>
          </div>
        </div>

        {/* Avatar card with orbiting pillar badges */}
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }} className="relative mx-auto w-full max-w-sm">
          <TiltCard max={12} className="glass rounded-[28px] p-4 shadow-2xl shadow-violet-900/30">
            <div className="relative overflow-hidden rounded-[20px]">
              <Image
                src={profile.avatarUrl}
                alt="Sujal Patel — GitHub avatar"
                width={640}
                height={640}
                priority
                className="aspect-square w-full object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                <div>
                  <p className="font-display font-bold leading-tight">{profile.name}</p>
                  <p className="text-xs opacity-80">@{profile.socials.githubUsername}</p>
                </div>
                <span className="glass rounded-full px-2.5 py-1 text-[11px] font-semibold text-white">B.Tech '28</span>
              </div>
            </div>
            <p className="px-2 pt-3 pb-1 text-center text-[13px] italic opacity-70">“{profile.tagline}”</p>
          </TiltCard>

          {profile.pillars.map((pillar, i) => {
            const Icon = pillarIcons[i];
            return (
              <div key={pillar} className={`absolute ${badgePositions[i]} animate-floaty`} style={{ animationDelay: `${i * 0.9}s` }}>
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-lg">
                  <Icon size={14} className="text-violet-400" /> {pillar}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
