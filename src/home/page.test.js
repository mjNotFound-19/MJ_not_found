// Static checks on the home page's stylesheet (index.html). Run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Classes that theme-init.js and main.js put on <html>. A rule whose whole selector is one of them styles the root
// element itself: a bare `.boot { display: none }` once hid the entire page while the intro played.
const ROOT_CLASSES = ["js", "motion", "boot", "scenes", "is-in", "theme-vt"];

const pageCss = () => {
  const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
  return html.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/\/\*[\s\S]*?\*\//g, "");
};
const selectorsOf = (css) => [...css.matchAll(/([^{}]+)\{/g)].flatMap((m) => m[1].split(",")).map((s) => s.trim());

test("no style rule targets a class that sits on <html> on its own", () => {
  // Regression: the intro overlay shared the html.boot class name, so `.boot { display: none }` matched <html>.
  const bare = selectorsOf(pageCss()).filter((selector) => ROOT_CLASSES.some((name) => selector === "." + name));
  assert.deepEqual(bare, []);
});

test("the intro overlay has its own class and its lift-out rule outranks its base rule", () => {
  const css = pageCss();
  assert.match(css, /html\.boot \.boot-screen \{/);
  // The lift must be at least as specific as the base rule, or the overlay vanishes instead of wiping up.
  assert.match(css, /html\.boot \.boot-screen\.is-out \{ clip-path: inset\(0 0 100% 0\); \}/);
});
