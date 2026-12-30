import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { arms, axis, concourse, crown, floorAt, inside as hall, nave, porches, recess, sunHeights, sunTurns, toLocal, toWorld, well } from "../domain/great-hall.js";
import { indoorCeiling as hallCeiling, indoorFloor as hallFloor, peopleIndoors as hallPeople } from "../domain/indoors.js";
import { doorstep, farLight, hallPlace, onceOpen, openHall, towardsHall } from "../domain/hall-door.js";
import { hallMeshes, hallParts } from "../great-hall-meshes.js";
import { boardRows } from "../great-hall-board.js";
import { createHallFolk, ways } from "../simulation/hall-folk.js";
import { placeLink } from "../application/place-link.js";
import { preset } from "../places.js";
import { slideEye } from "../domain/camera.js";
import { litSource } from "../lit-shader.js";
import { hallFragment, hallVertex } from "../great-hall-shader.js";
import { wayFragment, wayVertex } from "../metro-way-shader.js";

// Municipal walls and roofs round the station, in the hall's own metres:
// west, east, north, south, height. Everything in them is roofed for the map.
const shell = [[-18.5, 18, -11.3, 4.2, 25], [-59, 53, -52.5, -11.3, 17], [-34.6, -20.3, -60.6, -52.5, 8], [-12.5, -4.4, -60.5, -52.5, 8], [3.35, 11.9, -60.3, -52.5, 8], [19.6, 34.1, -60.3, -52.5, 8]];
function roof(x, z) {
  // The map has cells of 2 m, so it also covers a strip beside each wall.
  const [u, w] = toLocal(x, z);
  return Math.max(-Infinity, ...shell.filter(([a, b, n, s]) => u > a - 1.4 && u < b + 1.4 && w > n - 1.4 && w < s - (s > 0 ? 2.5 : 0) + 1.4).map(([, , , , h]) => h));
}
const ground = (x, z) => Math.max(4, hallFloor(x, z));
function walk(points) {
  let [x, z] = toWorld(...points[0]);
  for (const point of points.slice(1)) {
    const [a, b] = toWorld(...point), steps = Math.ceil(Math.hypot(a - x, b - z) / 0.4), from = [x, z];
    for (let i = 1; i <= steps; i++) {
      const eye = { x, y: ground(x, z) + 1.7, z }, u = from[0] + (a - from[0]) * i / steps, v = from[1] + (b - from[1]) * i / steps;
      const safe = slideEye(eye, u, v, roof, undefined, undefined, ground);
      if (safe) return { x: safe.x, z: safe.z, at: toLocal(safe.x, safe.z), stopped: true };
      x = u; z = v;
    }
  }
  return { x, z, at: toLocal(x, z), stopped: false };
}
const through = [[0, 14], [-3.2, 5], [-3, 1], [axis - 2.4, -0.4], [axis - 2.4, -2.4], [-4, -4], [-4, -12], [axis, -20], [axis, -33], [axis, -40], [0.8, -46.5], [0.8, -57], [-0.5, -58], [-0.5, -66]];

test("somebody walks from the square to the platforms and back", () => {
  openHall(hall);
  for (const way of [through, [...through].reverse()]) {
    const end = walk(way);
    assert.equal(end.stopped, false, `stopped at ${end.at.map((v) => v.toFixed(1))}`);
  }
  for (const side of [-1, 1]) {
    const porch = porches[side < 0 ? 0 : 2], door = porch.doors[1];
    assert.equal(walk([[axis, -33], [axis + side * 4.9, -33], [axis + side * 4.9, -40], [door, -46], [door, -57], [door, -66]]).stopped, false);
  }
});

test("walls, the well and closed doors stop a walker", () => {
  openHall(hall);
  for (const [from, to] of [
    [[axis, -20], [arms.west - 3, -20]], [[axis, -20], [arms.east + 3, -20]], [[axis, -6 - 5], [1, -6]], [[-6, -6], [-14, -6]],
    [[axis, -40], [axis - 2.4, -33]], [[-10, -45], [-10, -60]], [[-0.7, -46], [-0.7, -50]], [[0, -45], [-40, -45]],
  ]) assert.equal(walk([from, to]).stopped, true, `${from} to ${to}`);
  // Until the hall is there its doors are shut.
  openHall();
  assert.equal(walk(through).stopped, true);
  assert.equal(hallCeiling(...toWorld(0, -20)), -Infinity);
  openHall(hall);
});

