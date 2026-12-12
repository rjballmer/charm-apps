import { test } from "node:test";
import assert from "node:assert/strict";
import { createState, validateTransition, applyTransition } from "./state.mjs";

test("new campaign starts at departure with the lamp", () => {
  const s = createState();
  assert.equal(s.beat, "departure");
  assert.ok(s.inventory.includes("the lamp"));
});

test("beats advance forward, never backward", () => {
  const s = applyTransition(createState(), { beat: "stowaway" });
  assert.equal(s.beat, "stowaway");
  assert.equal(validateTransition(s, { beat: "departure" }).ok, false);
  assert.equal(validateTransition(s, { beat: "nowhere" }).ok, false);
});

test("cannot spend what you don't hold; the lamp is canon", () => {
  const s = createState();
  assert.equal(validateTransition(s, { spend: ["fresh water"] }).ok, false);
  assert.equal(validateTransition(s, { spend: ["the lamp"] }).ok, false);
  const s2 = applyTransition(s, { gain: ["fresh water"] });
  const s3 = applyTransition(s2, { spend: ["fresh water"] });
  assert.ok(!s3.inventory.includes("fresh water"));
});

test("dead characters cannot speak", () => {
  const s = createState();
  s.characters.tam.alive = false;
  assert.equal(validateTransition(s, { speaks: ["tam"] }).ok, false);
  assert.equal(validateTransition(s, { speaks: ["mara"] }).ok, true);
});

test("flags, trust, and canon accumulate for delayed consequences", () => {
  let s = createState();
  s = applyTransition(s, {
    flags: { threw_cargo: true },
    trust: { mara: -1 },
    canon: ["The captain threw the secret cargo overboard."],
  });
  assert.equal(s.flags.threw_cargo, true);
  assert.equal(s.characters.mara.trust, -1);
  assert.equal(s.canon.length, 1);
});

test("finished campaigns reject further transitions", () => {
  const s = applyTransition(createState(), { finished: true });
  assert.equal(validateTransition(s, { beat: "choice" }).ok, false);
});
