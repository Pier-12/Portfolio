export type TrajectoryKind = "Formation" | "Expérience" | "Prochaine mission";

export type TrajectoryStep = {
  period: string;
  kind: TrajectoryKind;
  title: string;
  place: string;
  details: string[];
  next?: boolean;
};

export const trajectory: TrajectoryStep[] = [
  {
    period: "2022 — 2025",
    kind: "Formation",
    title: "Bac STI2D, spécialité SIN",
    place: "Lycée Louis Bascan · Rambouillet",
    details: [
      "Spécialité Systèmes d'Information et Numérique",
      "Obtenu avec mention Assez Bien",
    ],
  },
  {
    period: "Depuis 2025",
    kind: "Formation",
    title: "Bachelor Web development & innovations",
    place: "IIM School of Technology · Nanterre",
    details: [
      "Développement web front-end et back-end",
      "Projets en équipe : billetterie Symfony, refonte d'un site WordPress",
    ],
  },
  {
    period: "2026 · 4 semaines",
    kind: "Expérience",
    title: "Stage — SMS Management",
    place: "Rueil-Malmaison",
    details: [
      "Analyse d'une technologie de serveur autonome en binôme, avec une démonstration présentée à l'équipe",
      "Migration d'un code entre deux langages de programmation avec le tuteur de stage, à l'aide de l'IA",
      "Code testé par mes soins puis utilisé par les équipes de l'entreprise",
    ],
  },
  {
    period: "Avril 2027",
    kind: "Prochaine mission",
    title: "Stage en développement web",
    place: "Votre entreprise ?",
    details: ["Stage de 2 à 4 mois", "Disponible à partir du 5 avril 2027"],
    next: true,
  },
];
