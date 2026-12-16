// Loaded as a plain blocking script from index.html (the site's CSP allows no inline scripts).
  // Before first paint: note that JS works, apply the saved or system theme, and decide whether this visit gets
  // motion and the start-lights intro (once per tab), so neither flashes in after the page has drawn.
  (function () {
    var root = document.documentElement;
    root.classList.add("js");
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "dark" : "light";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("motion");
    var seen = false;
    try { seen = sessionStorage.getItem("lights-out") === "1"; } catch (e) {}
    if (!seen) root.classList.add("boot");
  })();