test("the hall fits the mapped one and stays under the surveyed roof", () => {
  // OSM way 396524848: 17.9 m wide, 36 m long from the front.
  assert(Math.abs(nave.east - nave.west - 17.9) < 0.5);
  assert(Math.abs(-recess.north - 36) < 0.5);
  assert(crown < 24.2 - 0.5);
  assert(concourse.north >= -52.6 && concourse.west > -34.7 && concourse.east < 34.2);
  assert(well.north < -8.8 && Math.abs((well.west + well.east) / 2 - 1.05) < 0.3);
  assert(floorAt(0) === 4.22 && floorAt(-52.5) > 3.96 && floorAt(-52.5) < 4.1);
});

test("the surfaces are whole", () => {
  const { solid, clear } = hallMeshes();
  for (const part of [solid, clear]) {
    assert(part.position.every(Number.isFinite));
    assert(part.index.every((i) => i < part.ids.length));
    for (let i = 1; i < part.position.length; i += 3) assert(part.position[i] > 0 && part.position[i] < 24.2);
  }
  assert(solid.index.length / 3 < 40000);
});

test("people cross the hall without a wall in the way, and nobody appears in it", () => {
  openHall(hall);
  for (const way of ways) for (const line of [way, [...way].reverse()]) {
    const end = walk(line);
    assert.equal(end.stopped, false, `stopped at ${end.at.map((v) => v.toFixed(1))}`);
  }
  const folk = createHallFolk(), [x, z] = toWorld(axis, -20), last = new Map();
  let inside = 0;
  for (let t = 0; t < 900; t += 0.1) for (const p of folk({ x, z }, t, 1)) {
    const old = last.get(p), [u, w] = toLocal(p.px, p.pz);
    if (old) assert(Math.hypot(p.px - old[0], p.pz - old[1]) < 0.25, `a jump at ${u.toFixed(1)}, ${w.toFixed(1)}`);
    if (!p.ground) assert(Number.isFinite(hallCeiling(p.px, p.pz)), `in a wall at ${u.toFixed(2)}, ${w.toFixed(2)}`);
    last.set(p, [p.px, p.pz]);
    if (w < 0 && w > -36) inside++;
  }
  assert(inside / 9000 > 12, `${inside / 9000} people in the hall on average`);
  openHall();
  assert.equal(hallPeople({ x, z }, 0, 1).length, 0);
  openHall({ ...hall, people: folk });
  assert(hallPeople({ x, z }, 0, 1).length > 20);
  openHall(hall);
});

test("a link opens in the hall on one's own feet", () => {
  const link = placeLink(new URLSearchParams("station=hall")), shot = preset(link, 1440, 900);
  assert.equal(shot.indoors, true);
  openHall(hall);
  assert(Number.isFinite(hallCeiling(shot.x, shot.z)));
  // Until the hall is there the visitor waits outside, clear of the walls.
  let inside = 0;
  openHall();
  onceOpen(() => inside++);
  assert.equal(inside, 0);
  assert(toLocal(doorstep.x, doorstep.z)[1] > 2.2);
  openHall(hall);
  openHall(hall);
  assert.equal(inside, 1);
});

test("the light was baked for these walls", () => {
  const { solid, lightHeight } = hallMeshes(), light = JSON.parse(readFileSync("great-hall-light.json"));
  assert.equal(light.shape, createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), "run node bake-great-hall.js");
  assert.equal(light.height, lightHeight);
  assert.equal(light.lengths.length, 2 + sunTurns.length * sunHeights.length);
  assert.equal(statSync("public/great-hall-light.bin").size, light.lengths.reduce((a, b) => a + b, 0));
  // On the card: 17 MB of light, 2 MB of shape.
  assert(light.width * light.height * light.lengths.length < 20e6);
  assert(solid.index.length / 3 < 32000);
});

