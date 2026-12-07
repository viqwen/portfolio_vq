(() => {
  "use strict";

  // Remember an explicit language choice for the root entry page.
  document.querySelectorAll("[data-language]").forEach((link) => {
    link.addEventListener("click", () => {
      try {
        localStorage.setItem("vq-language", link.dataset.language);
      } catch {
        /* Private browsing may block storage. */
      }
    });
  });

  // Small screens: collapse the navigation behind a button. Without JavaScript it stays visible.
  const header = document.querySelector(".site-header");
  const toggle = header?.querySelector(".menu-toggle");
  if (header && toggle) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      header.dataset.menu = open ? "open" : "closed";
    };
    toggle.hidden = false;
    setOpen(false);
    toggle.addEventListener("click", () =>
      setOpen(toggle.getAttribute("aria-expanded") !== "true"),
    );
    header.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }
})();
