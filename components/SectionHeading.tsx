import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, blurb }: { eyebrow: string; title: string; blurb?: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="text-[13px] font-bold tracking-[0.22em] text-gold-deep dark:text-gold-light uppercase">{eyebrow}</p>
      <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {blurb && <p className="mt-3 leading-relaxed opacity-70">{blurb}</p>}
    </Reveal>
  );
}
