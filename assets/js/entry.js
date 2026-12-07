/* The root entry opens the language chosen earlier, otherwise the browser's. Other links keep theirs. */
(() => {
  let language = navigator.language.startsWith("fr") ? "fr" : "en";
  try {
    const saved = localStorage.getItem("vq-language");
    if (saved === "fr" || saved === "en") language = saved;
  } catch {
    /* Storage is optional. */
  }
  location.replace(new URL(`${language}/index.html`, document.baseURI).href);
})();
