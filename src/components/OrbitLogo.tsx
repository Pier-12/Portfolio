"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export default function OrbitLogo() {
  const reduceMotion = useReducedMotion();

  return (
    <Link
      href="/#accueil"
      aria-label="Pierre Peschard, retour à l'accueil"
      className="relative flex h-14 w-14 items-center justify-center"
    >
      {/* Orbite */}
      <span className="absolute inset-0 rounded-full border border-white/15" />

      {/* Petite planète en orbite */}
      <motion.span
        className="absolute inset-0"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_10px_#facc15]" />
      </motion.span>

      <span className="font-mono text-sm font-bold tracking-tight">PP</span>
    </Link>
  );
}
