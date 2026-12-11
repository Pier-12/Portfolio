"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Starfield from "./Starfield";

type HaloColor = "violet" | "blue" | "cyan" | "magenta" | "ember";
type Halo = { x: number; y: number; color: HaloColor };
type Scene = [Halo, Halo, Halo];

// Position (en % de l'écran) et couleur des 3 halos pour chaque section
const SCENES: Record<string, Scene> = {
  accueil: [
    { x: -15, y: 15, color: "violet" },
    { x: 65, y: -25, color: "blue" },
    { x: 30, y: 65, color: "blue" },
  ],
  competences: [
    { x: 60, y: 10, color: "cyan" },
    { x: -10, y: -15, color: "blue" },
    { x: 20, y: 60, color: "violet" },
  ],
  projets: [
    { x: -10, y: 40, color: "magenta" },
    { x: 55, y: -10, color: "violet" },
    { x: 60, y: 60, color: "blue" },
  ],
  parcours: [
    { x: -15, y: -10, color: "blue" },
    { x: 60, y: 30, color: "cyan" },
    { x: 10, y: 65, color: "ember" },
  ],
  contact: [
    { x: 50, y: -20, color: "ember" },
    { x: -15, y: 30, color: "violet" },
    { x: 55, y: 60, color: "magenta" },
  ],
  // Pages sans sections (études de cas, 404)
  page: [
    { x: 55, y: -20, color: "violet" },
    { x: -20, y: 35, color: "blue" },
    { x: 50, y: 65, color: "cyan" },
  ],
};

const HALO_SIZES = [
  "h-[600px] w-[600px] blur-[140px]",
  "h-[700px] w-[700px] blur-[160px]",
  "h-[500px] w-[500px] blur-[140px]",
];

const SECTION_IDS = [
  "accueil",
  "competences",
  "projets",
  "parcours",
  "contact",
];

export default function Background() {
  const pathname = usePathname();
  const [observed, setObserved] = useState({ pathname, section: "accueil" });

  // Détecte la section au centre de l'écran
  useEffect(() => {
    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setObserved({ pathname, section: entry.target.id });
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  const fallback = pathname === "/" ? "accueil" : "page";
  const section = observed.pathname === pathname ? observed.section : fallback;
  const scene = SCENES[section] ?? SCENES.page;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Halos de nébuleuse : glissent et changent de couleur selon la section */}
      {scene.map((halo, index) => (
        <div
          key={index}
          className={`absolute left-0 top-0 rounded-full opacity-45 transition-[transform,background-color] duration-[2500ms] ease-in-out motion-reduce:transition-none ${HALO_SIZES[index]}`}
          style={{
            transform: `translate(${halo.x}vw, ${halo.y}vh)`,
            backgroundColor: `var(--color-nebula-${halo.color})`,
          }}
        />
      ))}

      <Starfield />
    </div>
  );
}
