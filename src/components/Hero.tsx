"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { RELAUNCH_EVENT } from "@/lib/events";

const telemetry = [
  { label: "Stack", value: "Next.js · Symfony · TS" },
  { label: "Formation", value: "Bachelor IIM · Nanterre" },
  { label: "Disponible", value: "05.04.2027" },
  { label: "Durée", value: "2 à 4 mois" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState(3);
  const [runId, setRunId] = useState(0);
  const launched = count === 0;

  // Commande cachée « launch » : relance le compte à rebours
  useEffect(() => {
    const onRelaunch = () => {
      setCount(3);
      setRunId((id) => id + 1);
    };
    window.addEventListener(RELAUNCH_EVENT, onRelaunch);
    return () => window.removeEventListener(RELAUNCH_EVENT, onRelaunch);
  }, []);

  // Compte à rebours T-3 → décollage
  useEffect(() => {
    if (reduceMotion) {
      const id = setTimeout(() => setCount(0), 0);
      return () => clearTimeout(id);
    }
    const ids = [1, 2, 3].map((step) =>
      setTimeout(() => setCount(3 - step), step * 450),
    );
    return () => ids.forEach(clearTimeout);
  }, [reduceMotion, runId]);

  // L'accueil remonte et s'efface doucement au scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className="relative flex min-h-svh items-center px-6 pb-24 pt-32 sm:px-12"
    >
      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          01 — Lancement
        </p>
        <p
          aria-live="polite"
          className="mt-3 h-5 font-mono text-sm text-white/50"
        >
          {launched
            ? "// séquence terminée : décollage réussi"
            : `// séquence de lancement : T-${count}`}
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          animate={launched ? "show" : "hidden"}
          className="mt-8 grid items-end gap-12 lg:grid-cols-[1fr_320px]"
        >
          <div>
            <motion.p
              variants={item}
              className="font-mono text-sm text-white/70"
            >
              Pierre Peschard · étudiant en Bachelor à l&apos;IIM
            </motion.p>

            <h1 className="mt-4 font-display font-bold leading-[0.95] tracking-tight">
              <motion.span
                variants={item}
                className="block text-5xl sm:text-7xl lg:text-8xl"
              >
                Développeur web
              </motion.span>
              <motion.span
                variants={item}
                className="text-gradient block text-5xl sm:text-7xl lg:text-8xl"
              >
                full-stack<span className="text-accent">.</span>
              </motion.span>
            </h1>

            <motion.p
              variants={item}
              className="mt-8 max-w-xl text-base text-white/75 sm:text-lg"
            >
              Je conçois des sites et applications web rapides, accessibles et
              soignés, du back-end PHP et Symfony aux interfaces Next.js.
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projets"
                className="rounded-full bg-accent px-6 py-3 font-medium text-black transition-transform hover:-translate-y-0.5"
              >
                Voir mes missions
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/20 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
              >
                Me contacter
              </a>
            </motion.div>
          </div>

          <motion.div
            variants={item}
            className="rounded-2xl border border-white/10 bg-black/40 p-6 font-mono text-xs backdrop-blur-md"
          >
            <p className="mb-4 text-white/40">{"// télémétrie"}</p>
            <dl>
              {telemetry.map((entry) => (
                <div
                  key={entry.label}
                  className="flex justify-between gap-4 border-b border-white/5 py-2 last:border-0"
                >
                  <dt className="uppercase text-white/40">{entry.label}</dt>
                  <dd className="text-right text-white">{entry.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </motion.div>
      </motion.div>

      <p className="absolute bottom-8 left-6 hidden font-mono text-xs text-white/40 sm:left-12 lg:block">
        Faire défiler pour suivre la mission ↓
        <span className="ml-4 text-white/25">touche ² : terminal</span>
      </p>
    </section>
  );
}
