"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PhotoFrame from "./PhotoFrame";
import type {
  CaseStudyFigure,
  CaseStudyMedia,
  CaseStudySection,
  gantryCaseStudy,
} from "@/lib/content";

type Props = {
  study: typeof gantryCaseStudy;
  /** Real hardware hero photo, or null to fall back to the software screenshot */
  hero: CaseStudyMedia | null;
  /** Only the hardware photo/video slots whose files exist */
  hardware: CaseStudyMedia[];
};

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

function Figure({ figure, dark = false }: { figure: CaseStudyFigure; dark?: boolean }) {
  return (
    <figure className="mt-8">
      <PhotoFrame
        label={figure.alt}
        src={figure.src}
        aspectRatio={figure.aspectRatio}
        dark={dark}
        sizes="(min-width: 1180px) 820px, 100vw"
      />
      <figcaption className="mt-2.5">
        <span className={`block font-mono text-[11px] tracking-wide ${dark ? "text-hazard" : "text-steel"}`}>
          {figure.figTag}
        </span>
        <span className={`mt-1 block text-sm ${dark ? "text-[#A8ACB5]" : "text-steel"}`}>
          {figure.caption}
        </span>
      </figcaption>
    </figure>
  );
}

function Groups({ groups, dark = false }: { groups: NonNullable<CaseStudySection["groups"]>; dark?: boolean }) {
  return (
    <div
      className={`mt-7 grid grid-cols-1 gap-7 ${groups.length > 2 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}
    >
      {groups.map((g) => (
        <div key={g.label}>
          <p
            className={`mb-2.5 font-mono text-[11px] tracking-wide ${dark ? "text-hazard" : "text-blueprint"}`}
          >
            {g.label}
          </p>
          <ul className="flex flex-col gap-2">
            {g.items.map((item) => (
              <li
                key={item}
                className={`relative pl-4.5 text-sm before:absolute before:left-0 before:content-['—'] ${
                  dark ? "text-[#C4C7CE] before:text-hazard" : "text-[#3A3D44] before:text-blueprint"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Section({ section, dark = false }: { section: CaseStudySection; dark?: boolean }) {
  return (
    <motion.section
      {...reveal}
      id={section.id}
      className={`grid grid-cols-1 gap-6 py-12 md:grid-cols-[220px_1fr] md:gap-10 ${
        dark ? "" : "border-t border-steel-line"
      }`}
    >
      <div>
        <span
          className={`mb-2 block font-mono text-sm tracking-wide ${dark ? "text-hazard" : "text-blueprint"}`}
        >
          {section.num}
        </span>
        <h2 className="font-display text-[clamp(24px,2.6vw,32px)] font-bold tracking-tight">
          {section.title}
        </h2>
      </div>
      <div className="min-w-0">
        {section.body.map((p, i) => (
          <p
            key={i}
            className={`mb-4 max-w-[68ch] text-base last:mb-0 ${dark ? "text-[#C4C7CE]" : "text-[#3A3D44]"}`}
          >
            {p}
          </p>
        ))}
        {section.groups && <Groups groups={section.groups} dark={dark} />}
        {section.figure && <Figure figure={section.figure} dark={dark} />}
      </div>
    </motion.section>
  );
}

export default function CaseStudy({ study, hero, hardware }: Props) {
  const darkIds = new Set(["safety"]);

  // Split the sections so the safety section can sit on the dark band, like the build log
  const blocks: { dark: boolean; sections: CaseStudySection[] }[] = [];
  for (const s of study.sections) {
    const dark = darkIds.has(s.id);
    const last = blocks[blocks.length - 1];
    if (last && last.dark === dark) last.sections.push(s);
    else blocks.push({ dark, sections: [s] });
  }

  return (
    <>
      <header className="mx-auto max-w-[1180px] px-6 pt-32 pb-6 md:px-18">
        <Link
          href="/#projects"
          className="mb-10 inline-block border-b-[1.5px] border-ink pb-0.5 font-mono text-sm text-ink transition-colors hover:border-blueprint hover:text-blueprint"
        >
          ← All projects
        </Link>

        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-3 font-mono text-xs tracking-[0.08em] text-blueprint">{study.kicker}</p>
            <h1 className="mb-3 font-display text-[clamp(38px,5vw,60px)] leading-[1.05] font-bold tracking-tight">
              {study.title}
            </h1>
            <p className="mb-6 font-display text-xl font-medium text-ink">{study.subtitle}</p>
            <p className="mb-7 max-w-[54ch] text-base text-[#3A3D44]">{study.lede}</p>
            <ul className="flex flex-col gap-2">
              {study.facts.map((fact) => (
                <li
                  key={fact.label}
                  className="flex gap-2.5 border-b border-dotted border-steel-line pb-2 text-sm"
                >
                  <span className="min-w-[110px] shrink-0 font-mono text-[11px] tracking-wide text-steel uppercase md:min-w-[130px]">
                    {fact.label}
                  </span>
                  {fact.value}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {hero ? (
              <>
                <PhotoFrame
                  label={hero.alt}
                  src={hero.src}
                  aspect="square"
                  sizes="(min-width: 768px) 520px, 100vw"
                />
                <span className="mt-2.5 block font-mono text-[11px] tracking-wide text-steel">
                  {hero.figTag}
                </span>
              </>
            ) : (
              <>
                <PhotoFrame
                  label={study.heroFallback.alt}
                  src={study.heroFallback.src}
                  aspectRatio={study.heroFallback.aspectRatio}
                  sizes="(min-width: 768px) 520px, 100vw"
                />
                <span className="mt-2.5 block font-mono text-[11px] tracking-wide text-steel">
                  {study.heroFallback.figTag}
                </span>
                <span className="mt-1 block text-sm text-steel">{study.heroFallback.caption}</span>
              </>
            )}
          </motion.div>
        </div>
      </header>

      {hardware.length > 0 && (
        <section aria-label="Hardware photos" className="mx-auto max-w-[1180px] px-6 py-10 md:px-18">
          <p className="mb-5 font-mono text-xs tracking-[0.08em] text-steel">FROM THE BENCH</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {hardware.map((m) => (
              <motion.figure key={m.videoSrc ?? m.src} {...reveal}>
                <PhotoFrame
                  label={m.alt}
                  src={m.src || undefined}
                  videoSrc={m.videoSrc}
                  aspect="square"
                  sizes="(min-width: 768px) 520px, 100vw"
                />
                <figcaption className="mt-2.5 font-mono text-[11px] tracking-wide text-steel">
                  {m.figTag}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </section>
      )}

      {blocks.map((block, i) =>
        block.dark ? (
          <div key={i} className="mt-6 bg-ink text-paper">
            <div className="mx-auto max-w-[1180px] px-6 py-6 md:px-18">
              {block.sections.map((s) => (
                <Section key={s.id} section={s} dark />
              ))}
            </div>
          </div>
        ) : (
          <div key={i} className="mx-auto max-w-[1180px] px-6 md:px-18">
            {block.sections.map((s, j) => (
              <div key={s.id} className={i > 0 && j === 0 ? "[&>section]:border-t-0" : undefined}>
                <Section section={s} />
              </div>
            ))}
          </div>
        ),
      )}

      <div className="mx-auto max-w-[1180px] px-6 pt-4 pb-20 md:px-18">
        <Link
          href="/#projects"
          className="border-b-[1.5px] border-ink pb-0.5 font-mono text-sm text-ink transition-colors hover:border-blueprint hover:text-blueprint"
        >
          ← Back to all projects
        </Link>
      </div>
    </>
  );
}
