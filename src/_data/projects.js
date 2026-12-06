// Main projects, in display order. Each one has a page in src/<lang>/projects/<slug>.html.
export default [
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
      facts: ["Depuis environ octobre 2026 · en cours", "5 personnes"],
    },
    en: {
      title: "Alumni platform",
      kind: "Web application",
      summary:
        "A team of five. A PHP application. Two-week sprints to connect graduates and IUT departments.",
      stack: ["PHP", "MVC", "Docker", "Scrum"],
      facts: ["Approximately October 2026 — ongoing", "5 people"],
    },
  },
  {
    slug: "nuit-info",
    categories: ["web", "team"],
    fr: {
      title: "Nuit de l’Info 2025",
      kind: "Hackathon nocturne",
      summary:
        "Une plateforme pour un numérique responsable et une médaille de bronze au défi de 42 Lyon.",
      stack: ["Web", "Git", "Rube Goldberg"],
      facts: ["Décembre 2025", "Analyse en cours de rédaction"],
    },
    en: {
      title: "Nuit de l’Info 2025",
      kind: "Overnight hackathon",
      summary:
        "A web platform for responsible digital technology, and a bronze medal in the 42 Lyon challenge.",
      stack: ["Web", "Git", "Rube Goldberg"],
      facts: ["December 2025", "Case study in progress"],
    },
  },
  {
    slug: "code-game-jam",
    categories: ["game", "team"],
    fr: {
      title: "Code Game Jam",
      kind: "Game jam de 48 heures",
      summary:
        "Créer un prototype de jeu vidéo en équipe en seulement 48 heures, avec Godot et C#.",
      stack: ["Godot", "C#", "Git"],
      facts: ["Événement de 48 heures · date à préciser", "Analyse en cours de rédaction"],
    },
    en: {
      title: "Code Game Jam",
      kind: "48-hour game jam",
      summary: "Building a video game prototype together in just 48 hours, with Godot and C#.",
      stack: ["Godot", "C#", "Git"],
      facts: ["48-hour event · date to be added", "Case study in progress"],
    },
  },
  {
    slug: "controverse-ia",
    categories: ["web", "team"],
    fr: {
      title: "Site Controverse IA",
      kind: "Site éditorial",
      summary: "Un site éditorial accessible sur l’IA générative, conçu en HTML et CSS pur.",
      stack: ["HTML", "CSS", "Accessibilité"],
      facts: ["SAÉ 1.06 · date à préciser", "Analyse en cours de rédaction"],
    },
    en: {
      title: "AI controversy website",
      kind: "Editorial website",
      summary:
        "An accessible editorial website exploring generative AI, built with HTML and pure CSS.",
      stack: ["HTML", "CSS", "Accessibility"],
      facts: ["SAÉ 1.06 · date to be added", "Case study in progress"],
    },
  },
];
