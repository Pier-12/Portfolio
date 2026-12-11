export type MissionStatus = "Terminée" | "En cours";

export type MissionLog = {
  code: string;
  detail: string;
};

export type Mission = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  status: MissionStatus;
  team: string;
  objective: string;
  stack: string[];
  logTitle: string;
  logs: MissionLog[];
  links: { label: string; href: string }[];
};

export const missions: Mission[] = [
  {
    slug: "billetterie-symfony",
    number: "01",
    title: "Billetterie Symfony",
    subtitle: "Application de réservation d'événements",
    status: "Terminée",
    team: "En binôme avec Midori Baskara",
    objective:
      "Concevoir de A à Z une application de réservation d'événements, avec une base de données gérée en local, sans aucun service tiers.",
    stack: ["Symfony", "PHP", "Twig", "Doctrine"],
    logTitle: "git branch -a",
    logs: [
      {
        code: "feature/entites",
        detail:
          "Entités Catégorie, Événement, Utilisateur et Réservation, relations, dates automatiques et migrations",
      },
      {
        code: "feature/securite",
        detail:
          "Inscription, connexion, déconnexion, hiérarchie des rôles et access_control",
      },
      {
        code: "feature/admin-categories",
        detail: "CRUD des catégories avec validation et messages flash",
      },
      {
        code: "feature/admin-evenements",
        detail: "CRUD des événements avec validation et messages flash",
      },
      {
        code: "feature/upload-affiche",
        detail:
          "Upload d'affiches avec nom unique, contraintes de poids et de type, suppression via callback Doctrine",
      },
      {
        code: "feature/super-admin",
        detail:
          "Événements complets, réservations par événement, inscrits du jour, requête personnalisée en repository",
      },
      {
        code: "feature/readme",
        detail:
          "Documentation : membres de l'équipe et procédure d'installation",
      },
    ],
    links: [
      {
        label: "Voir sur GitHub",
        href: "https://github.com/Pier-12/symfony_Midori_Pierre",
      },
    ],
  },
  {
    slug: "pas-a-pas-l-enfant",
    number: "02",
    title: "Pas à pas l'enfant",
    subtitle: "Refonte du site d'une association",
    status: "En cours",
    team: "En groupe de trois",
    objective:
      "Refondre le site de l'association sur WordPress en respectant sa charte graphique, avec des espaces adaptés à chaque public : parents, professionnels et décideurs.",
    stack: ["WordPress", "PHP", "CSS"],
    logTitle: "tree site/",
    logs: [
      {
        code: "/accueil",
        detail: "Présentation de l'association, actualités et accès rapides",
      },
      {
        code: "/nos-programmes",
        detail: "Mise en avant des programmes de l'association",
      },
      {
        code: "/espace-parent",
        detail: "Espace dédié aux familles",
      },
      {
        code: "/espace-pro",
        detail: "Téléversement de fichiers et gestion du contenu sans code",
      },
      {
        code: "/decideurs",
        detail: "Page d'atterrissage pour les élus et les décideurs",
      },
    ],
    links: [],
  },
  {
    slug: "mission-control",
    number: "03",
    title: "Mission Control",
    subtitle: "Ce portfolio",
    status: "En cours",
    team: "Projet personnel",
    objective:
      "Concevoir un portfolio original sur le thème d'une mission spatiale, animé au scroll tout en restant confortable et accessible.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Motion"],
    logTitle: "ls src/components",
    logs: [
      {
        code: "Starfield.tsx",
        detail: "Champ d'étoiles en Canvas 2D, 3 couches de parallaxe",
      },
      {
        code: "Skills.tsx",
        detail: "Constellations SVG qui se tracent à l'arrivée à l'écran",
      },
      {
        code: "Missions.tsx",
        detail: "Cartes projet empilées pilotées par le scroll",
      },
      {
        code: "MissionNav.tsx",
        detail: "Navigation de progression avec IntersectionObserver",
      },
      {
        code: "prefers-reduced-motion",
        detail: "Toutes les animations se coupent si l'utilisateur le demande",
      },
    ],
    links: [],
  },
];
