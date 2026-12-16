// Checks that every page using the site's shared frame (public/frame/) uses all of it. Run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
// The pages this repo builds that take the frame. f1.h and the DUM-E desk are built elsewhere and checked there.
const FRAMED = ["../bucket-list/index.html"];

test("the frame's files are served from public/frame", () => {
  assert.ok(existsSync(new URL("../public/frame/frame.css", import.meta.url)));
  assert.ok(existsSync(new URL("../public/frame/frame.js", import.meta.url)));
});

test("a framed page loads the stylesheet and the script and has the dock and footer slots", () => {
  for (const page of FRAMED) {
    const html = read(page);
    assert.match(html, /<link rel="stylesheet" href="\/frame\/frame\.css"/, `${page}: stylesheet`);
    assert.match(html, /<script src="\/frame\/frame\.js" defer><\/script>/, `${page}: script`);
    assert.match(html, /<header data-mj-dock data-title="[^"]+"><\/header>/, `${page}: dock slot with a title`);
    assert.match(html, /<footer data-mj-footer[^>]*><\/footer>/, `${page}: footer slot`);
  }
});

test("the frame links every page of the site, and the home page's footer links the same sub-sites", () => {
  const frame = read("../public/frame/frame.js");
  ["/", "/f1/", "/dum-e/", "/bucket-list/"].forEach((href) => assert.ok(frame.includes(`href: "${href}"`), `frame links ${href}`));
  const home = read("../index.html");
  ["/f1/", "/dum-e/", "/bucket-list/"].forEach((href) => assert.ok(home.includes(`href="${href}"`), `home links ${href}`));
});
