// What the Flat Out F1 card shows, worked out from f1.h's site.json. Pure (no DOM, no fetch), so main.js only
// fetches and draws, and this file can be tested on its own with `node --test`.

// Grey for a team the file has no colour for.
const NO_TEAM_COLOR = "#9aa3b0";

// The card's line, an optional link to f1.h, and up to five win-chance bars, most likely winner first.
// f1.h sets `next` to null between a race and the next race's forecast, the whole off-season included, so that is
// a normal state with its own line. A file it can't read throws, and the caller shows its couldn't-reach line.
export function f1Card(data) {
  const next = data?.next;
  if (next === null) {
    const title = data.last?.title;
    return {
      text: (title ? `The ${title} is over.` : "No race forecast right now.") + " The next race's forecast shows here once f1.h makes it.",
      link: "Open f1.h",
      rows: [],
    };
  }
  if (!next?.meta || !Array.isArray(next.drivers) || !next.drivers.length) throw new Error("site.json has no forecast to show");
  const meta = next.meta;
  const top = [...next.drivers].sort((a, b) => b.win - a.win).slice(0, 5);
  const best = top[0].win;
  return {
    text: `Live from f1.h · Round ${meta.round}, ${meta.event} · ${meta.n_sims.toLocaleString("en-US")} races simulated`,
    link: null,
    rows: top.map((driver) => ({
      driver: driver.Driver,
      color: data.team_colors?.[driver.Team] ?? NO_TEAM_COLOR,
      width: (driver.win / best).toFixed(3),
      pct: (driver.win * 100).toFixed(1) + "%",
      title: `${driver.Driver} (${driver.Team}): ${(driver.win * 100).toFixed(1)}% chance to win`,
    })),
  };
}
