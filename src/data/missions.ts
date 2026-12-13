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
    slug: "project-tracker",
    number: "01",
    title: { fr: "Project Tracker", en: "Project Tracker" },
    subtitle: {
      fr: "Suivi de projets et de tâches",
      en: "Project and task tracking",
    },
    status: "done",
    team: { fr: "Projet personnel", en: "Personal project" },
    objective: {
      fr: "Construire une application de suivi de projets complète, avec une API Symfony, une interface Next.js et des droits d'accès propres à chaque projet.",
      en: "Build a complete project tracking application, with a Symfony API, a Next.js interface and access rights specific to each project.",
    },
    stack: [
      "Symfony",
      "API Platform",
      "MySQL",
      "Next.js",
      "TypeScript",
      "Tailwind",
    ],
    logTitle: "cat README.md",
    logs: [
      {
        code: "auth",
        detail: {
          fr: "Inscription et connexion avec JWT et refresh token renouvelé automatiquement",
          en: "Sign-up and login with JWT and automatically renewed refresh token",
        },
      },
      {
        code: "board",
        detail: {
          fr: "Tableau de tâches animé en trois colonnes, avec priorités, échéances et retards signalés",
          en: "Animated three-column task board, with priorities, due dates and overdue flags",
        },
      },
      {
        code: "droits",
        detail: {
          fr: "Voter Symfony et extension Doctrine : chacun ne voit que ses projets",
          en: "Symfony voter and Doctrine extension: users only see their own projects",
        },
      },
      {
        code: "dashboard",
        detail: {
          fr: "Compteurs, graphiques par statut et par projet, tâches en retard",
          en: "Counters, charts by status and by project, overdue tasks",
        },
      },
      {
        code: "tests",
        detail: {
          fr: "21 tests PHPUnit rejoués à chaque push avec GitHub Actions",
          en: "21 PHPUnit tests run on every push with GitHub Actions",
        },
      },
    ],
    links: [
      {
        label: { fr: "Voir sur GitHub", en: "View on GitHub" },
        href: "https://github.com/Pier-12/project-tracker",
      },
    ],
    caseStudy: {
      context: {
        fr: "Application de suivi de projets et de tâches, réunissant dans le même dépôt une API Symfony et une interface Next.js : authentification, droits par projet, tableau de tâches et tableau de bord.",
        en: "A project and task tracking application, with a Symfony API and a Next.js interface in the same repository: authentication, per-project rights, task board and dashboard.",
      },
      challenges: [
        {
          title: {
            fr: "Protéger le token de connexion",
            en: "Protecting the login token",
          },
          problem: {
            fr: "Un JWT accessible au JavaScript de la page peut être volé par un script malveillant.",
            en: "A JWT readable by the page's JavaScript can be stolen by a malicious script.",
          },
          solution: {
            fr: "Le JWT est stocké dans un cookie httpOnly et seul le serveur Next.js appelle l'API Symfony. Le proxy Next renouvelle le token quand il expire.",
            en: "The JWT is stored in an httpOnly cookie and only the Next.js server calls the Symfony API. The Next proxy renews the token when it expires.",
          },
        },
        {
          title: {
            fr: "Appliquer les droits côté serveur",
            en: "Enforcing rights on the server",
          },
          problem: {
            fr: "Masquer un bouton dans l'interface ne suffit pas à protéger les projets des autres utilisateurs.",
            en: "Hiding a button in the interface is not enough to protect other users' projects.",
          },
          solution: {
            fr: "Un voter Symfony contrôle chaque action (propriétaire, membre ou admin) et une extension Doctrine filtre les listes. Les tests couvrent ces cas.",
            en: "A Symfony voter checks every action (owner, member or admin) and a Doctrine extension filters the lists. Tests cover these cases.",
          },
        },
        {
          title: {
            fr: "Une interface qui réagit tout de suite",
            en: "An interface that reacts instantly",
          },
          problem: {
            fr: "Attendre la réponse du serveur à chaque déplacement de tâche rend le tableau lent à utiliser.",
            en: "Waiting for the server on every task move makes the board slow to use.",
          },
          solution: {
            fr: "Mises à jour optimistes : la carte bouge immédiatement et revient à sa place avec un message si le serveur refuse.",
            en: "Optimistic updates: the card moves immediately and goes back with a message if the server rejects the change.",
          },
        },
      ],
      learnings: {
        fr: [
          "Relier une API Symfony à une interface Next.js",
          "Gérer des droits d'accès par utilisateur et les tester",
          "Mettre en place une intégration continue avec GitHub Actions",
        ],
        en: [
          "Connecting a Symfony API to a Next.js interface",
          "Managing per-user access rights and testing them",
          "Setting up continuous integration with GitHub Actions",
        ],
      },
    },
  },
  {
    slug: "live-vote",
    number: "02",
    title: { fr: "Live Vote", en: "Live Vote" },
    subtitle: {
      fr: "Votes et sondages en temps réel",
      en: "Real-time voting and polls",
    },
    status: "ongoing",
    team: { fr: "Projet personnel", en: "Personal project" },
    objective: {
      fr: "Permettre à un animateur de poser des questions en direct et d'afficher les réponses au fur et à mesure, sans que les participants aient à créer un compte.",
      en: "Let a host ask live questions and display answers as they come in, without participants needing an account.",
    },
    stack: ["Symfony", "Next.js", "Node.js", "Socket.IO", "Tailwind"],
    logTitle: "tree Live-vote/",
    logs: [
      {
        code: "api/",
        detail: {
          fr: "API Symfony : comptes, sessions et questions",
          en: "Symfony API: accounts, sessions and questions",
        },
      },
      {
        code: "web/",
        detail: {
          fr: "Interface Next.js de l'animateur : préparation des questions et pilotage en direct",
          en: "Next.js host interface: preparing questions and running the session live",
        },
      },
      {
        code: "realtime/",
        detail: {
          fr: "Serveur Node.js et Socket.IO, avec la page des participants",
          en: "Node.js and Socket.IO server, with the participant page",
        },
      },
      {
        code: "questions",
        detail: {
          fr: "QCM, sondage, nuage de mots et question ouverte",
          en: "Multiple choice, poll, word cloud and open question",
        },
      },
    ],
    links: [
      {
        label: { fr: "Voir sur GitHub", en: "View on GitHub" },
        href: "https://github.com/Pier-12/Live-vote",
      },
    ],
    caseStudy: {
      context: {
        fr: "Application de vote en direct en trois parties : une API Symfony, une interface Next.js pour l'animateur et un serveur temps réel Node.js. Les participants rejoignent une session avec un code à 6 caractères.",
        en: "A live voting application in three parts: a Symfony API, a Next.js host interface and a Node.js real-time server. Participants join a session with a 6-character code.",
      },
      challenges: [
        {
          title: {
            fr: "Réserver les commandes à l'animateur",
            en: "Restricting controls to the host",
          },
          problem: {
            fr: "Animateur et participants se connectent au même serveur temps réel, mais seul l'animateur doit pouvoir ouvrir ou fermer un vote.",
            en: "Host and participants connect to the same real-time server, but only the host may open or close a vote.",
          },
          solution: {
            fr: "Le serveur Node vérifie le JWT de l'animateur auprès de Symfony et s'assure que la session lui appartient.",
            en: "The Node server checks the host's JWT with Symfony and makes sure the session belongs to them.",
          },
        },
        {
          title: {
            fr: "Encaisser beaucoup de réponses à la fois",
            en: "Handling many answers at once",
          },
          problem: {
            fr: "Rediffuser les résultats à chaque vote multiplie les messages quand tout le monde répond en même temps.",
            en: "Rebroadcasting results on every vote multiplies messages when everyone answers at once.",
          },
          solution: {
            fr: "La diffusion des résultats est limitée à environ 5 envois par seconde et par session.",
            en: "Result broadcasts are limited to about 5 per second per session.",
          },
        },
        {
          title: {
            fr: "Filtrer les réponses",
            en: "Filtering answers",
          },
          problem: {
            fr: "Un participant peut envoyer un choix inexistant, un texte trop long ou répondre deux fois.",
            en: "A participant can send a non-existent choice, a text that is too long, or answer twice.",
          },
          solution: {
            fr: "Chaque réponse est validée par le serveur selon le type de question, avec une seule réponse par identifiant de participant.",
            en: "The server validates each answer according to the question type, with one answer per participant identifier.",
          },
        },
      ],
      learnings: {
        fr: [
          "Construire une fonctionnalité temps réel avec Socket.IO",
          "Faire communiquer trois services : Symfony, Node.js et Next.js",
          "Prochaine étape : enregistrer les résultats dans MySQL",
        ],
        en: [
          "Building a real-time feature with Socket.IO",
          "Making three services communicate: Symfony, Node.js and Next.js",
          "Next step: saving results to MySQL",
        ],
      },
    },
  },
  {
    slug: "billetterie-symfony",
    number: "03",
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
    number: "04",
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
    number: "05",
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
