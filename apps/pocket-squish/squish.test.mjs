// Unit tests for Pocket Squish pure physics.
// Run: node --test apps/pocket-squish/squish.test.mjs
// Logic is extracted from index.html so the shipped single file is what gets tested.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const afterStart = html.split("/* LOGIC START")[1];
const logic = afterStart.slice(afterStart.indexOf("*/") + 2).split("/* LOGIC END */")[0];
const { createSquish, step, press, drag, release, jiggle, setTilt, cycleFlavor, radiusAt, FLAVORS, HOME } =
  new Function(logic + "\nreturn { createSquish, step, press, drag, release, jiggle, setTilt, cycleFlavor, radiusAt, FLAVORS, HOME };")();

const settle = (s, seconds = 3) => {
  for (let t = 0; t < seconds; t += 1 / 60) step(s, 1 / 60);
  return s;
};

test("starts round, centered, calm", () => {
  const s = createSquish();
  assert.equal(s.x, HOME.x);
  assert.equal(s.squash, 1);
  assert.equal(s.pressed, false);
});

test("press dents deeper near the center than at the edge", () => {
  const center = press(createSquish(), HOME.x, HOME.y);
  const edge = press(createSquish(), HOME.x + 150, HOME.y);
  assert.ok(center.dent > edge.dent);
  assert.ok(edge.dent >= 0.25);
});

test("held press squashes the blob, release springs it back round", () => {
  const s = press(createSquish(), HOME.x, HOME.y);
  settle(s, 0.6);
  assert.ok(s.squash < 0.85, `squash ${s.squash} should be pressed flat`);
  const depth = release(s);
  assert.ok(depth > 0.9);
  settle(s, 3);
  assert.ok(Math.abs(s.squash - 1) < 0.01, `squash ${s.squash} should settle round`);
});

test("drag stretches the center toward the finger, release returns home", () => {
  const s = press(createSquish(), HOME.x, HOME.y);
  drag(s, HOME.x + 140, HOME.y);
  settle(s, 0.8);
  assert.ok(s.x > HOME.x + 25, `center ${s.x} should stretch right`);
  release(s);
  settle(s, 3);
  assert.ok(Math.abs(s.x - HOME.x) < 1.5);
  assert.ok(Math.abs(s.y - HOME.y) < 1.5);
});

test("wobble decays to calm after a jiggle", () => {
  const s = jiggle(createSquish(), 1.2);
  settle(s, 0.25);
  const early = Math.abs(s.wobble) + Math.abs(s.wobbleV);
  settle(s, 3);
  const late = Math.abs(s.wobble) + Math.abs(s.wobbleV);
  assert.ok(late < early * 0.05, `wobble should decay (${early} -> ${late})`);
});

test("release with no press is a no-op", () => {
  const s = createSquish();
  assert.equal(release(s), 0);
  assert.equal(s.wobbleV, 0);
});

test("tilt shifts home gently and clamps", () => {
  const s = setTilt(createSquish(), 5, -5);
  assert.equal(s.homeX, HOME.x + 26);
  assert.equal(s.homeY, HOME.y - 26);
  settle(s, 3);
  assert.ok(Math.abs(s.x - s.homeX) < 1.5);
});

test("flavor cycles through all five and wraps", () => {
  const s = createSquish(0);
  const seen = [s.flavor];
  for (let i = 0; i < FLAVORS.length; i++) seen.push(cycleFlavor(s).flavor);
  assert.deepEqual(seen, [0, 1, 2, 3, 4, 0]);
  assert.equal(cycleFlavor(createSquish(0), -1).flavor, FLAVORS.length - 1);
});

test("dent reduces radius at the finger angle only", () => {
  const s = press(createSquish(), HOME.x + 60, HOME.y);
  const atFinger = radiusAt(s, 0, 0);
  const opposite = radiusAt(s, Math.PI, 0);
  assert.ok(atFinger < opposite - 10, `dent ${atFinger} vs opposite ${opposite}`);
});
