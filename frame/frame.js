// manasjha.online's shared frame for the sub-sites (bucket list, f1.h, DUM-E desk): fills in the floating dock and the
// footer, and runs the start-lights transition between pages, so every part of the site looks and moves the same.
// A plain script with no dependencies (the site's CSP allows no inline scripts), loaded by any page with:
//   <link rel="stylesheet" href="/frame/frame.css"> and <script src="/frame/frame.js" defer></script>
//   <header data-mj-dock data-title="what this page is"></header> ... <footer data-mj-footer></footer>
(() => {
  "use strict";
  const SITES = [
    { name: "Home", short: "Home", href: "/" },
    { name: "f1.h", short: "f1.h", href: "/f1/" },
    { name: "DUM-E desk", short: "DUM-E", href: "/dum-e/" },
    { name: "Bucket list", short: "Bucket", href: "/bucket-list/" },
  ];
  const EMAIL = "manasjha.015@gmail.com";
  // When a page is left through the lights, the next page reads this (a time stamp) and lifts its cover.
  const KEY = "mj:lights-out-at";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => (key === "class" ? (node.className = value) : node.setAttribute(key, value)));
    node.append(...children);
    return node;
  };
  const isHere = (href) => (href === "/" ? location.pathname === "/" || location.pathname === "/index.html" : location.pathname.startsWith(href));

  // ----- Dock -----
  const dock = document.querySelector("[data-mj-dock]");
  if (dock) {
    const links = SITES.map((site) => {
      const link = el("a", { href: site.href, "aria-label": site.name, "data-mj-go": "" }, el("span", { class: "mj-long", "aria-hidden": "true" }, site.name), el("span", { class: "mj-short", "aria-hidden": "true" }, site.short));
      if (isHere(site.href)) link.setAttribute("aria-current", "page");
      return link;
    });
    dock.classList.add("mj-dock");
    dock.replaceChildren(el("div", { class: "mj-dock-in" },
      el("a", { class: "mj-brand", href: "/", "aria-label": "Manas Jha, home", "data-mj-go": "" }, el("i", { "aria-hidden": "true" }), "MJ"),
      el("p", { class: "mj-dock-title" }, dock.dataset.title || ""),
      el("nav", { class: "mj-sites", "aria-label": "Manas Jha's sites" }, ...links)));
  }

  // ----- Footer -----
  const footer = document.querySelector("[data-mj-footer]");
  if (footer) {
    const column = (title, ...items) => el("div", {}, el("h3", {}, title), ...items);
    const link = (text, href) => el("a", { href, "data-mj-go": "" }, text);
    const outside = (text, href) => el("a", { href, target: "_blank", rel: "noopener" }, text);
    const copy = el("button", { type: "button" }, "Copy email");
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copy.textContent = "Email copied";
        window.setTimeout(() => (copy.textContent = "Copy email"), 2400);
      } catch {
        window.location.href = "mailto:" + EMAIL;
      }
    });
    const word = el("p", { class: "mj-foot-word", "aria-hidden": "true" }, ..."MANAS JHA".split("").map((letter, i) => {
      const span = el("span", {}, letter === " " ? " " : letter);
      span.style.setProperty("--i", i);
      return span;
    }));
    footer.classList.add("mj-foot");
    footer.replaceChildren(
      el("div", { class: "mj-foot-grid" },
        el("p", { class: "mj-foot-line" }, footer.dataset.line || "Shipping isn't the finish line. Measuring it is."),
        el("nav", { class: "mj-foot-cols", "aria-label": "Footer" },
          column("Explore", link("Work", "/#build"), link("Results", "/#measure"), link("Experience", "/#ship"), link("Skills", "/#tools")),
          column("Elsewhere", ...SITES.filter((site) => site.href !== "/").map((site) => link(site.name, site.href))),
          column("Say hello", outside("GitHub", "https://github.com/mjNotFound-19"), outside("LinkedIn", "https://linkedin.com/in/mjNotFound19"), copy))),
      word,
      el("div", { class: "mj-foot-row" }, el("span", {}, `© ${new Date().getFullYear()} Manas Jha`), el("span", {}, footer.dataset.note || "manasjha.online")));
    // The name's letters rise once the footer comes into view.
    if (reduce || !("IntersectionObserver" in window)) word.classList.add("is-in");
    else {
      const watch = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        word.classList.add("is-in");
        watch.disconnect();
      }, { threshold: 0.2 });
      watch.observe(word);
    }
  }

  // ----- Start lights between pages -----
  const cover = el("div", { class: "mj-cover", "aria-hidden": "true" }, el("div", { class: "mj-gantry" }, ...Array.from({ length: 5 }, () => el("span", {}, el("i"), el("i")))));
  document.body.append(cover);
  const lamps = [...cover.querySelectorAll("span")];
  const LAMP_AT = 300, LAMP_STEP = 110, HOLD = 160, GO = 100;

  // Arriving through the lights: start covered, lamps dark, and lift. Pages can read html[data-mj-arrived] to hold
  // their own entrance until the cover is off.
  let arrived = false;
  try {
    const at = Number(sessionStorage.getItem(KEY));
    sessionStorage.removeItem(KEY);
    arrived = at > 0 && Date.now() - at < 6000;
  } catch {
    /* storage unavailable: a normal load */
  }
  if (arrived && !reduce) {
    document.documentElement.dataset.mjArrived = "1";
    cover.style.transition = "none";
    cover.classList.add("is-on");
    void cover.offsetWidth;
    cover.style.transition = "";
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      cover.classList.add("is-lifting");
      window.setTimeout(() => cover.classList.remove("is-on", "is-lifting"), 950);
    }));
  }

  // Leaving by a site link (dock, footer, or any link a page marks data-mj-go): the cover rises, the five lamps come
  // on, lights out, and then the next page loads. New-tab clicks, same-page anchors and reduced motion go straight.
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[data-mj-go]");
    if (!link || event.defaultPrevented || reduce) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.hash)) return;
    event.preventDefault();
    try { sessionStorage.setItem(KEY, String(Date.now())); } catch { /* the next page just won't lift its cover */ }
    cover.classList.add("is-on");
    lamps.forEach((lamp, i) => window.setTimeout(() => lamp.classList.add("is-on"), LAMP_AT + i * LAMP_STEP));
    const out = LAMP_AT + lamps.length * LAMP_STEP + HOLD;
    window.setTimeout(() => lamps.forEach((lamp) => lamp.classList.remove("is-on")), out);
    window.setTimeout(() => window.location.assign(url.href), out + GO);
  });
  // Back and forward restore pages from memory: never come back to one still under the cover.
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    cover.classList.remove("is-on", "is-lifting");
    lamps.forEach((lamp) => lamp.classList.remove("is-on"));
  });
})();
