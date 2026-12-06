/* Only the root entry remembers a language; explicit shared links keep their language. */
(() => {
  let language = "en";
  try {
    if (localStorage.getItem("vq-language") === "fr") language = "fr";
  } catch {
    /* Storage is optional. */
  }
  location.replace(new URL(`${language}/index.html`, document.baseURI).href);
})();
