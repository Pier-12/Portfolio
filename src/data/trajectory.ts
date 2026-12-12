import type { L } from "@/lib/lang";

export type TrajectoryKind = "formation" | "experience" | "next";

export type TrajectoryStep = {
  period: L;
  kind: TrajectoryKind;
  title: L;
  place: L;
  details: L<string[]>;
  next?: boolean;
};

export const trajectory: TrajectoryStep[] = [
  {
    period: { fr: "2022 — 2025", en: "2022 — 2025" },
    kind: "formation",
    title: {
      fr: "Bac STI2D, spécialité SIN",
      en: "STI2D Baccalaureate, SIN specialty",
    },
    place: {
      fr: "Lycée Louis Bascan · Rambouillet",
      en: "Lycée Louis Bascan · Rambouillet",
    },
    details: {
      fr: [
        "Spécialité Systèmes d'Information et Numérique",
        "Obtenu avec mention Assez Bien",
      ],
      en: [
        "Information and Digital Systems (SIN) specialty",
        "Passed with honours (mention Assez Bien)",
      ],
    },
  },
  {
    period: { fr: "Depuis 2025", en: "Since 2025" },
    kind: "formation",
    title: {
      fr: "Bachelor Web development & innovations",
      en: "Bachelor in Web Development & Innovations",
    },
    place: {
      fr: "IIM School of Technology · Nanterre",
      en: "IIM School of Technology · Nanterre",
    },
    details: {
      fr: [
        "Développement web front-end et back-end",
        "Projets en équipe : billetterie Symfony, refonte d'un site WordPress",
      ],
      en: [
        "Front-end and back-end web development",
        "Team projects: Symfony ticketing app, redesign of a WordPress site",
      ],
    },
  },
  {
    period: { fr: "2026 · 4 semaines", en: "2026 · 4 weeks" },
    kind: "experience",
    title: { fr: "Stage — SMS Management", en: "Internship — SMS Management" },
    place: { fr: "Rueil-Malmaison", en: "Rueil-Malmaison" },
    details: {
      fr: [
        "Analyse d'une technologie de serveur autonome en binôme, avec une démonstration présentée à l'équipe",
        "Migration d'un code entre deux langages de programmation avec le tuteur de stage, à l'aide de l'IA",
        "Code testé par mes soins puis utilisé par les équipes de l'entreprise",
      ],
      en: [
        "Analysis of a standalone server technology as a pair, with a demonstration given to the team",
        "Migration of code between two programming languages with the internship tutor, using AI",
        "Code tested by me, then used by the company's teams",
      ],
    },
  },
  {
    period: { fr: "Avril 2027", en: "April 2027" },
    kind: "next",
    title: {
      fr: "Stage en développement web",
      en: "Web development internship",
    },
    place: { fr: "Votre entreprise ?", en: "Your company?" },
    details: {
      fr: ["Stage de 2 à 4 mois", "Disponible à partir du 5 avril 2027"],
      en: ["2 to 4 month internship", "Available from 5 April 2027"],
    },
    next: true,
  },
];
