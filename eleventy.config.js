export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("assets");

  // Keep the historical URLs (fr/about.html) instead of Eleventy's folder-style URLs.
  eleventyConfig.addGlobalData("permalink", () => (data) => `${data.page.filePathStem}.html`);

  return {
    dir: { input: "src", output: "_site" },
    htmlTemplateEngine: "njk",
  };
}
