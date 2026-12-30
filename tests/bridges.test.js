import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { addDecks, deckHeight, stripHeight, decks } from "../deck-height.js";
import { deckLine, deckMeshes } from "../deck-meshes.js";
import { PerspectiveCamera } from "three";
import { Session } from "../application/session.js";
import { walkerFooting, walkingSurface } from "../island-spans.js";
import { cameraRig } from "../presentation/camera-rig.js";
import { belowDecks, roadAlong, standingAt, surfaceAt, topAt, useDecks } from "../terrain.js";
import { bridgePart } from "../domain/monuments.js";
import { gunzipSync } from "node:zlib";
import { columns, unpack } from "../terrain-grid.js";
import { bounds } from "../domain/grid.js";
import { drape, step, subdivisions, surfaceHeight } from "../surface.js";
import { bridgeMark, strip, stripCode } from "../domain/street-strips.js";
import { routePoints } from "../route-line.js";

const list = JSON.parse(readFileSync("public/decks.json"));
const facts = JSON.parse(readFileSync("deck-facts.json"));
addDecks(list);
useDecks(deckHeight);
const named = (name) => list.find((d) => d.name === name);
const middle = (name, side = 0) => {
  const path = deckLine(named(name)), n = path.at(path.length / 2);
  return { ...n, x: n.x - n.v * side, z: n.z + n.u * side };
};

test("every bridge has a profile that a tram could climb", () => {
  assert.deepEqual(list.filter((d) => !d.station).map((d) => d.name), [...facts.bridges, ...facts.land].map((f) => f.name));
  for (const deck of list) {
    const { nodes, first, last } = deckLine(deck);
    for (let i = first + 1; i <= last; i++) {
      const a = nodes[i - 1], b = nodes[i];
      assert(b.lo < b.hi && (deck.land || b.lo < 0 && b.hi > 0) && b.h > 1.5 && b.h < (deck.station ? 40 : deck.land ? 35 : 24), deck.name);
      assert(Math.abs(b.h - a.h) / (b.t - a.t) < (deck.land === "rail" ? 0.025 : 0.09), `${deck.name} at ${b.t.toFixed()} m`);
    }
  }
});

test("published clearances hold under the middle of the deck", () => {
  for (const { name, clearance, heights } of facts.bridges) {
    if (!clearance) continue;
    const { nodes, first, last } = deckLine(named(name));
    const highest = Math.max(...nodes.slice(first, last + 1).map((n) => n.h));
    const free = highest - named(name).depth - clearance;
    // A scanned deck may be higher elsewhere than over its fairway.
    assert(heights === "published" ? Math.abs(free) < 0.15 : free > -0.15, name);
  }
});

test("a deck carries what runs along it and spares what lies below", () => {
  const n = middle("Kulosaarensilta");
  assert(deckHeight(n.x, n.z, 0, n.u, n.v) > 8);
  // Past the edge there is water. A tram position that drifts is still aboard.
  const off = middle("Pitkäsilta", 14);
  assert.equal(deckHeight(off.x, off.z, 0), 0);
  assert(deckHeight(off.x, off.z, 0, off.u, off.v, 4) > 5);
  // Where the map has a way below, only the direction tells the levels apart.
  let crossings = 0;
  for (const deck of list) {
    const { nodes, first } = deckLine(deck);
    for (const i of deck.under) {
      const a = nodes[first + i], b = nodes[first + i + 1], x = (a.x + b.x) / 2, z = (a.z + b.z) / 2;
      crossings++;
      assert(deckHeight(x, z, 0, a.u, a.v) > 1.5, deck.name);
      assert.equal(deckHeight(x, z, 0, -a.v, a.u), 0, deck.name);
      assert.equal(deckHeight(x, z, 0, 0, 0), 0, deck.name);
    }
  }
  assert(crossings > 20);
});

test("ramps meet the ground without a step and slope away at the sides", () => {
  for (const { entry, nodes, first, last, count } of decks.map((entry) => ({ entry, ...entry })))
    for (const [end, inner] of [[0, first], [count - 1, last]]) {
      if (end === inner) continue;
      const [x, z, h, , hi] = nodes.slice(end * 5, end * 5 + 5);
      // On land the ground can go on rising behind a small bridge.
      const rise = h - nodes[inner * 5 + 2], run = Math.hypot(x - nodes[inner * 5], z - nodes[inner * 5 + 1]);
      assert(rise < (entry.land ? 0.15 * run : 0.3), entry.name);
      const toward = Math.sign(inner - end) * 5, u = nodes[end * 5 + toward] - x, v = nodes[end * 5 + toward + 1] - z, l = Math.hypot(u, v);
      const m = deckHeight(x, z, h - 0.5, u / l, v / l);
      assert(m >= h - 0.5 && m < h + 0.4, entry.name);
      assert(hi > 0);
    }
  const d = decks.find((d) => d.name === "Finkensilta"), i = 4 * 5, [x, z, h, , hi] = d.nodes.slice(i, i + 5);
  const u = d.nodes[i + 5] - x, v = d.nodes[i + 6] - z, l = Math.hypot(u, v);
  const at = (s) => deckHeight(x - (v / l) * (hi + s), z + (u / l) * (hi + s), 0);
  assert(at(1) < h && at(3) < at(1) && at(5) < at(3) && at(5) > 0 && at(7) === 0);
});

