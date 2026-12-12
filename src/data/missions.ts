import type { L } from "@/lib/lang";

export type MissionStatus = "done" | "ongoing";

export type MissionLog = {
  code: string;
  detail: L;
};

export type MissionChallenge = {
  title: L;
  problem: L;
  solution: L;
};

export type Mission = {
  slug: string;
  number: string;
  title: L;
  subtitle: L;
  status: MissionStatus;
  team: L;
  objective: L;
  stack: string[];
  logTitle: string;
  logs: MissionLog[];
  links: { label: L; href: string }[];
  caseStudy: {
    context: L;
    challenges: MissionChallenge[];
    learnings: L<string[]>;
  };
};

export const missions: Mission[] = [
  {
    slug: "billetterie-symfony",
    number: "01",
    title: { fr: "Billetterie Symfony", en: "Symfony Ticketing" },
    subtitle: {
      fr: "Application de réservation d'événements",
      en: "Event booking application",
    },
    status: "done",
    team: {
      fr: "En binôme avec Midori Baskara",
      en: "As a pair with Midori Baskara",
    },
    objective: {
      fr: "Concevoir de A à Z une application de réservation d'événements, avec une base de données gérée en local, sans aucun service tiers.",
      en: "Design an event booking application from A to Z, with a locally managed database and no third-party service.",
    },
    stack: ["Symfony 8.1", "PHP", "Twig", "Doctrine"],
    logTitle: "git branch -a",
    logs: [
      {
        code: "feature/entites",
        detail: {
          fr: "Entités Catégorie, Événement, Utilisateur et Réservation, relations, dates automatiques et migrations",
          en: "Category, Event, User and Reservation entities, relations, automatic dates and migrations",
        },
      },
      {
        code: "feature/securite",
        detail: {
          fr: "Inscription, connexion, déconnexion, hiérarchie des rôles et access_control",
          en: "Sign-up, login, logout, role hierarchy and access_control",
        },
      },
      {
        code: "feature/admin-categories",
        detail: {
          fr: "CRUD des catégories avec validation et messages flash",
          en: "Category CRUD with validation and flash messages",
        },
      },
      {
        code: "feature/admin-evenements",
        detail: {
          fr: "CRUD des événements avec validation et messages flash",
          en: "Event CRUD with validation and flash messages",
        },
      },
      {
        code: "feature/upload-affiche",
        detail: {
          fr: "Upload d'affiches avec nom unique, contraintes de poids et de type, suppression via callback Doctrine",
          en: "Poster upload with a unique file name, size and type constraints, deletion through a Doctrine callback",
        },
      },
      {
        code: "feature/super-admin",
        detail: {
          fr: "Événements complets, réservations par événement, inscrits du jour, requête personnalisée en repository",
          en: "Full events, bookings per event, today's registrants, custom repository query",
        },
      },
      {
        code: "feature/readme",
        detail: {
          fr: "Documentation : membres de l'équipe et procédure d'installation",
          en: "Documentation: team members and installation procedure",
        },
      },
    ],
    links: [
      {
        label: { fr: "Voir sur GitHub", en: "View on GitHub" },
        href: "https://github.com/Pier-12/symfony_Midori_Pierre",
      },
    ],
    caseStudy: {
      context: {
        fr: "Projet de formation : développer en binôme une application complète de réservation d'événements avec Symfony 8.1, de la modélisation de la base de données (4 entités) jusqu'aux espaces d'administration. Toute la gestion des données devait se faire en local, sans service externe.",
        en: "School project: build, as a pair, a complete event booking application with Symfony 8.1, from the database modelling (4 entities) to the administration areas. All data management had to be done locally, with no external service.",
      },
      challenges: [
        {
          title: {
            fr: "Contrôler qui a accès à quoi",
            en: "Controlling who can access what",
          },
          problem: {
            fr: "Deux rôles, administrateur et super-administrateur, n'ont pas les mêmes droits. Il fallait empêcher l'accès aux pages d'administration sans multiplier les vérifications dans chaque contrôleur.",
            en: "Two roles, administrator and super administrator, do not have the same rights. Access to the administration pages had to be blocked without repeating checks in every controller.",
          },
          solution: {
            fr: "Mise en place d'une hiérarchie des rôles et de règles access_control dans la configuration de sécurité de Symfony : les droits sont centralisés à un seul endroit.",
            en: "A role hierarchy and access_control rules in Symfony's security configuration: the permissions are centralised in a single place.",
          },
        },
        {
          title: {
            fr: "Gérer les affiches sans fichiers orphelins",
            en: "Handling posters without orphan files",
          },
          problem: {
            fr: "Les affiches envoyées par les administrateurs pouvaient avoir des noms en double, être trop lourdes ou dans un mauvais format, et restaient sur le serveur après la suppression d'un événement.",
            en: "Posters uploaded by administrators could have duplicate names, be too heavy or in the wrong format, and stayed on the server after an event was deleted.",
          },
          solution: {
            fr: "Nom de fichier unique, dossier d'upload défini dans services.yaml, contraintes de poids et de type, et suppression automatique du fichier grâce à un callback Doctrine lors de la suppression de l'événement.",
            en: "A unique file name, an upload folder defined in services.yaml, size and type constraints, and automatic file deletion through a Doctrine callback when the event is deleted.",
          },
        },
        {
          title: {
            fr: "Donner une vue d'ensemble au super-admin",
            en: "Giving the super admin an overview",
          },
          problem: {
            fr: "Le super-administrateur devait voir rapidement les événements complets, les réservations de chaque événement et les inscrits du jour.",
            en: "The super administrator needed to quickly see full events, the bookings of each event and today's registrants.",
          },
          solution: {
            fr: "Écriture d'une requête personnalisée dans un repository Doctrine pour récupérer ces données directement depuis la base, plutôt que de les filtrer après coup.",
            en: "A custom query in a Doctrine repository to fetch this data straight from the database, rather than filtering it afterwards.",
          },
        },
      ],
      learnings: {
        fr: [
          "Structurer une application Symfony de bout en bout, des entités à l'administration",
          "Travailler à deux avec un workflow Git organisé en branches par fonctionnalité",
          "Sécuriser une application selon les rôles des utilisateurs",
        ],
        en: [
          "Structuring a Symfony application end to end, from entities to administration",
          "Working as a pair with a Git workflow organised in feature branches",
          "Securing an application according to user roles",
        ],
      },
    },
  },
  {
    slug: "pas-a-pas-l-enfant",
    number: "02",
    title: { fr: "Pas à pas l'enfant", en: "Pas à pas l'enfant" },
    subtitle: {
      fr: "Refonte du site d'une association",
      en: "Redesign of an association's website",
    },
    status: "ongoing",
    team: {
      fr: "En groupe de trois · chef de projet avec un second chef de projet",
      en: "In a group of three · project manager, alongside a second project manager",
    },
    objective: {
      fr: "Refondre le site de l'association sur WordPress en respectant sa charte graphique, avec des espaces adaptés à chaque public : parents, professionnels et décideurs.",
      en: "Redesign the association's website on WordPress, following its graphic charter, with areas suited to each audience: parents, professionals and decision-makers.",
    },
    stack: ["WordPress", "PHP", "CSS"],
    logTitle: "tree site/",
    logs: [
      {
        code: "benchmark",
        detail: {
          fr: "Comparaison de 4 structures, axée sur leurs programmes",
          en: "Comparison of 4 organisations, focused on their programmes",
        },
      },
      {
        code: "cahier-des-charges",
        detail: {
          fr: "Cahier des charges piloté en tant que chef de projet, avec un second chef de projet",
          en: "Specifications led as project manager, alongside a second project manager",
        },
      },
      {
        code: "/accueil",
        detail: {
          fr: "Présentation de l'association, actualités et accès rapides",
          en: "Presentation of the association, news and quick access",
        },
      },
      {
        code: "/nos-programmes",
        detail: {
          fr: "Mise en avant des programmes de l'association",
          en: "Highlighting the association's programmes",
        },
      },
      {
        code: "/espace-parent",
        detail: {
          fr: "Espace dédié aux familles",
          en: "Area dedicated to families",
        },
      },
      {
        code: "/espace-pro",
        detail: {
          fr: "Téléversement de fichiers et gestion du contenu sans code",
          en: "File upload and no-code content management",
        },
      },
      {
        code: "/decideurs",
        detail: {
          fr: "Page d'atterrissage pour les élus et les décideurs",
          en: "Landing page for elected officials and decision-makers",
        },
      },
    ],
    links: [],
    caseStudy: {
      context: {
        fr: "Projet client réalisé à l'IIM, en groupe de trois, pour une association : comparer plusieurs structures dans un benchmark, rédiger le cahier des charges, puis refondre son site WordPress en s'adressant à plusieurs publics très différents.",
        en: "Client project carried out at IIM, in a group of three, for an association: compare several organisations in a benchmark, write the specifications, then redesign its WordPress site for several very different audiences.",
      },
      challenges: [],
      learnings: {
        fr: [
          "Piloter un cahier des charges en tant que chef de projet, avec un second chef de projet",
          "Comparer des structures avec un benchmark pour orienter un projet",
          "Travailler pour un vrai client, en groupe de trois",
        ],
        en: [
          "Leading specifications as a project manager, alongside a second project manager",
          "Comparing organisations with a benchmark to steer a project",
          "Working for a real client, in a group of three",
        ],
      },
    },
  },
  {
    slug: "mission-control",
    number: "03",
    title: { fr: "Mission Control", en: "Mission Control" },
    subtitle: { fr: "Ce portfolio", en: "This portfolio" },
    status: "ongoing",
    team: { fr: "Projet personnel", en: "Personal project" },
    objective: {
      fr: "Concevoir un portfolio original sur le thème d'une mission spatiale, animé au scroll tout en restant confortable et accessible.",
      en: "Design an original portfolio themed as a space mission, animated on scroll while staying comfortable and accessible.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind", "Motion"],
    logTitle: "ls src/components",
    logs: [
      {
        code: "Starfield.tsx",
        detail: {
          fr: "Champ d'étoiles en Canvas 2D, 3 couches de parallaxe",
          en: "Starfield in Canvas 2D, 3 parallax layers",
        },
      },
      {
        code: "Skills.tsx",
        detail: {
          fr: "Constellations SVG qui se tracent à l'arrivée à l'écran",
          en: "SVG constellations that draw themselves as they enter the screen",
        },
      },
      {
        code: "Missions.tsx",
        detail: {
          fr: "Cartes projet empilées pilotées par le scroll",
          en: "Stacked project cards driven by scroll",
        },
      },
      {
        code: "CommandPalette.tsx",
        detail: {
          fr: "Palette de commandes Ctrl+K avec recherche et navigation clavier",
          en: "Ctrl+K command palette with search and keyboard navigation",
        },
      },
      {
        code: "Terminal.tsx",
        detail: {
          fr: "Terminal caché avec historique, autocomplétion et commandes secrètes",
          en: "Hidden terminal with history, autocomplete and secret commands",
        },
      },
      {
        code: "i18n",
        detail: {
          fr: "Site bilingue FR / EN, langue mémorisée dans le navigateur",
          en: "Bilingual FR / EN site, language remembered in the browser",
        },
      },
      {
        code: "api/contact",
        detail: {
          fr: "Route API qui valide le formulaire et envoie l'email via Resend",
          en: "API route that validates the form and sends the email through Resend",
        },
      },
    ],
    links: [],
    caseStudy: {
      context: {
        fr: "Projet personnel pour ma recherche de stage : créer un portfolio qui montre mes compétences par sa conception même, plutôt qu'une simple liste de projets.",
        en: "Personal project for my internship search: build a portfolio that shows my skills through its design itself, rather than a simple list of projects.",
      },
      challenges: [
        {
          title: {
            fr: "Animer sans donner mal à la tête",
            en: "Animating without causing headaches",
          },
          problem: {
            fr: "Les animations au scroll rendent un site vivant, mais trop de mouvement fatigue et peut gêner certaines personnes.",
            en: "Scroll animations make a site feel alive, but too much motion is tiring and can bother some people.",
          },
          solution: {
            fr: "Uniquement des déplacements courts, des fondus et des tracés de lignes, sans rotation ni zoom. Toutes les animations se coupent quand le réglage système « réduire les animations » est activé.",
            en: "Only short movements, fades and line drawings, with no rotation or zoom. Every animation switches off when the system “reduce motion” setting is enabled.",
          },
        },
        {
          title: {
            fr: "Se démarquer des autres portfolios",
            en: "Standing out from other portfolios",
          },
          problem: {
            fr: "Beaucoup de portfolios de développeurs se ressemblent : même mise en page, mêmes effets.",
            en: "Many developer portfolios look alike: same layout, same effects.",
          },
          solution: {
            fr: "Un concept fort, « Mission Control », qui guide toute l'interface : constellations de compétences, missions, trajectoire, terminal et palette de commandes.",
            en: "A strong concept, “Mission Control”, that guides the whole interface: skill constellations, missions, trajectory, terminal and command palette.",
          },
        },
        {
          title: {
            fr: "Un formulaire de contact fiable et sécurisé",
            en: "A reliable and secure contact form",
          },
          problem: {
            fr: "Recevoir les messages par email sans exposer de clé secrète dans le navigateur et sans être envahi par le spam.",
            en: "Receiving messages by email without exposing a secret key in the browser and without being flooded with spam.",
          },
          solution: {
            fr: "Une route API Next.js qui valide les données côté serveur et envoie l'email via Resend, avec la clé stockée en variable d'environnement et un champ piège contre les robots.",
            en: "A Next.js API route that validates the data on the server and sends the email through Resend, with the key stored in an environment variable and a honeypot field against bots.",
          },
        },
      ],
      learnings: {
        fr: [
          "Créer des animations pilotées par le scroll avec Motion",
          "Penser l'accessibilité dès la conception : clavier, lecteurs d'écran, animations réduites",
          "Déployer en continu avec GitHub et Vercel",
        ],
        en: [
          "Building scroll-driven animations with Motion",
          "Designing for accessibility from the start: keyboard, screen readers, reduced motion",
          "Deploying continuously with GitHub and Vercel",
        ],
      },
    },
  },
];
