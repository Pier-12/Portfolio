"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

const steps = [
  { id: "accueil", num: "01", label: "Lancement" },
  { id: "competences", num: "02", label: "Constellations" },
  { id: "projets", num: "03", label: "Missions" },
  { id: "parcours", num: "04", label: "Trajectoire" },
  { id: "contact", num: "05", label: "Transmission" },
];

export default function MissionNav() {
  const [active, setActive] = useState("accueil");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Détecte la section au centre de l'écran
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    steps.forEach((step) => {
      const element = document.getElementById(step.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Navigation de la mission">
      {/* Ordinateur : ligne de progression verticale */}
      <div className="fixed right-8 top-1/2 z-50 hidden -translate-y-1/2 lg:block">
        <div className="relative">
          <span className="absolute bottom-2 right-[5px] top-2 w-px bg-white/10" />
          <motion.span
            style={{ scaleY: progress }}
            className="absolute bottom-2 right-[5px] top-2 w-px origin-top bg-accent"
          />

          <ul className="relative flex flex-col gap-8">
            {steps.map((step) => {
              const isActive = active === step.id;
              return (
                <li key={step.id}>
                  <a
                    href={`#${step.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className="group flex items-center justify-end gap-3 font-mono text-xs"
                  >
                    <span
                      className={`transition-opacity duration-300 ${
                        isActive
                          ? "text-white opacity-100"
                          : "text-white/60 opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      {step.num} · {step.label}
                    </span>
                    <span
                      className={`h-[11px] w-[11px] rounded-full border transition-colors duration-300 ${
                        isActive
                          ? "border-accent bg-accent shadow-[0_0_12px_#facc15]"
                          : "border-white/40 bg-night"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Mobile : barre compacte */}
      <div className="fixed inset-x-0 bottom-4 z-50 mx-auto w-fit lg:hidden">
        <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-black/70 p-1.5 backdrop-blur-md">
          {steps.map((step) => {
            const isActive = active === step.id;
            return (
              <li key={step.id}>
                <a
                  href={`#${step.id}`}
                  aria-label={step.label}
                  aria-current={isActive ? "true" : undefined}
                  className={`block rounded-full px-3 py-1.5 font-mono text-xs transition-colors ${
                    isActive ? "bg-accent text-black" : "text-white/70"
                  }`}
                >
                  {step.num}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
