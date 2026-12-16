// Tests for the skill-proof matching and for the proof data in index.html. Run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseProves, proofFor } from "./proof.js";

const decode = (text) => text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
// Every chip in the skills list, as shown on the page.
const SKILLS = [...html.matchAll(/<div class="skill-group">([\s\S]*?)<\/div>/g)]
  .flatMap((group) => [...group[1].matchAll(/<li>(.*?)<\/li>/g)].map((li) => decode(li[1])));
// Every project card: its id, its name and the skills it lists as proof.
const PROJECTS = [...html.matchAll(/<article class="proj[^"]*"([^>]*)>/g)].map((m) => {
  const attr = (name) => (m[1].match(new RegExp(`${name}="([^"]*)"`)) || [])[1];
  return { id: attr("id"), name: attr("data-name"), proves: parseProves(decode(attr("data-proves") || "")) };
});

test("parseProves splits on semicolons, trims, lowercases and drops blanks", () => {
  assert.deepEqual(parseProves(" Python ; RPS, log loss, Brier score;; Node.js "), ["python", "rps, log loss, brier score", "node.js"]);
  assert.deepEqual(parseProves(undefined), []);
});

test("proofFor matches whole names only, never one name inside another", () => {
  const projects = [{ name: "A", proves: ["pytorch forecasting", "ids + siem"] }, { name: "B", proves: ["python"] }];
  // Regression: the old loose match gave "PyTorch" a dot from "PyTorch Forecasting" and "IDS" from any name holding it.
  assert.deepEqual(proofFor("PyTorch", projects), []);
  assert.deepEqual(proofFor("IDS", projects), []);
  assert.deepEqual(proofFor(" python ", projects).map((p) => p.name), ["B"]);
});

test("the page has skills and projects to check", () => {
  assert.ok(SKILLS.length > 100, `found ${SKILLS.length} skills`);
  assert.ok(PROJECTS.length >= 6, `found ${PROJECTS.length} projects`);
});

test("every skill a project lists as proof is in the skills list, spelled the same", () => {
  const known = new Set(SKILLS.map((s) => s.toLowerCase()));
  const unknown = PROJECTS.flatMap((p) => p.proves.filter((name) => !known.has(name)).map((name) => `${p.name}: ${name}`));
  assert.deepEqual(unknown, []);
});

test("every project that proves a skill has an id, so 'see it highlighted' can jump to it", () => {
  assert.deepEqual(PROJECTS.filter((p) => p.proves.length && !p.id).map((p) => p.name), []);
});

test("skills a project's own text names get their proof", () => {
  // Regression: these had no dot although the project's card says it in so many words.
  const expected = [
    ["Monte Carlo simulation", "Flat Out F1"],
    ["Walk-forward backtesting", "Flat Out F1"],
    ["Leakage testing", "Supply chain forecasting"],
    ["Google Cloud Platform", "Network security analytics"],
    ["Network traffic analysis", "Network security analytics"],
    ["AI coding agents", "DUM-E"],
  ];
  expected.forEach(([skill, project]) => assert.ok(proofFor(skill, PROJECTS).some((p) => p.name === project), `${skill} -> ${project}`));
});
