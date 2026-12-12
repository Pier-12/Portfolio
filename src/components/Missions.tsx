"use client";

import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { missions, type Mission } from "@/data/missions";
import { pick } from "@/lib/lang";
import { useLang, useT } from "@/lib/useLang";

const ease = [0.22, 1, 0.36, 1] as const;

// Détecte si on est sur un écran large (empilement seulement sur ordinateur)
const desktopQuery = "(min-width: 1024px)";

function subscribeDesktop(callback: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  );
}

export default function Missions() {
  const t = useT();
  const reduceMotion = useReducedMotion() ?? false;
  const isDesktop = useIsDesktop();
  const stackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projets" className="relative px-6 py-32 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            {t.missions.kicker}
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            {t.missions.title}
          </h2>
          <p className="mt-4 max-w-xl text-white/70">{t.missions.lead}</p>
        </motion.div>

        <div ref={stackRef} className="relative mt-16">
          {missions.map((mission, index) => (
            <MissionCard
              key={mission.slug}
              mission={mission}
              index={index}
              total={missions.length}
              progress={scrollYProgress}
              stacked={isDesktop && !reduceMotion}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function MissionCard({
  mission,
  index,
  total,
  progress,
  stacked,
  reduceMotion,
}: {
  mission: Mission;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
  reduceMotion: boolean;
}) {
  // Plus une carte est ancienne, plus elle recule quand les suivantes arrivent
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, stacked ? targetScale : 1],
  );

  const t = useT();
  const lang = useLang();
  const isDone = mission.status === "done";

  return (
    <div
      className="mb-8 lg:sticky lg:top-0 lg:mb-0 lg:flex lg:h-screen lg:items-center lg:pt-[calc(var(--offset)*28px)]"
      style={{ "--offset": index } as React.CSSProperties}
    >
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        initial={reduceMotion ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease }}
        className="grid w-full gap-8 rounded-3xl border border-white/10 bg-[#0a0a14]/95 p-6 shadow-[0_-20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-10 lg:grid-cols-[1.1fr_1fr]"
      >
        {/* Colonne gauche : la mission */}
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
            <span className="text-white/50">
              {t.missions.mission} {mission.number}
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

          <h3 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl">
            {pick(mission.title, lang)}
          </h3>
          <p className="mt-2 text-white/60">{pick(mission.subtitle, lang)}</p>

          <div className="mt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {t.missions.objective}
            </p>
            <p className="mt-2 text-white/80">
              {pick(mission.objective, lang)}
            </p>
          </div>

          <div className="mt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {t.missions.crew}
            </p>
            <p className="mt-2 text-white/80">{pick(mission.team, lang)}</p>
          </div>

          <ul
            className="mt-8 flex flex-wrap gap-2"
            aria-label={t.missions.techAria}
          >
            {mission.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-white/80"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-4 lg:mt-auto lg:pt-8">
            <Link
              href={`/projets/${mission.slug}`}
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
            >
              {t.missions.readCase}
            </Link>
            {mission.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                {pick(link.label, lang)} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Colonne droite : journal de bord */}
        <div className="rounded-2xl border border-white/10 bg-black/50 p-5 font-mono text-xs sm:text-[13px]">
          <p className="mb-4 text-white/40">
            <span className="text-accent">$</span> {mission.logTitle}
          </p>
          <ul className="space-y-3">
            {mission.logs.map((log) => (
              <li key={log.code} className="border-l border-white/10 pl-3">
                <p className="text-blue-200">{log.code}</p>
                <p className="mt-1 font-display text-sm leading-snug text-white/60">
                  {pick(log.detail, lang)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    </div>
  );
}