test("the board shows the trains that still leave, and nothing without news", () => {
  const now = Date.parse("2026-12-25T10:00:00Z"), row = (minutes, more) => ({ scheduled: now + minutes * 60000, at: now + minutes * 60000, delay: null, label: "K", destination: "Kerava", track: "3", cancelled: false, ...more });
  const rows = [row(-2), row(1), row(4, { at: now + 9 * 60000, delay: 5 }), row(6, { cancelled: true })];
  const shown = boardRows({ rows, received: now }, now);
  assert.deepEqual(shown.map((r) => [r.time, r.late, r.track]), [["12:01", "", "3"], ["12:04", "~12:09", "3"], ["12:06", "", ""]]);
  assert.deepEqual(boardRows({ rows, received: now - 200000 }, now), []);
  assert.deepEqual(boardRows(undefined, now), []);
});

test("the twilight can wrap every shader of the station", () => {
  for (const [stage, ...sources] of [["vertex", hallVertex, wayVertex], ["fragment", hallFragment, wayFragment]])
    for (const source of sources) assert.doesNotThrow(() => litSource(source, stage, true));
});

test("a phone brings the hall for whoever goes there, not for a look from above", () => {
  const at = (x, y, z) => ({ x: hallPlace.x + x, y: hallPlace.y + y, z: hallPlace.z + z });
  for (const phone of [false, true]) {
    assert.ok(towardsHall(at(0, 2, 150), 320, phone));
    assert.ok(towardsHall(at(-120, 40, 200), 320, phone));
    assert.ok(!towardsHall(at(0, 2, 330), 320, phone));
    assert.ok(towardsHall({ ...doorstep, y: 8 }, 230, phone));
  }
  assert.ok(towardsHall(at(0, 200, 150), 320, false));
  assert.ok(!towardsHall(at(0, 200, 150), 320, true));
});

test("a phone lets go of the light of the hall far away, and has it back on the way", async () => {
  const done = [];
  let arrive;
  const light = farLight({ bring: () => { done.push("bring"); return new Promise((next) => { arrive = next; }); }, drop: () => done.push("drop") });
  assert(light.there(200, 1000));
  assert(light.there(3000, 60000), "not at once");
  assert(!light.there(3000, 62000));
  assert(!light.there(800, 63000));
  assert(!light.there(650, 64000));
  assert(!light.there(400, 65000));
  assert.deepEqual(done, ["drop", "bring"]);
  arrive();
  await new Promise(setImmediate);
  assert(light.there(400, 66000));
  light.there(3000, 67000);
  light.there(3000, 140000);
  light.there(500, 141000);
  light.end();
  arrive();
  await new Promise(setImmediate);
  assert.deepEqual(done, ["drop", "bring", "drop", "bring", "drop"], "what arrives after the end goes as well");
});

test("the pieces that are drawn hold every triangle of the hall once, in its order, within their box", () => {
  const whole = hallMeshes(), pieces = hallParts();
  assert.deepEqual(pieces.map(({ draws }) => draws.map(({ kind }) => kind)), [[0, 1, 2, 3], [1]].map((kinds, i) => i && whole.clear.inner < whole.clear.index.length ? [0, ...kinds] : kinds));
  for (const [i, { position, ids, draws }] of pieces.entries()) {
    const { index, inner } = i ? whole.clear : whole.solid, kindOf = (v) => i ? 1 : [0, 1, 10].includes(ids[v]) ? 1 : ids[v] === 2 ? 2 : 3;
    for (const { kind, index: drawn, box } of draws) {
      const expected = [];
      for (let k = kind ? 0 : inner; k < (kind ? inner : index.length); k += 3) if (!kind || kindOf(index[k]) === kind) expected.push(index[k], index[k + 1], index[k + 2]);
      assert.deepEqual([...drawn], expected);
      for (let c = 0; c < 3; c++) {
        const values = expected.map((v) => position[3 * v + c]);
        assert.equal(values.reduce((a, b) => Math.min(a, b)), box[c]);
        assert.equal(values.reduce((a, b) => Math.max(a, b)), box[3 + c]);
      }
    }
  }
});

