import { props } from "../domain/street-life.js";
import test from "node:test";
import assert from "node:assert/strict";
import { Euler, Vector3 } from "three";
import { ferryLayout as layout } from "../domain/ferry.js";
import { createDeckCompany, deckLevel, staysAboard } from "../simulation/deck-company.js";
import { ferryPose } from "../simulation/ferry-motion.js";

const boat = { id: "60-4", mode: "ferry", x: 2210, z: 2480, angle: 137 }, eye = { x: 2200, z: 2500 };
const at = (time, mild, wet, vehicles = [boat]) => createDeckCompany(layout, 0.025)(vehicles, eye, time, mild, wet).filter((p) => staysAboard(p, () => true));

test("people on deck stand and sit where the hull is, however it rolls", () => {
  for (const time of [0, 1.7, 33]) {
    const { level, slope, bank } = ferryPose(boat, time);
    const turn = new Euler(slope, (-boat.angle * Math.PI) / 180, bank, "YXZ");
    const people = at(time, 1);
    assert(people.length > 15);
    for (const p of people) {
      const place = new Vector3(p.place.x, p.place.y, p.place.z).applyEuler(turn);
      assert(Math.hypot(p.px - boat.x - place.x, p.pz - boat.z - place.z, p.y - level - 0.025 - place.y) < 1e-9);
      // They look out over the rail and along their bench, not into it.
      if (!p.place.seated) {
        const out = new Vector3(Math.sin(p.place.facing), 0, Math.cos(p.place.facing));
        assert(out.x * p.place.x > 1 || out.z * p.place.z > 1);
      }
    }
  }
});

test("everybody keeps clear of rail, benches and one another", () => {
  for (const [i, p] of layout.company.entries()) {
    assert(Math.abs(p.x) < layout.deck.sideRail - 0.3 && Math.abs(p.z) < layout.deck.endRail - 0.3);
    if (!p.seated && Math.abs(p.facing) !== 0 && p.facing !== Math.PI)
      assert(Math.abs(p.x) > layout.seating.bankOffset + layout.seating.backWidth / 2 + 0.2);
    for (const q of layout.company.slice(0, i)) assert(Math.hypot(p.x - q.x, p.z - q.z) > 0.55, `${i}`);
  }
});

test("a mild day fills the deck, winter and rain empty it, and nobody is swapped", () => {
  const summer = at(5, 1), winter = at(5, 0.15), rain = at(5, 1, 1);
  assert(winter.length > 0 && winter.length < summer.length / 2, `${winter.length} of ${summer.length}`);
  assert(rain.length < summer.length);
  const places = new Set(summer.map((p) => p.place));
  assert(winter.every((p) => places.has(p.place)));
  assert(deckLevel({ seated: true }, 0.15) < deckLevel({ seated: false }, 0.15), "standing is warmer than sitting");
  assert.equal(at(5, 1, 0, [{ ...boat, x: 9000 }, { ...boat, mode: "tram" }]).length, 0);
});

test("nobody vanishes from a deck in view when rain begins", () => {
  const aboard = createDeckCompany(layout), here = (wet, hidden) =>
    aboard([boat], eye, 5, 1, wet).filter((p) => staysAboard(p, () => hidden)).length;
  const dry = here(0, false);
  assert.equal(here(1, false), dry);
  assert(here(1, true) < dry);
});

test("the elbow of a raised hand stays outside the chest", () => {
  // The reach of pedestrian-shader.js: shoulder, hand and the side the elbow falls to.
  const raised = createDeckCompany(layout)([boat], eye, 5, 1).filter((p) => p.grip);
  assert(raised.some((p) => p.prop === props.phone) && raised.some((p) => p.prop !== props.phone));
  for (const { grip: [hold, x, y, z] } of raised) {
    const side = Math.sign(hold), reach = [x - side * 0.19, y - 1.42, z], d = Math.hypot(...reach);
    const along = (reach[0] * side * 0.3 - reach[2]) / d;
    assert(side * (side * 0.3 - (along * reach[0]) / d) > 0.05);
  }
});

test("in rain some let go of the rail to hold an umbrella, and take it again when dry", () => {
  const aboard = createDeckCompany(layout), standing = (wet) => aboard([boat], eye, 5, 1, wet).filter((p) => !p.seated);
  const free = (list) => list.filter((p) => !p.locked && !p.grip).length;
  assert.equal(free(standing(0)), 0);
  const before = standing(0).filter((p) => p.grip).length;
  const wet = standing(0.9);
  assert(free(wet) > 8 && free(wet) < wet.length);
  // umbrellas.mjs draws the same number. Whoever lets go gets one.
  for (const p of wet) assert.equal(!p.locked, (p.attendance * 73.37) % 1 < 0.7);
  assert.equal(standing(0).filter((p) => p.grip).length, before);
});
