// Main projects, in display order. Each one has a page in src/<lang>/projects/<slug>.html.
// `repo` (public source code) and `demo` (live site) are optional full URLs.
export default [
  {
    slug: "musee-temporel",
    categories: ["web", "team"],
    repo: "https://github.com/Daito998/CtrlZzz-Nuit-de-l-Info-2026",
    demo: "https://webinfo.iutmontp.univ-montp2.fr/~boubekaa/",
    fr: {
      title: "Musée Temporel",
      kind: "Nuit de l’Info 2026",
      summary:
        "Un musée virtuel et son jeu d’évasion, réalisés en une nuit par une équipe de neuf, avec l’aide de l’IA.",
      stack: ["Travail en équipe", "Git", "IA générative", "JavaScript"],
      facts: ["3 et 4 décembre 2026", "9 personnes", "Moins de 20 heures"],
    },
    en: {
      title: "Musée Temporel",
      kind: "Nuit de l’Info 2026",
      summary:
        "A virtual museum with its own escape game, planned, built and put online overnight by a team of nine, with the help of AI.",
      stack: ["Teamwork", "Git", "Generative AI", "JavaScript"],
      facts: ["3 and 4 December 2026", "9 people", "Under 20 hours"],
    },
  },
  {
    slug: "dominion",
    categories: ["game", "team"],
    repo: "https://github.com/viqwen/Dominion",
    fr: {
      title: "Dominion: Seaside",
      kind: "Jeu de cartes en Java",
      summary:
        "Un moteur de jeu en programmation objet, réalisé en binôme : 42 cartes, chacune avec ses propres règles.",
      stack: ["Java", "JUnit", "Maven", "GitLab"],
      facts: ["Projet universitaire", "En binôme"],
    },
    en: {
      title: "Dominion: Seaside",
      kind: "Card game in Java",
      summary:
        "An object-oriented game engine built in a pair: 42 cards, each with its own set of rules.",
      stack: ["Java", "JUnit", "Maven", "GitLab"],
      facts: ["University project", "Pair project"],
    },
  },
  {
    slug: "nuit-info",
    categories: ["web", "team"],
    repo: "https://github.com/BloomyInDev/ndi2025",
    demo: "https://ndi2025.bastienluben.dev/",
    fr: {
      title: "Nuit de l’Info 2025",
      kind: "Hackathon nocturne",
      summary:
        "Troisième place sur 110 équipes au défi de 42 Lyon, et une plateforme pour un numérique responsable.",
      stack: ["TypeScript", "Vite", "Git", "Rube Goldberg"],
      facts: ["Décembre 2025", "En équipe"],
    },
    en: {
      title: "Nuit de l’Info 2025",
      kind: "National overnight hackathon",
      summary:
        "Third place out of 110 teams in the 42 Lyon challenge, and a web platform for responsible digital technology.",
      stack: ["TypeScript", "Vite", "Git", "Rube Goldberg"],
      facts: ["December 2025", "Team project"],
    },
  },
  {
    slug: "alumni-scrum",
    categories: ["web", "team"],
    inProgress: true,
    fr: {
      title: "Plateforme alumni",
      kind: "Application web",
      summary:
        "Cinq étudiants, une application PHP et des sprints de deux semaines pour rapprocher diplômés et départements.",
      stack: ["PHP", "MVC", "Docker", "Scrum"],
      facts: ["Depuis l’automne 2026", "5 personnes"],
    },
    en: {
      title: "Alumni platform",
      kind: "Web application",
      summary:
        "A team of five. A PHP application. Two-week sprints to connect graduates and university departments.",
      stack: ["PHP", "MVC", "Docker", "Scrum"],
      facts: ["Since autumn 2026", "5 people"],
    },
  },
  {
    slug: "code-game-jam",
    categories: ["game", "team"],
    repo: "https://github.com/Yota02/FeteDesCleick",
    fr: {
      title: "Code Game Jam",
      kind: "Game jam de 48 heures",
      summary:
        "Une fête foraine et ses mini-jeux : un prototype créé en équipe en 48 heures, avec Godot.",
      stack: ["Godot", "GDScript", "Git"],
      facts: ["Janvier 2026", "48 heures", "En équipe"],
    },
    en: {
      title: "Code Game Jam",
      kind: "48-hour game jam",
      summary: "A funfair and its mini-games: a prototype built as a team in 48 hours, with Godot.",
      stack: ["Godot", "GDScript", "Git"],
      facts: ["January 2026", "48 hours", "Team project"],
    },
  },
  {
    slug: "controverse-ia",
    categories: ["web", "team"],
    repo: "https://github.com/viqwen/Site-Controverse",
    fr: {
      title: "Site Controverse IA",
      kind: "Site éditorial",
      summary: "Un site éditorial accessible sur l’IA générative, conçu en HTML et CSS pur.",
      stack: ["HTML", "CSS", "Accessibilité"],
      facts: ["Projet universitaire (SAÉ 1.06)", "4 personnes"],
    },
    en: {
      title: "AI controversy website",
      kind: "Editorial website",
      summary:
        "An accessible editorial website exploring generative AI, built with HTML and pure CSS.",
      stack: ["HTML", "CSS", "Accessibility"],
      facts: ["University project", "4 people"],
    },
  },
];
