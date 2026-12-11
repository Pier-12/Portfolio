export type MissionStatus = "Terminée" | "En cours";

export type MissionLog = {
  code: string;
  detail: string;
};

export type MissionChallenge = {
  title: string;
  problem: string;
  solution: string;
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
  caseStudy: {
    context: string;
    challenges: MissionChallenge[];
    learnings: string[];
  };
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
    caseStudy: {
      context:
        "Projet de formation : développer en binôme une application complète de réservation d'événements avec Symfony, de la modélisation de la base de données jusqu'aux espaces d'administration. Toute la gestion des données devait se faire en local, sans service externe.",
      challenges: [
        {
          title: "Contrôler qui a accès à quoi",
          problem:
            "Visiteurs, utilisateurs, administrateurs et super-administrateur n'ont pas les mêmes droits. Il fallait empêcher l'accès aux pages d'administration sans multiplier les vérifications dans chaque contrôleur.",
          solution:
            "Mise en place d'une hiérarchie des rôles et de règles access_control dans la configuration de sécurité de Symfony : les droits sont centralisés à un seul endroit.",
        },
        {
          title: "Gérer les affiches sans fichiers orphelins",
          problem:
            "Les affiches envoyées par les administrateurs pouvaient avoir des noms en double, être trop lourdes ou dans un mauvais format, et restaient sur le serveur après la suppression d'un événement.",
          solution:
            "Nom de fichier unique, dossier d'upload défini dans services.yaml, contraintes de poids et de type, et suppression automatique du fichier grâce à un callback Doctrine lors de la suppression de l'événement.",
        },
        {
          title: "Donner une vue d'ensemble au super-admin",
          problem:
            "Le super-administrateur devait voir rapidement les événements complets, les réservations de chaque événement et les inscrits du jour.",
          solution:
            "Écriture d'une requête personnalisée dans un repository Doctrine pour récupérer ces données directement depuis la base, plutôt que de les filtrer après coup.",
        },
      ],
      learnings: [
        "Structurer une application Symfony de bout en bout, des entités à l'administration",
        "Travailler à deux avec un workflow Git organisé en branches par fonctionnalité",
        "Sécuriser une application selon les rôles des utilisateurs",
      ],
    },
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
    caseStudy: {
      context:
        "Projet réalisé en groupe de trois pour une association : refondre son site WordPress à partir de ses maquettes et de sa charte graphique, en s'adressant à plusieurs publics très différents.",
      challenges: [],
      learnings: [],
    },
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
        code: "CommandPalette.tsx",
        detail:
          "Palette de commandes Ctrl+K avec recherche et navigation clavier",
      },
      {
        code: "Terminal.tsx",
        detail:
          "Terminal caché avec historique, autocomplétion et commandes secrètes",
      },
      {
        code: "api/contact",
        detail:
          "Route API qui valide le formulaire et envoie l'email via Resend",
      },
    ],
    links: [],
    caseStudy: {
      context:
        "Projet personnel pour ma recherche de stage : créer un portfolio qui montre mes compétences par sa conception même, plutôt qu'une simple liste de projets.",
      challenges: [
        {
          title: "Animer sans donner mal à la tête",
          problem:
            "Les animations au scroll rendent un site vivant, mais trop de mouvement fatigue et peut gêner certaines personnes.",
          solution:
            "Uniquement des déplacements courts, des fondus et des tracés de lignes, sans rotation ni zoom. Toutes les animations se coupent quand le réglage système « réduire les animations » est activé.",
        },
        {
          title: "Se démarquer des autres portfolios",
          problem:
            "Beaucoup de portfolios de développeurs se ressemblent : même mise en page, mêmes effets.",
          solution:
            "Un concept fort, « Mission Control », qui guide toute l'interface : constellations de compétences, missions, trajectoire, terminal et palette de commandes.",
        },
        {
          title: "Un formulaire de contact fiable et sécurisé",
          problem:
            "Recevoir les messages par email sans exposer de clé secrète dans le navigateur et sans être envahi par le spam.",
          solution:
            "Une route API Next.js qui valide les données côté serveur et envoie l'email via Resend, avec la clé stockée en variable d'environnement et un champ piège contre les robots.",
        },
      ],
      learnings: [
        "Créer des animations pilotées par le scroll avec Motion",
        "Penser l'accessibilité dès la conception : clavier, lecteurs d'écran, animations réduites",
        "Déployer en continu avec GitHub et Vercel",
      ],
    },
  },
];
