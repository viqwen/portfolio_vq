// Main projects, in display order. Each one has a page in src/<lang>/projects/<slug>.html.
// `repo` (public source code) and `demo` (live site) are optional full URLs.
export default [
  {
    slug: "musee-temporel",
    repo: "https://github.com/Daito998/CtrlZzz-Nuit-de-l-Info-2026",
    demo: "https://webinfo.iutmontp.univ-montp2.fr/~boubekaa/",
    fr: {
      title: "Musée Temporel",
      kind: "Nuit de l’Info 2026",
      summary:
        "Un musée virtuel et son jeu d’évasion, imaginés puis construits en une nuit par une équipe de huit.",
      stack: ["Travail en équipe", "Git", "IA générative", "JavaScript"],
      facts: ["3 et 4 décembre 2026", "8 personnes", "Moins de 20 heures"],
    },
    en: {
      title: "Musée Temporel",
      kind: "Nuit de l’Info 2026 (hackathon)",
      summary:
        "A virtual museum with its own escape game, imagined then built overnight by a team of eight.",
      stack: ["Teamwork", "Git", "Generative AI", "JavaScript"],
      facts: ["3 and 4 December 2026", "8 people", "Under 20 hours"],
    },
  },
  {
    slug: "dominion",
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
    slug: "alumni-scrum",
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
    slug: "controverse-ia",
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
