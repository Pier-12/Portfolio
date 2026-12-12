"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { Mission } from "@/data/missions";
import { pick, type L } from "@/lib/lang";
import { useLang, useT } from "@/lib/useLang";
import { resetScroll } from "@/lib/scroll";

const ease = [0.22, 1, 0.36, 1] as const;

type NextMission = { slug: string; number: string; title: L };

function Reveal({
  children,
  className,
  delay = 0,
  reduceMotion,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  reduceMotion: boolean;
}) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        {number}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}

export default function CaseStudy({
  mission,
  next,
}: {
  mission: Mission;
  next: NextMission;
}) {
  const t = useT();
  const lang = useLang();
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Chaque étude de cas commence en haut de page
  useEffect(() => {
    resetScroll();
  }, [mission.slug]);

  const { caseStudy } = mission;
  const isDone = mission.status === "done";

  // Numérotation automatique des sections affichées
  let sectionCount = 0;
  const nextNumber = () => String(++sectionCount).padStart(2, "0");

  return (
    <>
      {/* Barre de progression de lecture */}
      <motion.div
        style={{ scaleX: reduceMotion ? scrollYProgress : progress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
        aria-hidden
      />

      <main className="relative px-6 pb-32 pt-40 sm:px-12">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/#projets"
            className="font-mono text-xs uppercase tracking-wider text-white/50 transition-colors hover:text-accent"
          >
            {t.case.back}
          </Link>

          {/* En-tête */}
          <Reveal reduceMotion={reduceMotion} className="mt-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
              <span className="text-white/50">
                {t.missions.mission} {mission.number} · {t.case.label}
              </span>
              <span
                className={`flex items-center gap-2 rounded-full border px-3 py-1 ${
                  isDone
                    ? "border-green-500/40 text-green-400"
                    : "border-amber-400/40 text-amber-300"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isDone ? "bg-green-400" : "bg-amber-300"
                  }`}
                />
                {t.missions.status[mission.status]}
              </span>
            </div>
            <h1 className="mt-6 text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
              {pick(mission.title, lang)}
            </h1>
            <p className="mt-4 text-lg text-white/60">
              {pick(mission.subtitle, lang)}
            </p>
          </Reveal>

          {/* Fiche technique */}
          <Reveal
            reduceMotion={reduceMotion}
            delay={0.1}
            className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3"
          >
            <div className="bg-night/95 p-5">
              <p className="font-mono text-xs uppercase text-white/40">
                {t.case.crew}
              </p>
              <p className="mt-2 text-white">{pick(mission.team, lang)}</p>
            </div>
            <div className="bg-night/95 p-5">
              <p className="font-mono text-xs uppercase text-white/40">
                {t.case.stack}
              </p>
              <p className="mt-2 text-white">{mission.stack.join(" · ")}</p>
            </div>
            <div className="bg-night/95 p-5">
              <p className="font-mono text-xs uppercase text-white/40">
                {t.case.status}
              </p>
              <p className="mt-2 text-white">
                {t.missions.status[mission.status]}
              </p>
            </div>
          </Reveal>

          {mission.links.length > 0 && (
            <Reveal
              reduceMotion={reduceMotion}
              delay={0.15}
              className="mt-6 flex flex-wrap gap-4"
            >
              {mission.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
                >
                  {pick(link.label, lang)} ↗
                </a>
              ))}
            </Reveal>
          )}

          {/* Contexte */}
          <Reveal reduceMotion={reduceMotion} className="mt-24">
            <SectionTitle number={nextNumber()}>{t.case.context}</SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              {pick(caseStudy.context, lang)}
            </p>
            <div className="mt-8 border-l-2 border-accent pl-5">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                {t.case.objective}
              </p>
              <p className="mt-2 text-white/80">
                {pick(mission.objective, lang)}
              </p>
            </div>
          </Reveal>

          {/* Défis techniques */}
          {caseStudy.challenges.length > 0 ? (
            <div className="mt-24">
              <Reveal reduceMotion={reduceMotion}>
                <SectionTitle number={nextNumber()}>
                  {t.case.challenges}
                </SectionTitle>
              </Reveal>
              <div className="mt-8 space-y-6">
                {caseStudy.challenges.map((challenge, index) => (
                  <Reveal
                    key={challenge.title.fr}
                    reduceMotion={reduceMotion}
                    delay={index * 0.05}
                    className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-sm sm:p-8"
                  >
                    <h3 className="text-xl font-bold sm:text-2xl">
                      {pick(challenge.title, lang)}
                    </h3>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-red-300">
                          {t.case.problem}
                        </p>
                        <p className="mt-2 leading-relaxed text-white/75">
                          {pick(challenge.problem, lang)}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-green-400">
                          {t.case.solution}
                        </p>
                        <p className="mt-2 leading-relaxed text-white/75">
                          {pick(challenge.solution, lang)}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ) : (
            <Reveal
              reduceMotion={reduceMotion}
              className="mt-24 rounded-2xl border border-dashed border-amber-400/30 p-6 font-mono text-sm text-amber-200/80"
            >
              {t.case.ongoing}
            </Reveal>
          )}

          {/* Journal de bord */}
          <div className="mt-24">
            <Reveal reduceMotion={reduceMotion}>
              <SectionTitle number={nextNumber()}>
                {t.case.logbook}
              </SectionTitle>
            </Reveal>
            <Reveal
              reduceMotion={reduceMotion}
              className="mt-8 rounded-2xl border border-white/10 bg-black/50 p-6 font-mono text-[13px]"
            >
              <p className="mb-5 text-white/40">
                <span className="text-accent">$</span> {mission.logTitle}
              </p>
              <ul className="space-y-4">
                {mission.logs.map((log) => (
                  <li key={log.code} className="border-l border-white/10 pl-4">
                    <p className="text-blue-200">{log.code}</p>
                    <p className="mt-1 font-display text-base leading-snug text-white/65">
                      {pick(log.detail, lang)}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Ce que j'en retiens */}
          {pick(caseStudy.learnings, lang).length > 0 && (
            <Reveal reduceMotion={reduceMotion} className="mt-24">
              <SectionTitle number={nextNumber()}>
                {t.case.learnings}
              </SectionTitle>
              <ul className="mt-8 space-y-4">
                {pick(caseStudy.learnings, lang).map((learning) => (
                  <li
                    key={learning}
                    className="flex gap-4 text-lg text-white/80"
                  >
                    <span
                      className="mt-3.5 h-px w-5 shrink-0 bg-accent"
                      aria-hidden
                    />
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {/* Mission suivante */}
          {next.slug !== mission.slug && (
            <Reveal reduceMotion={reduceMotion} className="mt-32">
              <Link
                href={`/projets/${next.slug}`}
                className="group block rounded-3xl border border-white/10 bg-white/3 p-8 transition-colors hover:border-accent/60 sm:p-10"
              >
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
                  {t.case.next}
                </p>
                <p className="mt-4 flex items-center justify-between gap-4 text-3xl font-bold tracking-tight sm:text-5xl">
                  <span>
                    <span className="text-white/30">{next.number} · </span>
                    {pick(next.title, lang)}
                  </span>
                  <span className="text-accent transition-transform group-hover:translate-x-2">
                    →
                  </span>
                </p>
              </Link>
            </Reveal>
          )}
        </div>
      </main>
    </>
  );
}
