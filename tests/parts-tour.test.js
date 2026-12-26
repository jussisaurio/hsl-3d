// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { assign, kindOf, middle, row, table, turnOver } from "../presentation/parts-tour.js";
import { cityLine, countCity, trials } from "../gpu/city-counts.js";
import { cityTwice } from "../presentation/city-twice.js";

test("One stop of the system does not decide", () => {
  assert.equal(middle([10, 10, 10, 10, 10, 10, 10, 10, 10, 900]), 10);
  assert.equal(middle([10, 20]), 15);
  assert.ok(Number.isNaN(middle([])));
});

test("A time of the card goes to the picture that it was sent with, all submits of it together", () => {
  const pictures = assign([{ at: 100 }, { at: 117 }], [
    { ms: 3, passes: { city: { own: 3 } }, sent: 105 }, { ms: 1, passes: { screen: { own: 1 } }, sent: 116 },
    { ms: 5, passes: { city: { own: 5 } }, sent: 118 }, { ms: 9, passes: {}, sent: 90 },
  ]);
  assert.deepEqual(pictures.map(({ card }) => card), [4, 5]);
  assert.deepEqual(pictures[0].passes, { city: 3, screen: 1 });
});

const picture = (without, card, gap, fresh = false) => ({ without, card, gap, fresh, done: 5, script: 2, calls: 100, draws: 40, bytes: 1048576, passes: { city: card } });
test("A part is compared with the city around it, without the first picture after a change", () => {
  const walls = row("walls", [picture(false, 30, 40), picture(true, 99, 99, true), picture(true, 12, 20), picture(true, 14, 24), picture(false, 34, 44)], false);
  assert.deepEqual([walls.whole.card, walls.left.card, walls.spared, walls.gain], [32, 13, 19, 20]);
  assert.deepEqual(walls.costs, { city: 32 });
});

test("The table shows the dearest first, marks chance and fits a phone", () => {
  const rows = [["nothing", 30], ["masts", 29], ["walls", 12], ["nothing again", 32]].map(([name, card]) => row(name, [picture(false, 30, 40), picture(true, card, 40)], false));
  const lines = table("DRAGGED", rows);
  assert.match(lines[2], /^walls +18\.0 +\? +30\.0 .*\d$/);
  assert.match(lines[3], /^masts +~ .*\d$/);
  assert.match(lines[6], /seemed to bring, 2\.0 ms on the card/);
  // 402 points, 11 px letters that take 0.6 of it. The panel takes 94 % of them, less its edges.
  for (const line of lines.slice(1, 6)) assert(line.length * 6.6 < 402 * 0.94 - 20, line.length + ": " + line);
});

test("Things without a name are known by their attributes", () => {
  const kind = (attributes, object = {}) => kindOf(object, { attributes: Object.fromEntries(attributes.map((name) => [name, {}])) });
  assert.equal(kind(["position", "normal", "uv", "finish"]), "landmarks");
  assert.equal(kind(["position", "uv", "normal", "wall"]), "walls");
  assert.equal(kind(["position", "normal", "slot"]), "roofs, doors");
  assert.equal(kind(["position", "lane"]), "city lines");
  assert.equal(kind(["position", "role", "anchor"]), "masts");
  assert.equal(kind(["position", "coat"]), "vehicles");
  assert.equal(kind(["position"], { parent: { isLOD: true } }), "trees");
  assert.equal(kind(["position", "corner"], { name: "Cars 3" }), "vehicles");
  assert.equal(kind(["uv", "position"]), "ground, rest");
});

test("Turns that differ among themselves make a part doubtful", () => {
  const seen = (cards) => row("masts", cards.map(([turn, without, card]) => ({ ...picture(without, card, 40), turn })), false);
  assert.equal(seen([[0, false, 30], [1, true, 20], [2, true, 20], [3, false, 30]]).doubt, 0);
  const wild = seen([[0, false, 30], [1, true, 40], [2, true, 4], [3, false, 32]]);
  assert(wild.doubt > wild.spared, "9 ms saved, but one turn took 40 and the other 4");
});

test("A turn lasts until it has enough pictures, but not for ever", () => {
  assert.equal(turnOver(100, 9, 170), false);
  assert.equal(turnOver(170, 4, 170), true);
  assert.equal(turnOver(300, 2, 170), false);
  assert.equal(turnOver(500, 1, 170), true);
});

test("The report counts the triangles of the city alone", () => {
  const context = { counts: {} }, shape = (more) => ({ w: 353, h: 628, samples: 4, formats: ["rgba8unorm"], depthFormat: "depth32float", ...more });
  countCity(context);
  context.passed(shape({ draws: [{ ranges: [0, 300, 900, 30], instances: 2 }, { ranges: [0, 7], instances: 1, points: true }] }));
  context.passed(shape({ w: 1728, h: 384, draws: [{ ranges: [0, 6], instances: 1 }] }));
  assert.deepEqual([context.counts.cityDraws, context.counts.cityTriangles], [2, 234]);
  assert.equal(cityLine(220, 1234567.4), "the city pass: 220 draws, 1,234,567 triangles");
});

test("A trial changes the pass that draws the city, after it was counted", () => {
  const context = { counts: {} }, city = () => ({ w: 353, h: 628, samples: 4, formats: ["rgba8unorm"], depthFormat: "depth32float", draws: [{ ranges: [6, 300], instances: 1, cut: null }] });
  countCity(context);
  const tried = (name, pass = city()) => { context.trial = trials[name]; context.passed(pass); return pass; };
  assert.deepEqual(tried("quarter").draws[0].ranges, [6, 75]);
  assert.deepEqual(tried("pixel").draws[0].cut, [176, 314, 1, 1]);
  assert.equal(tried("twice").again, 2);
  assert.equal(context.counts.cityTriangles, 300);
  assert.equal(tried("twice", { ...city(), w: 1728, h: 384 }).again, undefined, "the clouds are no city");
});

test("The city is drawn twice by turns, and the report says how much longer that takes", () => {
  let sent = [], clock = false, now = 0, extra = 0;
  const context = { clock: (on) => clock = on, cardTimes: () => sent.splice(0) }, own = cityTwice(context, () => now);
  for (; now < 40000; now += 20) {
    // The map rests for a while.
    const pass = { again: 1, draws: Array(now > 5000 && now < 9000 ? 7 : 120).fill({}) };
    own.picture(now, true);
    context.trial(pass);
    extra += pass.again - 1;
    if (pass.draws.length < 40) assert.equal(pass.again, 1);
    // The city goes alone, the rest of the picture in a second part. The end of the city is not to be trusted.
    const long = pass.draws.length < 40 ? 1 : 10 * pass.again;
    if (clock) sent.push({ sent: now + 1, done: long, from: now, to: now + 1, passes: { "city, 353x628": { own: 1, times: pass.again } } }, { sent: now + 2, done: long + 3, from: now + 1, to: now + long, passes: { "effects, 353x628": { own: 1, times: 1 } } });
  }
  assert.equal(clock, false);
  assert.ok(extra >= 16 && extra % 8 === 0, "whole rounds: " + extra);
  assert.match(own.line(), /takes the card 10\.0 ms, with the city drawn twice 20\.0, 2\.00 times as long\. It is finished after 14 and 24 ms .* asked for 50 a second/);
});
