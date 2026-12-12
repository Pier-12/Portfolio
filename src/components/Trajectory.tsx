"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { trajectory, type TrajectoryStep } from "@/data/trajectory";
import { pick } from "@/lib/lang";
import { useLang, useT } from "@/lib/useLang";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Trajectory() {
  const t = useT();
  const reduceMotion = useReducedMotion() ?? false;
  const lineRef = useRef<HTMLDivElement>(null);

  // La ligne se remplit pendant qu'on traverse la section
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 75%", "end 60%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });
  const fill = reduceMotion ? 1 : smoothProgress;
  const cometTop = useTransform(smoothProgress, (value) => `${value * 100}%`);

  return (
    <section id="parcours" className="relative px-6 py-32 sm:px-12">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            {t.trajectory.kicker}
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            {t.trajectory.title}
          </h2>
          <p className="mt-4 max-w-xl text-white/70">{t.trajectory.lead}</p>
        </motion.div>

        <div ref={lineRef} className="relative mt-20">
          {/* Ligne de fond */}
          <div className="absolute bottom-0 left-2.75 top-0 w-px bg-white/10" />

          {/* Ligne remplie au scroll */}
          <motion.div
            style={{ scaleY: fill }}
            className="absolute bottom-0 left-2.75 top-0 w-px origin-top bg-linear-to-b from-accent via-blue-300 to-cyan-400"
          />

          {/* Comète en tête de ligne */}
          {!reduceMotion && (
            <motion.div
              style={{ top: cometTop }}
              className="absolute left-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_4px_rgba(250,204,21,0.6)]"
              aria-hidden
            />
          )}

          <ol className="space-y-16">
            {trajectory.map((step) => (
              <TrajectoryItem
                key={step.title.fr}
                step={step}
                reduceMotion={reduceMotion}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function TrajectoryItem({
  step,
  reduceMotion,
}: {
  step: TrajectoryStep;
  reduceMotion: boolean;
}) {
  const t = useT();
  const lang = useLang();
  const itemRef = useRef<HTMLLIElement>(null);

  // L'étape s'allume quand elle atteint le milieu de l'écran
  const reached = useInView(itemRef, {
    once: true,
    margin: "0px 0px -40% 0px",
  });
  const active = reached || reduceMotion;

  return (
    <li ref={itemRef} className="relative pl-12 sm:pl-16">
      {/* Point de l'étape */}
      <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center">
        {step.next && active && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/40 motion-reduce:hidden" />
        )}
        <span
          className={`relative h-6 w-6 rounded-full border-2 transition-all duration-500 ${
            active
              ? "border-accent bg-night shadow-[0_0_14px_rgba(250,204,21,0.5)]"
              : "border-white/20 bg-night"
          }`}
        >
          <span
            className={`absolute inset-1.5 rounded-full transition-colors duration-500 ${
              active ? "bg-accent" : "bg-transparent"
            }`}
          />
        </span>
      </span>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={active ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease }}
        className={`rounded-2xl border p-6 backdrop-blur-sm sm:p-8 ${
          step.next
            ? "border-accent/40 bg-accent/6"
            : "border-white/10 bg-white/3"
        }`}
      >
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
          <span className="text-accent">{pick(step.period, lang)}</span>
          <span className="text-white/30">·</span>
          <span className="text-white/50">{t.trajectory.kinds[step.kind]}</span>
        </div>

        <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
          {pick(step.title, lang)}
        </h3>
        <p className="mt-1 text-white/60">{pick(step.place, lang)}</p>

        <ul className="mt-5 space-y-2">
          {pick(step.details, lang).map((detail) => (
            <li key={detail} className="flex gap-3 text-white/80">
              <span
                className="mt-2.5 h-px w-3 shrink-0 bg-accent"
                aria-hidden
              />
              <span>{detail}</span>
            </li>
          ))}
        </ul>

        {step.next && (
          <a
            href="#contact"
            className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
          >
            {t.trajectory.cta}
          </a>
        )}
      </motion.div>
    </li>
  );
}
