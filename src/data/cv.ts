// Tout le contenu du CV est ici. Les positions/tailles sont dans CvView.tsx.
// Vie privée : /cv est en noindex, mais accessible à qui a le lien.
// Pour cacher ton numéro : phone: "" (la ligne disparaît, l'espace reste).

export type CvEntry = {
  title: string;
  meta: string; // lieu · période
  bullets?: string[];
  gap?: number; // espace au-dessus (pt), 18.5 par défaut
  titleLineHeight?: number; // pt
  metaGap?: number; // espace entre le titre et la ligne lieu (pt)
};
export type CvText = { text: string; gap?: number };

export const cv = {
  name: "Pierre Peschard",
  title: "Stage en développement web",
  photo: "/photo-pierre.png", // à placer dans public/
  profile:
    "Étudiant en 2ème année de Bachelor Web development & innovations, je conçois des sites et applications web. Rigoureux et autonome, j'aime aussi travailler en équipe.",
  contact: {
    phone: "+33 6 65 31 10 62",
    email: "pierre.peschard1@gmail.com",
    linkedin: "https://www.linkedin.com/in/peschardpierre/",
    github: "https://github.com/Pier-12",
    permis: "Permis B : obtenu",
    location: "Île-de-France",
  },
  language: { name: "Anglais", level: "B2" },
  skills: [
    "Écoute et communication",
    "Organisation et rigueur",
    "Travail en équipe",
    "Ponctualité et sérieux",
    "Autonomie et adaptabilité",
  ],
  education: [
    {
      title: "Bachelor Web development & innovations, 2e année",
      meta: "IIM School of Technology, Nanterre · 2025 – en cours",
      bullets: [
        "Apprentissage du développement web front-end et back-end : HTML, CSS, JavaScript, Tailwind, Nuxt.js, PHP, Symfony et Twig",
        "Réalisation de projets en équipe, pour des clients : cahier des charges, benchmark, développement et sécurisation d'applications web",
      ],
    },
    {
      title:
        "Baccalauréat technologique STI2D, SIN (Systèmes d’Information et Numérique)",
      meta: "Lycée Louis Bascan, Rambouillet (78) · 2022 – 2025 · Mention assez Bien",
      gap: 20.7,
      titleLineHeight: 13.5,
      metaGap: 5.8,
    },
  ] as CvEntry[],
  experience: [
    {
      title: "Stage – SMS Management",
      meta: "Rueil-Malmaison · 2026 · 4 semaines",
      bullets: [
        "Analyse d’une technologie de serveur autonome en binôme, avec une démonstration présentée à l’équipe",
        "Migration d’un code entre 2 langages de programmation en binôme avec le tuteur de stage, à l’aide de l’IA",
        "Code testé personnellement puis utilisé par les équipes de l’entreprise",
      ],
    },
    {
      text: "Je développe des sites et applications web : intégration de pages avec HTML, CSS, Tailwind et JavaScript, interfaces avec Nuxt.js, partie serveur avec PHP, Symfony et Twig, création de sites avec un CMS, et prise en main de Node.js.",
      gap: 16.3,
    },
    {
      title: "BAP – Refonte du site de l’association PPE",
      meta: "IIM School of Technology · 2026 · projet client",
      bullets: [
        "Comparé 4 structures dans un benchmark axé sur leurs programmes",
        "Piloté le cahier des charges en tant que chef de projet, avec un second chef de projet",
      ],
    },
    {
      title: "Billetterie d’événements – Symfony",
      meta: "IIM School of Technology · 2026 · en binôme",
      bullets: [
        "Développé une billetterie web avec Symfony 8.1, en binôme",
        "Modélisé 4 entités et sécurisé l’accès avec 2 rôles (administrateur, super administrateur)",
      ],
      gap: 17.9,
    },
  ] as (CvEntry | CvText)[],
};
