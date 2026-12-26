import assert from "node:assert/strict";
import test from "node:test";
import { nearInsides } from "../domain/near-insides.js";

const stage = () => {
  let time = 0;
  const said = [], held = nearInsides(["bus", "tram"], { fetch: (mode) => said.push("+" + mode), release: (mode) => said.push("-" + mode), now: () => time });
  // One picture with a tram that far away.
  const picture = (at, away, { height = 2, selected } = {}) => { time = at; said.length = 0; if (away !== undefined) held.met({ mode: "tram", x: away, z: 0 }, away ** 2, height); held.settle(selected); return said.filter((word) => word.endsWith("tram")).join(" "); };
  return { held, picture };
};

test("an inside comes well before it is drawn and goes when its kind has been away for a while", () => {
  const { picture } = stage();
  assert.equal(picture(0, 200), "+tram");
  assert.equal(picture(20000, 400), "", "it stays for a moment");
  assert.equal(picture(31000, 400), "-tram");
  assert.equal(picture(32000, 100, { height: 900 }), "-tram", "far below the eye");
  assert.equal(picture(33000, 100), "+tram");
});
test("a chosen kind, the ride on offer and the goal of a flight count as well", () => {
  const { held, picture } = stage();
  assert.equal(picture(40000, undefined, { selected: "tram" }), "+tram");
  assert.equal(picture(80000), "-tram");
  held.expect("tram");
  assert.equal(picture(90000), "", "the map offers one");
  held.heads({ x: 5000, y: 20, z: 0 });
  assert.equal(picture(91000, 5100), "+tram");
  assert.equal(picture(96000, 5100), "", "the flight is over");
});
