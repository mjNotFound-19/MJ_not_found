// Tests for what the Flat Out F1 card shows from f1.h's site.json. Run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { f1Card } from "./f1.js";

// Shaped like f1.h's site.json, cut down to the fields the card reads.
const TEAM_COLORS = { McLaren: "#F47600", Mercedes: "#00D7B6", Ferrari: "#ED1131" };
// A race with a forecast: six drivers out of order, so one drops off the top five, and Audi has no colour in the file.
const UPCOMING = {
  season: 2027,
  next: {
    meta: { round: 1, event: "Australian Grand Prix", n_sims: 4000000 },
    drivers: [
      { Driver: "LEC", Team: "Ferrari", win: 0.1 },
      { Driver: "NOR", Team: "McLaren", win: 0.4 },
      { Driver: "RUS", Team: "Mercedes", win: 0.01 },
      { Driver: "PIA", Team: "McLaren", win: 0.2 },
      { Driver: "HUL", Team: "Audi", win: 0.05 },
      { Driver: "ANT", Team: "Mercedes", win: 0.24 },
    ],
  },
  team_colors: TEAM_COLORS,
};
// Between a race and the next forecast, the whole off-season included: f1.h sets next to null and keeps the race
// that just finished in last.
const BETWEEN_RACES = { season: 2026, next: null, last: { year: 2026, round: 23, title: "Abu Dhabi Grand Prix", results: [] }, team_colors: TEAM_COLORS };

test("an upcoming race shows its five likeliest winners, best first, with bars sized against the favourite", () => {
  const card = f1Card(UPCOMING);
  assert.equal(card.text, "Live from f1.h · Round 1, Australian Grand Prix · 4,000,000 races simulated");
  assert.equal(card.link, null);
  assert.deepEqual(card.rows.map((row) => row.driver), ["NOR", "ANT", "PIA", "LEC", "HUL"]);
  assert.deepEqual(card.rows[0], { driver: "NOR", color: "#F47600", width: "1.000", pct: "40.0%", title: "NOR (McLaren): 40.0% chance to win" });
  assert.deepEqual(card.rows[4], { driver: "HUL", color: "#9aa3b0", width: "0.125", pct: "5.0%", title: "HUL (Audi): 5.0% chance to win" });
});

test("no next race reads as a race that's over, with a link to f1.h, instead of failing", () => {
  // Regression: next: null used to throw, so the card said it couldn't reach f1.h although the file loaded fine.
  assert.deepEqual(f1Card(BETWEEN_RACES), {
    text: "The Abu Dhabi Grand Prix is over. The next race's forecast shows here once f1.h makes it.",
    link: "Open f1.h",
    rows: [],
  });
  assert.equal(f1Card({ next: null }).text, "No race forecast right now. The next race's forecast shows here once f1.h makes it.");
});

test("a file with no forecast to read throws, so the card shows its couldn't-reach line", () => {
  const unreadable = [
    ["no file at all", null],
    ["no next key", { season: 2026, races: [] }],
    ["next without meta or drivers", { next: {} }],
    ["next with no drivers", { next: { meta: UPCOMING.next.meta, drivers: [] } }],
  ];
  unreadable.forEach(([label, data]) => assert.throws(() => f1Card(data), label));
});
