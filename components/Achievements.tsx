import { Trophy, BadgeCheck, Users, CalendarDays, MapPin, FileText, ArrowUpRight, Building2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { certifications, type Certification } from "@/data/profile";

function MetaItem({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] uppercase opacity-55">
        <Icon size={13} className="text-gold-deep dark:text-gold-light" /> {label}
      </p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}

function FeaturedCertificate({ cert }: { cert: Certification }) {
  return (
    <article className="glass spotlight relative overflow-hidden rounded-3xl p-6 sm:p-9">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/20 blur-3xl"
      />
      <div className="relative grid gap-8 lg:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-start gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold text-bark shadow-lg shadow-gold/30">
            <Trophy size={30} />
          </span>
          {cert.credentialId && (
            <span className="rounded-md border border-gold/40 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide">
              {cert.credentialId}
            </span>
          )}
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[0.22em] text-gold-deep uppercase dark:text-gold-light">
            {cert.subtitle}
          </p>
          <h3 className="font-display mt-2 text-3xl font-bold tracking-tight">{cert.title}</h3>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed font-medium opacity-90">{cert.highlight}</p>

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4">
            {cert.team && <MetaItem icon={Users} label="Team" value={cert.team} />}
            <MetaItem icon={CalendarDays} label="Date" value={cert.date} />
            {cert.location && <MetaItem icon={MapPin} label="Venue" value={cert.location} />}
            <MetaItem icon={Building2} label="Issued by" value={cert.issuer} />
          </div>

          {cert.certificateUrl && (
            <div className="mt-7">
              <a href={cert.certificateUrl} target="_blank" rel="noreferrer" className="btn-primary">
                <FileText size={16} /> View Certificate <ArrowUpRight size={15} />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Achievements() {
  const featured = certifications.find((c) => c.featured);
  const others = certifications.filter((c) => !c.featured);

  return (
    <section id="achievements" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Credentials"
          title="Certificates & achievements"
          blurb="Verified recognition from hackathons and industry simulations — each one earned, documented, and reproducible."
        />

        <div className="space-y-5">
          {featured && (
            <Reveal>
              <FeaturedCertificate cert={featured} />
            </Reveal>
          )}

          {others.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2">
              {others.map((cert, i) => (
                <Reveal key={cert.id} delay={i * 0.08} className="h-full">
                  <article className="glass spotlight h-full rounded-3xl p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold-deep dark:text-gold-light">
                        <BadgeCheck size={22} />
                      </span>
                      <span className="font-mono text-xs opacity-55">{cert.date}</span>
                    </div>
                    <p className="mt-4 text-[11px] font-bold tracking-[0.2em] text-gold-deep uppercase dark:text-gold-light">
                      {cert.subtitle}
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-bold tracking-tight">{cert.title}</h3>
                    <p className="mt-1 text-sm font-semibold opacity-70">{cert.issuer}</p>
                    <p className="mt-3 text-sm leading-relaxed opacity-80">{cert.highlight}</p>
                    {cert.certificateUrl && (
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep underline-offset-4 hover:underline dark:text-gold-light"
                      >
                        <FileText size={15} /> View certificate <ArrowUpRight size={14} />
                      </a>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
