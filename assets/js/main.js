(() => {
  "use strict";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const storage = {
    get(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch {
        /* Private browsing may block storage. */
      }
    },
  };
  document.querySelectorAll("[data-language]").forEach((link) => {
    link.addEventListener("click", () => storage.set("vq-language", link.dataset.language));
  });

  const overlay = document.querySelector(".intro-overlay");
  const replay = document.querySelector("[data-replay]");
  let introTimer;
  let previousFocus;
  let playing = false;
  const backgroundElements = [...document.body.children].filter(
    (el) => el !== overlay && el.tagName !== "SCRIPT",
  );
  function closeIntro() {
    if (!overlay || !playing) return;
    clearTimeout(introTimer);
    playing = false;
    overlay.hidden = true;
    backgroundElements.forEach((el) => {
      el.inert = false;
    });
    document.body.style.overflow = "";
    if (previousFocus instanceof HTMLElement && previousFocus !== document.body)
      previousFocus.focus();
    else document.getElementById("main")?.focus({ preventScroll: true });
  }
  function playIntro() {
    if (!overlay || reducedMotion.matches) return;
    previousFocus = document.activeElement;
    playing = true;
    // Restart CSS animations when replayed.
    overlay.hidden = true;
    void overlay.offsetWidth;
    overlay.hidden = false;
    backgroundElements.forEach((el) => {
      el.inert = true;
    });
    document.body.style.overflow = "hidden";
    overlay.querySelector("button").focus({ preventScroll: true });
    storage.set("vq-intro-seen", "1");
    introTimer = setTimeout(closeIntro, 2500);
  }
  if (overlay) {
    overlay.querySelector(".intro-skip").addEventListener("click", closeIntro);
    overlay.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeIntro();
      if (event.key === "Tab") {
        event.preventDefault();
        overlay.querySelector("button").focus();
      }
    });
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) closeIntro();
      if (replay) replay.hidden = reducedMotion.matches;
    });
    if (replay) {
      replay.hidden = reducedMotion.matches;
      replay.addEventListener("click", playIntro);
    }
    if (!storage.get("vq-intro-seen")) playIntro();
  }

  const filters = document.querySelector(".filters");
  if (filters) {
    filters.hidden = false;
    filters.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        filters
          .querySelectorAll("button")
          .forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        document.querySelectorAll(".project-card").forEach((card) => {
          card.hidden =
            button.dataset.filter !== "all" &&
            !card.dataset.category.split(" ").includes(button.dataset.filter);
        });
      });
    });
  }

  // Set data-portrait on the about page to enable a profile photograph.
  const portrait = document.querySelector("[data-portrait]");
  if (portrait && portrait.dataset.portrait) {
    const image = new Image();
    image.alt = "Vincent Quintin";
    image.width = 720;
    image.height = 900;
    image.onload = () => portrait.replaceChildren(image);
    // HEAD avoids a missing-image request while the optional portrait is absent.
    fetch(portrait.dataset.portrait, { method: "HEAD" })
      .then((response) => {
        if (response.ok && response.headers.get("content-type")?.startsWith("image/"))
          image.src = portrait.dataset.portrait;
      })
      .catch(() => {
        /* The placeholder also works when opened directly from disk. */
      });
  }
})();
