import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { isChristmas } from "../domain/christmas.js";
import { tileProps } from "../tile-props.js";
import { aisles, carousel, goods, huts, signs, solidFrames, spruce, statue } from "../domain/christmas-square.js";
import { decorate } from "../bake-christmas.js";
import { roads } from "../road-strips.js";
import { solids, unpackKit, kit } from "../domain/street-kit.js";
import { clearFootprints, footprintBlocked, footprintGrid, publishFootprints } from "../domain/footprints.js";
import { createFootTraffic, prepareWalkers } from "../simulation/foot-traffic.js";
import { marketFolk } from "../simulation/christmas-folk.js";
import { addGarland, addHut, addCarousel, addSpruce, addTreeLights, batch, lightPools } from "../presentation/christmas-models.js";
import { surveyBounds } from "../survey-bounds.js";

const plan = JSON.parse(readFileSync("christmas-plan.json"));
const key = "9327-4742";
const { occupied } = roads(new VectorTile(new PbfReader(readFileSync(`public/tiles/${key}.pbf`))).layers.transportation,
  tileProps(key).lamps, key);
const corners = ({ x, z, c, s, boxes: [{ halfLength, halfDepth }] }) =>
  [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => [i * halfLength, j * halfDepth])).map(([u, w]) => [x + u * c - w * s, z + u * s + w * c]);
const toLane = (x, z, [a, b, u, v]) => {
  const d = Math.hypot(u - a, v - b), t = Math.max(0, Math.min(d, ((x - a) * (u - a) + (z - b) * (v - b)) / d));
  return Math.hypot(a + (t * (u - a)) / d - x, b + (t * (v - b)) / d - z);
};

test("the season runs from late November to Epiphany in Helsinki time", () => {
  for (const [text, on] of [
    ["2026-11-21T21:59:59Z", false], ["2026-11-21T22:00:00Z", true], ["2026-12-25T09:00:00Z", true],
    ["2027-01-06T21:59:59Z", true], ["2027-01-06T22:00:00Z", false], ["2027-06-24T12:00:00Z", false],
  ]) assert.equal(isChristmas(Date.parse(text)), on, text);
  for (let month = 1; month < 10; month++)
    for (let day = 1; day < 29; day++) assert(!isChristmas(Date.UTC(2027, month, day, 12)));
});

