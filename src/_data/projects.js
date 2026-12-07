// Main projects, in display order. Each one has a page in src/<lang>/projects/<slug>.html.
// `repo` (public source code) and `demo` (live site) are optional full URLs.
export default [
  {
    slug: "musee-temporel",
    repo: "https://github.com/Daito998/CtrlZzz-Nuit-de-l-Info-2026",
    demo: "https://webinfo.iutmontp.univ-montp2.fr/~boubekaa/",
    fr: {
      title: "Vers le Musée Temporel",
      kind: "Nuit de l’Info et game jam",
      summary:
        "En un an et trois défis en temps limité, je suis passé de quelques pages web à quatre salles d’un musée virtuel et à son jeu d’évasion.",
      stack: ["Travail en équipe", "Git", "IA générative", "JavaScript"],
      facts: ["2025 et 2026", "Trois événements en équipe"],
    },
    en: {
      title: "The road to Musée Temporel",
      kind: "Hackathons and game jam",
      summary:
        "Three time-limited challenges in one year took me from a few web pages to four rooms of a virtual museum and its escape game.",
      stack: ["Teamwork", "Git", "Generative AI", "JavaScript"],
      facts: ["2025 and 2026", "Three team events"],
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