test("ground lookups follow the deck only where they may", () => {
  const n = middle("Lauttasaaren silta");
  assert(topAt(n.x, n.z) > 5);
  assert(roadAlong(n.u, n.v)(n.x, n.z) > 5);
  assert.equal(topAt(0, 0), surfaceAt(0, 0, 1, 0));
  // Two levels, and nobody gets one of them by default.
  assert.throws(() => surfaceAt(n.x, n.z));
  assert(belowDecks(n.x, n.z) < 2);
  assert(surfaceAt(n.x, n.z, undefined, undefined, 1, 0) < 2 && surfaceAt(n.x, n.z, undefined, undefined, 1, 8) > 5);
});

test("people who walk along a bridge are on it, and those below stay below", () => {
  const out = [0, 0, 0];
  let checked = 0;
  for (const deck of list) {
    const { nodes, first, last } = deckLine(deck);
    for (let i = first + 1; i < last; i++) {
      const n = nodes[i];
      walkingSurface(n.x, n.z, out, n.u, n.v);
      assert(out[0] > n.h - 0.1, `${deck.name}: ${out[0]} on a deck at ${n.h}`);
      walkingSurface(n.x, n.z, out);
      assert.equal(out[0], standingAt(n.x, n.z));
      checked++;
    }
  }
  assert(checked > 200);
});

test("the crowd takes the same height and slope as a single walker", () => {
  const expected = new Float64Array(3), actual = new Float64Array(3);
  const n = middle("Kulosaarensilta"), yaw = Math.atan2(n.u, n.v);
  for (const length of [0, 10]) for (const level of [-1, 0, 1]) {
    if (length) walkingSurface(n.x, n.z, expected, Math.sin(yaw), Math.cos(yaw), level);
    else walkingSurface(n.x, n.z, expected);
    walkerFooting({ px: n.x, pz: n.z, yaw, length, level }, actual);
    assert.deepEqual(actual, expected);
  }
});

test("strips along a bridge rise and those crossing below it do not", () => {
  const grid = new Float32Array(77 * 77), code = stripCode(strip.road, 4);
  // One quad along x, then one along z, as roads() writes them.
  const quad = (at) => {
    const [a, b, c, d] = [[0, 0], [30, 0], [30, 8], [0, 8]].map(([t, s]) => [...at(t, s), s, t, code]);
    return [...a, ...b, ...c, ...c, ...d, ...a];
  };
  const along = quad((t, s) => [5 + t, 0, 40 + s]), across = quad((t, s) => [40 + s, 0, 5 + t]);
  const surface = (x, z, dx, dz) => Math.abs(dx) > 0.8 ? 7 : 0;
  const heights = (road) => new Set(Array.from(drape(new Float32Array(road), grid, false, surface))
    .filter((_, i) => i % 6 === 1).map((y) => y.toFixed(2)));
  assert.deepEqual([...heights(along)], ["7.02"]);
  assert.deepEqual([...heights(across)], ["0.02"]);
});

test("a route line crosses on the deck", () => {
  const { nodes, first, last } = deckLine(named("Lapinlahden silta"));
  const points = routePoints(nodes.slice(first, last + 1).map((n) => [n.x, n.z]));
  for (let i = 0; i < points.length; i += 3) assert(points[i + 1] > 8, `${points[i]} ${points[i + 2]}`);
});

test("the free camera glides onto a deck and settles there", () => {
  const camera = new PerspectiveCamera(), session = new Session();
  const rig = cameraRig(camera, {
    terrain: (x) => (x > 0 ? 10 : 0), bare: () => 0,
    ground: (x, z, from) => (x > 0 && 10 <= from + 1 ? 10 : 0),
    roof: () => 0, entrance: () => -Infinity,
  });
  const input = {
    session, targets: {}, x: -1, z: 0, yaw: 0, distance: 100, targetDistance: 100,
    pitch: 0.4, elevation: 0.4, width: 1200, height: 800, elapsed: 0.016, time: 0,
  };
  rig.place(input);
  const start = camera.position.y;
  let last = start;
  input.x = 1;
  for (let i = 0; i < 200; i++) {
    rig.place(input);
    assert(camera.position.y >= last - 1e-6 && camera.position.y - last < 1);
    last = camera.position.y;
  }
  assert(Math.abs(last - start - 10) < 0.02);
});

test("bridge meshes are finite, bounded and stand clear of the strips", () => {
  const parts = deckMeshes(list, () => 0);
  let triangles = 0;
  for (const { xyz, index, finish, reach, bounds } of parts) {
    assert(xyz.every(Number.isFinite) && bounds.every(Number.isFinite) && reach > 0);
    assert(index.length % 3 === 0 && Math.max(...index) < finish.length);
    triangles += index.length / 3;
  }
  assert(triangles < 103000, `${triangles} triangles`);
  const top = parts.reduce((top, { xyz }) => xyz.reduce((t, v, i) => i % 3 === 1 ? Math.max(t, v) : t, top), 0);
  assert.equal(Math.round(top), named("Kruunuvuorensilta").pylon.top);
});

