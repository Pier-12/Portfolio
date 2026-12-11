"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

type Star = { label: string; x: number; y: number };

type Constellation = {
  name: string;
  tag: string;
  stars: Star[];
  links: [number, number][];
};

const constellations: Constellation[] = [
  {
    name: "Front-end",
    tag: "// interfaces",
    stars: [
      { label: "HTML", x: 40, y: 150 },
      { label: "CSS", x: 100, y: 70 },
      { label: "JavaScript", x: 175, y: 120 },
      { label: "TypeScript", x: 245, y: 50 },
      { label: "Tailwind", x: 235, y: 185 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
  },
  {
    name: "Frameworks",
    tag: "// architecture",
    stars: [
      { label: "Next.js", x: 45, y: 60 },
      { label: "Nuxt.js", x: 130, y: 150 },
      { label: "Symfony", x: 215, y: 70 },
      { label: "Twig", x: 270, y: 175 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  {
    name: "Back-end & outils",
    tag: "// serveur & données",
    stars: [
      { label: "PHP", x: 45, y: 150 },
      { label: "Node.js", x: 105, y: 55 },
      { label: "MySQL", x: 190, y: 120 },
      { label: "Laragon", x: 265, y: 50 },
      { label: "WordPress", x: 235, y: 190 },
    ],
    links: [
      [0, 1],
      [0, 2],
      [2, 3],
      [2, 4],
    ],
  },
];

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
          {constellations.map((constellation, index) => (
            <ConstellationCard
              key={constellation.name}
              constellation={constellation}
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
  constellation,
  index,
  reduceMotion,
}: {
  constellation: Constellation;
  index: number;
  reduceMotion: boolean;
}) {
  const { name, tag, stars, links } = constellation;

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
            stroke="rgba(191, 219, 254, 0.5)"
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
              fill="#facc15"
              opacity={0.15}
            />
            <circle cx={star.x} cy={star.y} r={3} fill="#ffffff" />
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
