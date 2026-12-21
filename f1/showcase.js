// The Teams showcase's layout maths: where each car sits on the arc and how long a turn takes. No DOM here, so it can
// be unit-tested (web/tests/showcase.test.mjs). The cars stand on a ring seen from the front: ring offset 0 is the
// chosen car in the middle, ±1, ±2 and ±3 are its neighbours further back, and the rest of the ring is out of sight.

// the angle between neighbours on the ring
const SLOT = Math.PI / 6;
// cars further out than this many slots are hidden behind the ring
export const SHOWN = 3.5;

// any whole number into 0..n-1, so the arc can keep turning the same way past the last team
export const wrap = (i, n) => ((i % n) + n) % n;

// signed distance from ring position `pos` (fractional while the arc turns) to car i, the shorter way round:
// -n/2 < d <= n/2
export function ringOffset(i, pos, n) {
  let d = (i - pos) % n;
  if (d > n / 2) d -= n;
  else if (d <= -n / 2) d += n;
  return d === 0 ? 0 : d;              // never -0 (a whole number of turns behind)
}

// whole steps from car `from` to car `to`, the shorter way round: the next car after the last one is one step on,
// not the whole way back round
export const shortestStep = (from, to, n) => ringOffset(to, from, n);

// where a car at ring offset d sits, for any d:
//   x, y: offset from the middle of the stage as fractions of its width and height (y < 0 is higher: further back)
//   scale: size against a direct neighbour's; the car in the middle is drawn `focus` times bigger
//   tilt: degrees, banking along the curve; opacity; z: stacking order, nearer cars in front
// spread: how far out the neighbours sit (wider on phones, where they peek in from the screen edges)
export function arcPose(d, { spread = 0.5, focus = 1.6 } = {}) {
  const ad = Math.abs(d), side = Math.sign(d);
  const a = Math.min(ad * SLOT, Math.PI / 2);          // past the side of the ring a car stays at the edge
  const depth = Math.max(0, Math.cos(Math.min(ad * SLOT, Math.PI)));
  return {
    x: side * spread * Math.pow(Math.sin(a), 0.45),
    y: 0.16 * (Math.cos(a) - 1),
    scale: (0.6 + 0.4 * depth) * (1 + (focus - 1) * Math.max(0, 1 - ad)),
    tilt: -side * Math.min(ad, 2.5) * 4,
    opacity: ad >= SHOWN ? 0 : Math.max(0, Math.min(1, 1.35 - 0.38 * ad)),
    z: Math.round(10 - ad * 2),
  };
}

// seconds for a turn of `steps` slots: one step is quick, a jump across the ring takes a little longer, never over 1.1 s
export const turnTime = (steps) => Math.min(1.1, 0.45 + 0.12 * Math.abs(steps));

// ease in and out (cubic)
export const easeInOut = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