test("the mapped pylon is no building on either side of the tile edge it stands on", () => {
  const square = (x, z) => [[x - 3, z - 3], [x + 3, z - 3], [x + 3, z + 3], [x - 3, z + 3]].map(([x, y]) => ({ x, y }));
  assert(bridgePart(2432, 0, square(3476 - 2432, 2)));
  assert(bridgePart(2432, -1216, square(3485 - 2432, 1216 + 3)));
  assert(!bridgePart(2432, 0, square(3520 - 2432, 10)));
});

test("traffic fits below the decks on land", () => {
  const survey = JSON.parse(readFileSync("deck-survey.json")).decks;
  const { heights } = unpack(gunzipSync(readFileSync("public/terrain.bin")));
  const at = (x, z) => heights[(z / step - bounds.north * subdivisions) * columns + x / step - bounds.west * subdivisions] / 10;
  let points = 0;
  for (const deck of list.filter((d) => d.land && !d.station)) {
    const { nodes, first, last } = deckLine(deck);
    for (const [x, z, floor, room] of survey[deck.name].below) {
      const n = nodes.slice(first, last + 1).reduce((a, b) => Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a);
      const free = n.h - deck.depth - surfaceHeight(at, x, z);
      points++;
      // Some are lower than that in reality too.
      assert(free > Math.min(room, n.h - deck.depth - floor) - 0.4, `${deck.name}: ${free.toFixed(1)} m at ${x}, ${z}, needs ${room}`);
    }
  }
  assert(points > 300, `${points} points`);
});

test("trains cross a street on their deck, and a tram stays below", () => {
  const n = middle("Railway, Helsinginkatu");
  assert(roadAlong(n.u, n.v)(n.x, n.z) > 9.5);
  assert.equal(surfaceAt(n.x, n.z, -n.v, n.u), 0);
});

test("a street beside or below a deck stays on the ground", () => {
  const n = middle("Porkkalankatu"), edge = middle("Porkkalankatu", n.hi + 5), corner = middle("Porkkalankatu", n.hi + 1);
  const height = (part, axis) => stripHeight(corner.x, corner.z, 0, n.u, n.v, axis.x, axis.z, part);
  // Its own kerb is on the deck, the corner of the side street is not.
  assert(height("bridge", n) > 8);
  assert.equal(height("street", edge), 0);
  // Along the deck, but far below it and not marked as a bridge.
  assert.equal(stripHeight(n.x, n.z, 0, n.u, n.v, n.x, n.z, "street"), 0);
  assert.equal(stripHeight(n.x, n.z, 0, n.u, n.v, n.x, n.z, "kerb"), 0);
  const rail = middle("Railway, Helsinginkatu");
  assert(stripHeight(rail.x, rail.z, 0, rail.u, rail.v, rail.x, rail.z, "rail") > 9.5);
});

test("a tram that passes a deck at a shallow angle stays below it", () => {
  const deck = named("Auroransilta"), n = middle("Auroransilta"), turned = Math.acos(deck.turn) + 0.05;
  const u = n.u * Math.cos(turned) - n.v * Math.sin(turned), v = n.u * Math.sin(turned) + n.v * Math.cos(turned);
  assert(deck.turn > 0.8);
  assert.equal(deckHeight(n.x, n.z, 0, u, v), 0);
  assert(deckHeight(n.x, n.z, 0, n.u, n.v) > 8);
});

test("strips remember which ways the map marks as bridges", () => {
  const seen = [];
  const quad = (y, code) => [[0, -2], [20, -2], [20, 2], [20, 2], [0, 2], [0, -2]].flatMap(([x, z]) => [x, y, z, z, x, code]);
  drape(new Float32Array([...quad(bridgeMark, stripCode(strip.road, 2)), ...quad(0.012, stripCode(strip.road, 2)),
    ...quad(0.012, stripCode(strip.railway, 2)), ...quad(0.012, stripCode(strip.kerb, 2))]), null, false,
  (x, z, dx, dz, ax, az, part) => { if (seen.at(-1) !== part) seen.push(part); assert.equal(az, 0); return 0; });
  assert.deepEqual(seen, ["bridge", "street", "rail", "kerb"]);
});

test("a street wider than its bridge is cut off, not draped to the ground", () => {
  const n = middle("Porkkalankatu"), p = middle("Porkkalankatu", n.hi + 4);
  assert.equal(stripHeight(p.x, p.z, 0, n.u, n.v, p.x, p.z, "bridge"), undefined);
  assert.equal(stripHeight(p.x, p.z, 0, n.u, n.v, p.x, p.z, "street"), 0);
  const quad = new Float32Array([[0, 0], [4, 0], [4, 2], [4, 2], [0, 2], [0, 0]].flatMap(([x, z]) => [x, bridgeMark, z, z, x, stripCode(strip.road, 2)]));
  assert.equal(drape(quad, null, true, () => undefined).index.length, 0);
  assert.equal(drape(quad, null, true, () => 5).index.length, 6);
});