test("only the light that counts is opened, and nothing twice", async () => {
  const { layersFor, layersOf, sunLight } = await import("../domain/hall-light.js");
  const at = (turn, height) => { const t = turn * Math.PI / 180, h = height * Math.PI / 180; return sunLight({ x: Math.sin(t) * Math.cos(h), y: Math.sin(h), z: Math.cos(t) * Math.cos(h) }); };
  assert.deepEqual(layersFor(at(0, -20)), [0, 1], "at night the sky and the lamps");
  assert.deepEqual(layersFor(sunLight({ x: 0, y: 0.6, z: 0.8 }, false)), [0, 1], "the night preset ignores its daytime reference ray");
  const noon = at(5, 6.4);
  assert.deepEqual(layersFor(noon), [0, 1, 10, 11, 14, 15]);
  assert(Math.abs(noon.shares.reduce((a, b) => a + b) - 1) < 1e-9);
  for (let turn = -90; turn <= 90; turn += 7) for (let height = -5; height < 60; height += 6) assert(layersFor(at(turn, height)).every((n) => n < 22));
  const opened = [], here = layersOf(22, 10, async (layer) => { if (layer === 7) throw Error("broken"); opened.push(layer); });
  assert.equal(here.all([0, 1]), false);
  await here.bring([0, 1, 10]);
  assert.equal(here.all([10, 1]), true);
  assert.deepEqual(opened, [0, 1, 10]);
  const { warn } = console; let told = 0; console.warn = () => told++;
  for (let picture = 0; picture < 5; picture++) { assert.equal(here.all([7]), false); await new Promise(setImmediate); }
  console.warn = warn;
  assert.equal(told, 1, "a broken layer is told once");
  await here.bring([3]);
  assert.equal(here.all([3]), true, "and the others still come");
});

test("the light has few places, and what is shown keeps its own until the next is there", async () => {
  const { layersFor, layersOf, lightRoom, sunLight } = await import("../domain/hall-light.js");
  const holds = [], opened = [];
  const here = layersOf(22, lightRoom, async (layer, place) => { await null; assert(place < lightRoom); holds[place] = layer; opened.push(layer); });
  await here.bring([0, 1]);
  assert.deepEqual([here.placeOf(0), here.placeOf(1)], [0, 1], "sky and lamps stand where the shader reads them");
  const noon = { layers: [10, 11, 14, 15], shares: [.4, .3, .3, 0] };
  assert.deepEqual(here.sun(noon).shares, [0, 0, 0, 0], "a light that is not there is not taken for the sky");
  await here.bring(layersFor(noon));
  assert.deepEqual(here.sun(noon), { places: [2, 3, 4, 0], shares: noon.shares });
  let shown = [0, 1];
  here.all(shown);
  // The dial of the sky jumps anywhere, also on before the light has come.
  for (let n = 0; n < 200; n++) {
    const turn = (n * 37 % 180 - 90) * Math.PI / 180, height = (n * 23 % 60) * Math.PI / 180;
    const list = layersFor(sunLight({ x: Math.sin(turn) * Math.cos(height), y: Math.sin(height), z: Math.cos(turn) * Math.cos(height) }));
    for (let picture = 0; !here.all(list); picture++) {
      for (const layer of shown) assert.equal(holds[here.placeOf(layer)], layer, "still shown");
      if (n % 3 === 0) break;
      assert(picture < 50);
      await new Promise(setImmediate);
    }
    if (n % 3 === 0) continue;
    shown = list;
    for (const layer of shown) assert.equal(holds[here.placeOf(layer)], layer);
  }
  assert(opened.length > 40);
});

test("the last station light survives an offline sun change and the missing layers retry together", async t => {
  const { layersOf } = await import("../domain/hall-light.js");
  let now = 0, offline = false;
  const attempts = [], warnings = [];
  t.mock.method(console, "warn", (...args) => warnings.push(args));
  const here = layersOf(6, 6, async layer => {
    attempts.push(layer);
    if (offline) throw Error("offline");
  }, () => now);
  const old = [0, 1, 2, 3], next = [0, 1, 4, 5];
  await here.bring(old);
  assert(here.all(old));
  offline = true;
  for (let i = 0; i < 10; i++) assert(!here.all(next));
  await new Promise(setImmediate);
  assert.equal(warnings.length, 1);
  assert.deepEqual(attempts, [0, 1, 2, 3, 4]);
  for (const layer of old) assert.equal(here.placeOf(layer), layer);
  now = 4999;
  offline = false;
  assert(!here.all(next));
  await new Promise(setImmediate);
  assert.equal(attempts.length, 5);
  now++;
  assert(!here.all(next));
  await new Promise(setImmediate);
  assert(here.all(next));
  assert.deepEqual(attempts, [0, 1, 2, 3, 4, 4, 5]);
});
