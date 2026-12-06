// Every link is relative so the site works from any GitHub Pages sub-folder.
const segments = (data) => data.page.filePathStem.split("/").filter(Boolean);

// Project pages live in src/<lang>/projects/<slug>.html and read their header from _data/projects.js.
const projectIndex = (data) => {
  const [, section, slug] = segments(data);
  if (section !== "projects" || !slug) return -1;
  return data.projects.findIndex((project) => project.slug === slug);
};

const localize = (data, index) => {
  if (index === -1) return undefined;
  const project = data.projects[index % data.projects.length];
  return { ...project, ...project[data.lang] };
};

export default {
  root: (data) => "../".repeat(segments(data).length - 1),
  section: (data) => segments(data)[1] ?? "index",
  alternateUrl: (data) => {
    if (!data.lang) return undefined;
    const [, ...rest] = segments(data);
    return `${data.root}${data.i18n[data.lang].otherLang}/${rest.join("/")}.html`;
  },
  project: (data) => localize(data, projectIndex(data)),
  nextProject: (data) => {
    const index = projectIndex(data);
    return localize(data, index === -1 ? -1 : index + 1);
  },
};
