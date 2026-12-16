// Scroll math for the home page's scroll scenes. Pure functions with no DOM, so main.js stays about wiring and
// this file can be tested on its own with `node --test`.

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const lerp = (from, to, t) => from + (to - from) * t;

// Where `value` sits between `start` and `end`: 0 before, 1 after, linear in between.
export const range = (value, start, end) => clamp((value - start) / (end - start));

// Slow at both ends, so a shape that grows to fill the screen doesn't jolt at either edge.
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// How far a sticky scene has been scrolled: 0 when its section's top reaches the top of the screen, 1 when its
// bottom reaches the bottom. A section no taller than the screen has nothing to scrub, so it reads as done.
export function stickyProgress(top, height, viewport) {
  const travel = height - viewport;
  if (travel <= 0) return top <= 0 ? 1 : 0;
  return clamp(-top / travel);
}

// A shape in the middle of the screen that grows until it fills it, as clip-path inset values. It starts as
// `startW` x `startH` with `startRadius` corners (half the short side makes a capsule) and ends edge to edge.
export function growInset(t, width, height, { startW, startH, startRadius }) {
  const eased = easeInOut(clamp(t));
  const w = lerp(Math.min(startW, width), width, eased);
  const h = lerp(Math.min(startH, height), height, eased);
  return { x: (width - w) / 2, y: (height - h) / 2, radius: lerp(startRadius, 0, eased) };
}

// The curved stack of project frames: a frame above the middle of the screen leans its top edge toward you and
// one below leans its bottom edge, like the inside of a drum. Level, full size, in the middle.
export function drumTilt(centerY, viewport, maxDeg) {
  const offset = clamp((centerY - viewport / 2) / viewport, -1, 1);
  return { rotate: offset * maxDeg, scale: 1 - Math.abs(offset) * 0.05 };
}

// The contact finale, in order: five start lights come on, the box holding them grows to fill the screen, the
// lights go out, then the contact details come up. `g` is the scene's sticky progress, 0 to 1.
export const LAMP_AT = [0.06, 0.12, 0.18, 0.24, 0.3];
export const LIGHTS_OUT_AT = 0.64;
export function finalePhase(g) {
  const out = g >= LIGHTS_OUT_AT;
  return {
    lit: out ? 0 : LAMP_AT.filter((at) => g >= at).length,
    grow: range(g, 0.3, 0.6),
    words: range(g, 0.3, 0.55),
    out,
    fade: range(g, LIGHTS_OUT_AT, 0.74),
    content: range(g, 0.7, 0.84),
  };
}
