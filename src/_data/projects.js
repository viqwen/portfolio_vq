// Main projects, in display order. Each one has a page in src/<lang>/projects/<slug>.html.
// `repo` (public source code) and `demo` (live site) are optional full URLs.
export default [
  {
    slug: "musee-temporel",
    categories: ["web"],
    repo: "https://github.com/Daito998/CtrlZzz-Nuit-de-l-Info-2026",
    demo: "https://webinfo.iutmontp.univ-montp2.fr/~boubekaa/",
    fr: {
      title: "Musée Temporel",
      kind: "Nuit de l’Info 2026",
      summary:
        "Un musée virtuel et son jeu d’évasion, réalisés en une nuit par une équipe de huit, avec l’aide de l’IA.",
      stack: ["Travail en équipe", "Git", "IA générative", "JavaScript"],
      facts: ["3 et 4 décembre 2026", "8 personnes", "Moins de 20 heures"],
    },
    en: {
      title: "Musée Temporel",
      kind: "Nuit de l’Info 2026 (hackathon)",
      summary:
        "A virtual museum with its own escape game, planned, built and put online overnight by a team of eight, with the help of AI.",
      stack: ["Teamwork", "Git", "Generative AI", "JavaScript"],
      facts: ["3 and 4 December 2026", "8 people", "Under 20 hours"],
    },
  },
  {
    slug: "dominion",
    categories: ["game"],
    repo: "https://github.com/viqwen/Dominion",
    fr: {
      title: "Dominion: Seaside",
      kind: "Jeu de cartes en Java",
      summary:
        "Un moteur de jeu en programmation objet, réalisé en binôme : 42 cartes, chacune avec ses propres règles.",
      stack: ["Java", "JUnit", "Maven", "GitLab"],
      facts: ["2026", "Projet universitaire", "En binôme"],
    },
    en: {
      title: "Dominion: Seaside",
      kind: "Card game in Java",
      summary:
        "An object-oriented game engine built in a pair: 42 cards, each with its own set of rules.",
      stack: ["Java", "JUnit", "Maven", "GitLab"],
      facts: ["2026", "University project", "Pair project"],
    },
  },
  {
    slug: "nuit-info",
    categories: ["web"],
    repo: "https://github.com/BloomyInDev/ndi2025",
    demo: "https://ndi2025.bastienluben.dev/",
    fr: {
      title: "Numérique responsable",
      kind: "Nuit de l’Info 2025",
      summary:
        "Troisième place sur 110 équipes au défi de 42 Lyon, et une plateforme pour un numérique responsable.",
      stack: ["TypeScript", "Vite", "Git", "Rube Goldberg"],
      facts: ["Décembre 2025", "En équipe"],
    },
    en: {
      title: "Responsible Technology",
      kind: "Nuit de l’Info 2025 (hackathon)",
      summary:
        "Third place out of 110 teams in the 42 Lyon challenge, and a web platform for responsible digital technology.",
      stack: ["TypeScript", "Vite", "Git", "Rube Goldberg"],
      facts: ["December 2025", "Team project"],
    },
  },
  {
    slug: "alumni-scrum",
    categories: ["web"],
    inProgress: true,
    fr: {
      title: "Plateforme alumni",
      kind: "Application web",
      summary:
        "Une application web créée à partir de zéro par une équipe de six, en sprints Scrum de deux semaines.",
      stack: ["PHP", "PostgreSQL", "PHPUnit", "Docker", "Scrum"],
      facts: ["Depuis l’automne 2026", "6 personnes"],
    },
    en: {
      title: "Alumni platform",
      kind: "Web application",
      summary: "A web application built from scratch by a team of six, in two-week Scrum sprints.",
      stack: ["PHP", "PostgreSQL", "PHPUnit", "Docker", "Scrum"],
      facts: ["Since autumn 2026", "6 people"],
    },
  },
  {
    slug: "code-game-jam",
    categories: ["game"],
    repo: "https://github.com/Yota02/FeteDesCleick",
    fr: {
      title: "Code Game Jam",
      kind: "Game jam de 30 heures",
      summary:
        "Une fête foraine et ses mini-jeux : un prototype créé en équipe en 30 heures, avec Godot.",
      stack: ["Godot", "GDScript", "Git"],
      facts: ["Janvier 2026", "30 heures", "En équipe"],
    },
    en: {
      title: "Code Game Jam",
      kind: "30-hour game jam",
      summary: "A funfair and its mini-games: a prototype built as a team in 30 hours, with Godot.",
      stack: ["Godot", "GDScript", "Git"],
      facts: ["January 2026", "30 hours", "Team project"],
    },
  },
  {
    slug: "controverse-ia",
    categories: ["web"],
    repo: "https://github.com/viqwen/Site-Controverse",
    fr: {
      title: "Site Controverse IA",
      kind: "Site éditorial",
      summary:
        "Une recherche documentaire sur l’IA générative, puis un site en HTML et CSS pour la présenter.",
      stack: ["Recherche documentaire", "HTML", "CSS"],
      facts: ["Projet universitaire (SAÉ 1.06)", "4 personnes"],
    },
    en: {
      title: "AI controversy website",
      kind: "Editorial website",
      summary: "Research into generative AI, followed by a website in HTML and CSS to present it.",
      stack: ["Research", "HTML", "CSS"],
      facts: ["University project", "4 people"],
    },
  },
];
