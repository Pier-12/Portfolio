"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

// Amplitude du déplacement, en % de la largeur : plus petit = plus calme
const RANGE = 18;

const INTRO =
  "J'aime comprendre un besoin avant d'écrire la première ligne de code. J'ai travaillé en binôme sur une application Symfony, en groupe de trois sur la refonte d'un site WordPress, et lors de mon stage chez SMS Management, le code que j'ai testé a été utilisé par les équipes de l'entreprise.";

const lineClass =
  "block w-full text-center font-bold leading-[0.9] tracking-tight will-change-transform [font-size:clamp(3rem,13vw,11rem)]";

export default function Manifesto() {
  const reduceMotion = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const range = reduceMotion ? 0 : RANGE;
  const toRight = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-range}%`, `${range}%`],
  );
  const toLeft = useTransform(
    scrollYProgress,
    [0, 1],
    [`${range}%`, `${-range}%`],
  );

  return (
    <section
      id="manifeste"
      className="relative overflow-hidden px-6 py-32 sm:px-12"
    >
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease }}
        className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-white/75 sm:text-xl"
      >
        {INTRO}
      </motion.p>

      <div ref={ref} className="mt-24 space-y-2 sm:mt-32">
        <motion.span style={{ x: toRight }} className={lineClass}>
          Développeur
        </motion.span>

        <span
          className={`${lineClass} text-gradient`}
          style={{
            color: "transparent",
            WebkitTextStroke: "2px var(--color-accent)",
            backgroundImage: "none",
          }}
        >
          Web
        </span>

        <motion.span
          style={{ x: toLeft }}
          className={`${lineClass} text-gradient`}
        >
          Full-Stack
        </motion.span>
      </div>
    </section>
  );
}
