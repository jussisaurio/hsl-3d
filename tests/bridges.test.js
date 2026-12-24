import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { addDecks, deckHeight, decks } from "../deck-height.js";
import { deckLine, deckMeshes } from "../deck-meshes.js";
import { PerspectiveCamera } from "three";
import { Session } from "../application/session.js";
import { cameraRig } from "../presentation/camera-rig.js";
import { roadAlong, surfaceAt, useDecks } from "../terrain.js";
import { bridgePart } from "../domain/monuments.js";
import { drape } from "../surface.js";
import { strip, stripCode } from "../domain/street-strips.js";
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
  assert.equal(list.length, facts.bridges.length);
  for (const deck of list) {
    const { nodes, first, last } = deckLine(deck);
    for (let i = first + 1; i <= last; i++) {
      const a = nodes[i - 1], b = nodes[i];
      assert(b.lo < 0 && b.hi > 0 && b.h > 1.5 && b.h < 24, deck.name);
      assert(Math.abs(b.h - a.h) / (b.t - a.t) < 0.09, `${deck.name} at ${b.t.toFixed()} m`);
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
      assert(h < nodes[inner * 5 + 2] + 0.3, entry.name);
      const m = deckHeight(x, z, h - 0.5);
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
  assert(surfaceAt(n.x, n.z) > 5);
  assert(roadAlong(n.u, n.v)(n.x, n.z) > 5);
  assert.equal(surfaceAt(0, 0), surfaceAt(0, 0, 1, 0));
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
  assert(triangles < 60000, `${triangles} triangles`);
  const top = Math.max(...parts.flatMap(({ xyz }) => Array.from(xyz).filter((_, i) => i % 3 === 1)));
  assert.equal(Math.round(top), named("Kruunuvuorensilta").pylon.top);
});

test("the mapped pylon is no building on either side of the tile edge it stands on", () => {
  const square = (x, z) => [[x - 3, z - 3], [x + 3, z - 3], [x + 3, z + 3], [x - 3, z + 3]].map(([x, y]) => ({ x, y }));
  assert(bridgePart(2432, 0, square(3476 - 2432, 2)));
  assert(bridgePart(2432, -1216, square(3485 - 2432, 1216 + 3)));
  assert(!bridgePart(2432, 0, square(3520 - 2432, 10)));
});
