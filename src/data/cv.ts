import type { Lang } from "@/lib/lang";

// Tout le contenu du CV est ici, en français et en anglais.
// Les positions/tailles sont dans CvView.tsx.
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

export type CvContent = {
  title: string;
  profile: string;
  sections: {
    profile: string;
    contact: string;
    languages: string;
    skills: string;
    education: string;
    experience: string;
  };
  permis: string;
  language: { name: string; level: string };
  skills: string[];
  education: CvEntry[];
  experience: (CvEntry | CvText)[];
};

export const cvCommon = {
  name: "Pierre Peschard",
  photo: "/photo-pierre.png", // à placer dans public/
  phone: "+33 6 65 31 10 62",
  email: "pierre.peschard1@gmail.com",
  linkedin: "https://www.linkedin.com/in/peschardpierre/",
  github: "https://github.com/Pier-12",
  location: "Île-de-France",
};

const fr: CvContent = {
  title: "Stage en développement web",
  profile:
    "Étudiant en 2ème année de Bachelor Web development & innovations, je conçois des sites et applications web. Rigoureux et autonome, j'aime aussi travailler en équipe.",
  sections: {
    profile: "Profil",
    contact: "Contact",
    languages: "Langues",
    skills: "Compétences",
    education: "Formation",
    experience: "Expériences et projets",
  },
  permis: "Permis B : obtenu",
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
  ],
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
  ],
};

const en: CvContent = {
  title: "Web development internship",
  profile:
    "2nd-year Bachelor student in Web development & innovations, I design websites and web applications. Rigorous and independent, I also enjoy working in a team.",
  sections: {
    profile: "Profile",
    contact: "Contact",
    languages: "Languages",
    skills: "Skills",
    education: "Education",
    experience: "Experience and projects",
  },
  permis: "Driving licence (B): obtained",
  language: { name: "English", level: "B2" },
  skills: [
    "Listening and communication",
    "Organisation and rigour",
    "Teamwork",
    "Punctuality and reliability",
    "Autonomy and adaptability",
  ],
  education: [
    {
      title: "Bachelor Web development & innovations, 2nd year",
      meta: "IIM School of Technology, Nanterre · 2025 – present",
      bullets: [
        "Learning front-end and back-end web development: HTML, CSS, JavaScript, Tailwind, Nuxt.js, PHP, Symfony and Twig",
        "Team projects for clients: specifications, benchmark, development and securing of web applications",
      ],
    },
    {
      title:
        "Technological Baccalaureate STI2D, SIN (Information and Digital Systems)",
      meta: "Lycée Louis Bascan, Rambouillet (78) · 2022 – 2025 · With honours (assez bien)",
      gap: 20.7,
      titleLineHeight: 13.5,
      metaGap: 5.8,
    },
  ],
  experience: [
    {
      title: "Internship – SMS Management",
      meta: "Rueil-Malmaison · 2026 · 4 weeks",
      bullets: [
        "Analysed a standalone server technology as a pair, with a demonstration given to the team",
        "Migrated code between 2 programming languages as a pair with the internship tutor, using AI",
        "Personally tested the code, which was then used by the company's teams",
      ],
    },
    {
      text: "I build websites and web applications: page integration with HTML, CSS, Tailwind and JavaScript, interfaces with Nuxt.js, server side with PHP, Symfony and Twig, CMS-based sites, and getting started with Node.js.",
      gap: 16.3,
    },
    {
      title: "BAP – Redesign of the PPE association website",
      meta: "IIM School of Technology · 2026 · client project",
      bullets: [
        "Compared 4 organisations in a benchmark focused on their programmes",
        "Led the specifications as project manager, alongside a second project manager",
      ],
    },
    {
      title: "Event ticketing – Symfony",
      meta: "IIM School of Technology · 2026 · as a pair",
      bullets: [
        "Built a web ticketing application with Symfony 8.1, as a pair",
        "Modelled 4 entities and secured access with 2 roles (administrator, super administrator)",
      ],
      gap: 17.9,
    },
  ],
};

export const cvContent: Record<Lang, CvContent> = { fr, en };
