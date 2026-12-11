"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { skillGroups, type SkillGroup } from "@/data/skills";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Skills() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section id="competences" className="relative px-6 py-32 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            02 — Constellations
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            Mes compétences
          </h2>
          <p className="mt-4 max-w-xl text-white/70">
            Chaque constellation regroupe des technologies que j&apos;utilise
            ensemble, de l&apos;interface jusqu&apos;au serveur.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <ConstellationCard
              key={group.name}
              group={group}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ConstellationCard({
  group,
  index,
  reduceMotion,
}: {
  group: SkillGroup;
  index: number;
  reduceMotion: boolean;
}) {
  const { name, tag, stars, links } = group;

  // Les étoiles apparaissent une par une
  const starVariants: Variants = {
    hidden: { opacity: 0 },
    show: (i: number) => ({
      opacity: 1,
      transition: { delay: i * 0.12, duration: 0.4 },
    }),
  };

  // Puis les lignes se tracent
  const lineVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        delay: stars.length * 0.12 + i * 0.25,
        duration: 0.7,
        ease: "easeInOut",
      },
    }),
  };

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease }}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
    >
      <p className="font-mono text-xs text-white/40">{tag}</p>
      <h3 className="mt-2 text-2xl font-bold">{name}</h3>

      <motion.svg
        viewBox="0 0 340 230"
        className="mt-6 w-full"
        role="img"
        aria-label={`${name} : ${stars.map((star) => star.label).join(", ")}`}
        initial={reduceMotion ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        {links.map(([from, to], i) => (
          <motion.line
            key={`${from}-${to}`}
            x1={stars[from].x}
            y1={stars[from].y}
            x2={stars[to].x}
            y2={stars[to].y}
            className="stroke-blue-200/50"
            strokeWidth={1}
            variants={lineVariants}
            custom={i}
          />
        ))}

        {stars.map((star, i) => (
          <motion.g key={star.label} variants={starVariants} custom={i}>
            <circle
              cx={star.x}
              cy={star.y}
              r={9}
              className="fill-accent"
              opacity={0.15}
            />
            <circle cx={star.x} cy={star.y} r={3} className="fill-white" />
            <text
              x={star.x + 10}
              y={star.y - 9}
              className="fill-white font-mono"
              fontSize={12}
            >
              {star.label}
            </text>
          </motion.g>
        ))}
      </motion.svg>
    </motion.article>
  );
}
