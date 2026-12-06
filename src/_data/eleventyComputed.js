// Every link is relative so the site works from any GitHub Pages sub-folder.
const segments = (data) => data.page.filePathStem.split("/").filter(Boolean);

export default {
  root: (data) => "../".repeat(segments(data).length - 1),
  section: (data) => segments(data)[1] ?? "index",
  alternateUrl: (data) => {
    if (!data.lang) return undefined;
    const [, ...rest] = segments(data);
    return `${data.root}${data.i18n[data.lang].otherLang}/${rest.join("/")}.html`;
  },
};