test("the market leaves the paths, the monument, roads and other furniture free", () => {
  const frames = solidFrames();
  assert(huts.length > 40 && signs.length === goods.length);
  const file = readFileSync("public/street-kit.bin");
  const { pieces } = unpackKit(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
  const near = pieces.get(key).filter((p) => p.kind !== kit.nameplate);
  for (const frame of frames) {
    for (const [x, z] of corners(frame)) {
      assert(!occupied(x, z, 1), `road at ${x} ${z}`);
      assert(Math.hypot(x - statue.x, z - statue.z) > statue.radius + 1);
      for (const { path } of aisles) assert(toLane(x, z, path) > 1.9, `path at ${x} ${z}`);
    }
    for (const p of near) {
      const [a, b] = solids[p.kind];
      assert(Math.hypot(p.x - frame.x, p.z - frame.z) > Math.hypot(a, b) + Math.max(frame.boxes[0].halfLength, frame.boxes[0].halfDepth));
    }
  }
  // No two pieces share ground.
  for (const [i, a] of frames.entries())
    for (const b of frames.slice(i + 1))
      for (const [x, z] of corners(a)) {
        const u = (x - b.x) * b.c + (z - b.z) * b.s, w = (z - b.z) * b.c - (x - b.x) * b.s, box = b.boxes[0];
        assert(Math.abs(u) > box.halfLength || Math.abs(w) > box.halfDepth, `${a.x} ${a.z} meets ${b.x} ${b.z}`);
      }
});

test("strollers walk between the huts and never through them", (t) => {
  t.after(() => publishFootprints("christmas", null));
  const grid = footprintGrid();
  for (const frame of solidFrames()) grid.add({ ...frame, y: 0 });
  publishFootprints("christmas", grid.near);
  const traffic = createFootTraffic(), entry = { key: "christmas", x: 0, y: 0 };
  const group = marketFolk(prepareWalkers, entry, { huts, carousel, spruce });
  traffic.walkers(entry, [], group);
  const moving = group.people.filter((p) => !p.locked).length;
  assert(moving > 15 && group.people.length - moving > 60 && group.people.length < 260);
  for (let time = 0; time < 40; time += 0.25) {
    const actors = traffic.sample(730, 533, 200, time, false, 1);
    clearFootprints(actors);
    for (const p of actors) if (!p.locked) assert(!footprintBlocked(p.px, p.pz, 0.1), `${p.px} ${p.pz}`);
  }
  traffic.walkers(entry, null);
  assert.equal(traffic.sample(730, 533, 200, 41, false, 1).length, 0);
});

test("the committed plan is what the bake makes", () => assert.deepEqual(JSON.parse(JSON.stringify(decorate())), plan));

test("garlands hang from walls, clear of trams and their wires", () => {
  const grand = plan.garlands.filter((g) => g[4]);
  assert(grand.length > 15 && plan.garlands.length > grand.length);
  // Aleksanterinkatu is lit from Senate Square to Mannerheimintie.
  const middles = grand.map((g) => (g[0] + g[2]) / 2);
  assert(Math.min(...middles) < 175 && Math.max(...middles) > 625);
  for (const [i, g] of plan.garlands.entries()) {
    const b = batch();
    addGarland(b, g, 0, i);
    const { position, bulbs } = b.done();
    let low = Infinity;
    for (const list of [position, bulbs]) for (let k = 1; k < list.length; k += 3) low = Math.min(low, list[k]);
    assert(low > (g[4] ? 6.6 : 5.4), `${low} m over the street at ${g}`);
  }
});

test("models are finite and stay within their triangle budget", () => {
  const b = batch(), later = [];
  huts.forEach((row, i) => later.push(addHut(b, row, 2, i)));
  later.push(addSpruce(b, 0, 0, 0, spruce.height, 4.5));
  addCarousel(b, 0, 0, 0);
  for (const row of plan.trees) addTreeLights(b, row, 0);
  b.detail();
  for (const task of later) task();
  const { position, bulbs, index, coarse } = b.done();
  for (const list of [position, bulbs]) assert(list.every(Number.isFinite));
  assert(coarse / 3 < 35000 && index.length / 3 < 85000);
});

test("light on the ground is brightest under its source and ends in darkness", () => {
  const { position, light, index } = lightPools([[0, 0, 12, 0.9], [4, 0, 12, 0.9]], (x) => x);
  assert(light.every((v) => v >= 0 && v <= 1) && index.every((i) => i < light.length));
  for (let i = 0; i < light.length; i++) {
    const x = position[3 * i], z = position[3 * i + 2];
    assert.equal(position[3 * i + 1], x);
    if (Math.hypot(x, z) > 16.1) assert.equal(light[i], 0);
    if (Math.hypot(x, z) < 2) assert(light[i] > 0.9);
  }
});

test("neighbours on the lit ground follow each other in the list", () => {
  // Two streets, their lamps named in turns.
  const pools = Array.from({ length: 40 }, (_, i) => [i % 2 * 900, i * 12, 9, 0.4]);
  const { position, index } = lightPools(pools, () => 0), boxes = surveyBounds(position, 3, index);
  const wide = Array.from({ length: boxes.length / 6 }, (_, i) => Math.max(boxes[6 * i + 3] - boxes[6 * i], boxes[6 * i + 5] - boxes[6 * i + 2]));
  assert(wide.filter((w) => w > 80).length <= 4, String(wide.map(Math.round)));
});

test("light on the ground in large cells keeps its strength with far fewer triangles", () => {
  const pools = [[0, 0, 15, 0.46], [40, 12, 9, 0.34], [90, 5, 5.2, 0.5]];
  const sum = ({ light }, area) => light.reduce((a, b) => a + b, 0) * area;
  const fine = lightPools(pools, () => 0), wide = lightPools(pools, () => 0, { twice: true });
  assert(wide.index.length < 0.6 * fine.index.length);
  assert(Math.abs(sum(wide, 49) / sum(fine, 12.25) - 1) < 0.01);
});

test("growing a batch preserves all vertex streams, detail ranges and local indices", () => {
  const b = batch(), shape = {
    points: Float32Array.from([1, 2, 3, 0, 1, 0, .5, .25, 2, 4, .25, .75]),
    corners: [0, 0, 0],
  };
  for (let i = 0; i < 250; i++) {
    if (i === 50) b.small();
    if (i === 100) b.detail();
    b.stamp(shape, i, 0, 0, { glow: .5, spin: 1, bob: -1 });
  }
  const made = b.done();
  assert.equal(made.large, 150);
  assert.equal(made.coarse, 300);
  assert.equal(made.index.length, 750);
  for (let i = 0; i < 250; i++) {
    for (const [field, values] of Object.entries({
      position: [1 + i, 2, 3], facing: [0, 126, 0, 63], pigment: [127, 63, 255, 4],
      st: [.25, .75], motion: [127, -127], index: [i, i, i],
    })) assert.deepEqual([...made[field].subarray(i * values.length, (i + 1) * values.length)], values);
  }
});
