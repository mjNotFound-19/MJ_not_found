// Tests for the home page's scroll math. Run with `npm test` (node's built-in runner, no extra packages).
import { test } from "node:test";
import assert from "node:assert/strict";
import { clamp, range, easeInOut, stickyProgress, growInset, drumTilt, finalePhase, LAMP_AT, LIGHTS_OUT_AT } from "./scenes.js";

const close = (actual, expected, label) => assert.ok(Math.abs(actual - expected) < 1e-9, `${label}: ${actual} != ${expected}`);

test("clamp and range stay between 0 and 1", () => {
  assert.equal(clamp(-2), 0);
  assert.equal(clamp(5), 1);
  assert.equal(range(50, 0, 100), 0.5);
  assert.equal(range(-10, 0, 100), 0);
  assert.equal(range(500, 0, 100), 1);
});

test("easeInOut starts at 0, passes the middle at 0.5 and lands on 1", () => {
  assert.equal(easeInOut(0), 0);
  assert.equal(easeInOut(0.5), 0.5);
  assert.equal(easeInOut(1), 1);
});

test("stickyProgress runs from the section's top at the screen top to its bottom at the screen bottom", () => {
  // A 3000px section on a 1000px screen has 2000px to scrub.
  assert.equal(stickyProgress(0, 3000, 1000), 0);
  assert.equal(stickyProgress(-1000, 3000, 1000), 0.5);
  assert.equal(stickyProgress(-2000, 3000, 1000), 1);
  assert.equal(stickyProgress(400, 3000, 1000), 0, "not reached yet");
  assert.equal(stickyProgress(-9000, 3000, 1000), 1, "scrolled past");
});

test("stickyProgress treats a section no taller than the screen as done once it reaches the top, never NaN", () => {
  assert.equal(stickyProgress(0, 800, 1000), 1);
  assert.equal(stickyProgress(10, 1000, 1000), 0);
});

test("growInset starts as the given capsule, centred, and ends edge to edge with square corners", () => {
  const shape = { startW: 380, startH: 600, startRadius: 190 };
  const start = growInset(0, 1440, 900, shape);
  close(start.x, (1440 - 380) / 2, "start x");
  close(start.y, (900 - 600) / 2, "start y");
  close(start.radius, 190, "start radius");
  assert.deepEqual(growInset(1, 1440, 900, shape), { x: 0, y: 0, radius: 0 });
});

test("growInset never starts wider than the screen on a phone", () => {
  const { x } = growInset(0, 320, 640, { startW: 380, startH: 400, startRadius: 160 });
  assert.ok(x >= 0, `x was ${x}`);
});

test("drumTilt is level in the middle, leans the top edge in above it and the bottom edge in below it", () => {
  assert.deepEqual(drumTilt(500, 1000, 14), { rotate: 0, scale: 1 });
  const above = drumTilt(0, 1000, 14);
  const below = drumTilt(1000, 1000, 14);
  assert.equal(above.rotate, -7);
  assert.equal(below.rotate, 7);
  assert.ok(above.scale < 1 && below.scale < 1);
});

test("drumTilt never leans further than its maximum, however far off screen the frame is", () => {
  assert.equal(drumTilt(-50000, 1000, 14).rotate, -14);
  assert.equal(drumTilt(50000, 1000, 14).rotate, 14);
});

test("finalePhase lights the five lamps one at a time, in order", () => {
  assert.equal(finalePhase(0).lit, 0);
  LAMP_AT.forEach((at, i) => {
    assert.equal(finalePhase(at - 0.001).lit, i, `just before lamp ${i + 1}`);
    assert.equal(finalePhase(at).lit, i + 1, `lamp ${i + 1}`);
  });
});

test("finalePhase puts every light out at lights out, before the contact details show", () => {
  assert.equal(finalePhase(LIGHTS_OUT_AT - 0.001).lit, 5);
  const out = finalePhase(LIGHTS_OUT_AT);
  assert.equal(out.lit, 0);
  assert.equal(out.out, true);
  assert.equal(finalePhase(LIGHTS_OUT_AT).content, 0, "details wait until after lights out");
  assert.equal(finalePhase(1).content, 1);
});

test("finalePhase only grows the box once all five lamps are lit", () => {
  assert.equal(finalePhase(LAMP_AT[4] - 0.001).grow, 0);
  assert.equal(finalePhase(0.6).grow, 1);
});
