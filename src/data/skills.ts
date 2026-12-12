import type { L } from "@/lib/lang";

export type SkillStar = { label: string; x: number; y: number };

export type SkillGroup = {
  name: L;
  tag: L;
  stars: SkillStar[];
  links: [number, number][];
};

export const skillGroups: SkillGroup[] = [
  {
    name: { fr: "Front-end", en: "Front-end" },
    tag: { fr: "// interfaces", en: "// interfaces" },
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
    name: { fr: "Frameworks", en: "Frameworks" },
    tag: { fr: "// architecture", en: "// architecture" },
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
    name: { fr: "Back-end & outils", en: "Back-end & tools" },
    tag: { fr: "// serveur & données", en: "// server & data" },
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
