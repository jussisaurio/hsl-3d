import assert from "node:assert/strict";
import test from "node:test";
import { kindTable, packKind, stuffs, uses } from "../building-kind.js";
import { mapUse, registerUse } from "../building-uses.js";
import { auditKinds } from "../tools/building-kinds.js";
import { kindDress } from "../wall-dress.js";
import { segmentWalls } from "../wall-frames.js";
import { balconyColumns, layoutWall, recordFloats, rooms, styles, unpack } from "../wall-layout.js";

const kindOf = (...parts) => kindTable([[packKind(...parts), 0]])(0, 20, 900);
function front(kind, width, height, seed = 0.4, eaves = 0) {
  const r = new Float32Array(recordFloats), { style, color } = kindDress(kind);
  r.set([0, 0, 0, seed, 1, 0, width, height, ...color, style]);
  layoutWall(r, 0, 0, true, 0, kind, eaves);
  return r;
}

test("no building of the bundled area wears a front against its known use", async () => {
  const houses = await auditKinds({ register: true }), count = {};
  for (const { use } of houses) count[use] = (count[use] ?? 0) + 1;
  assert.deepEqual(houses.filter((h) => h.faults.size).map((h) => `${h.use} ${h.at}: ${[...h.faults]}`), []);
  // The kinds are really there: a bake that lost them would pass the line above.
  for (const [use, least] of Object.entries({ church: 100, hall: 50, public: 2000, works: 80, store: 250, garage: 30, shed: 400, glasshouse: 12, pavilion: 100, blank: 20 }))
    assert((count[use] ?? 0) >= least, `${use} ${count[use]}`);
});

test("the register and then the map say what a building is for", () => {
  const record = (use, year = "2000", skin) => ({ c_kayttark: use, c_valmpvm: year + "-01-01", c_julkisivu: skin });
  assert.equal(registerUse(record("341"), 900, 20), uses.church);
  assert.equal(registerUse(record("039"), 900, 20), uses.home);
  assert.equal(registerUse(record("163"), 900, 20), uses.garage);
  assert.equal(registerUse(record("999"), 900, 20), undefined);
  assert.equal(registerUse(undefined, 900, 20), undefined);
  assert.equal(registerUse(record("311", "1902"), 900, 20), uses.public);
  assert.equal(registerUse(record("611"), 60, 4), uses.blank);
  const church = { type: "place_of_worship/christian", name: "Kallion kirkko" };
  assert.equal(mapUse([church], [], 900, 20), uses.church);
  assert.equal(mapUse([{ ...church, name: "Siiloan-seurakunta" }], [], 900, 20), undefined, "a congregation may meet in a flat");
  assert.equal(mapUse([], ["industrial"], 900, 20), uses.public);
  assert.equal(mapUse([], ["industrial"], 139, 150), uses.blank, "a chimney has no windows");
  assert.equal(mapUse([], ["residential"], 900, 20), undefined);
  assert.equal(mapUse([], ["residential"], 139, 150), undefined);
});

test("small low buildings without a known use are sheds, known homes are not", () => {
  const find = kindTable([[packKind(uses.home), 4]]);
  assert.equal(find(3, 5, 20).use, uses.shed);
  assert.equal(find(4, 5, 20), undefined);
  assert.equal(find(3, 5, 90), undefined);
});

test("a church has one row of tall narrow windows and a closed tower", () => {
  for (const old of [0, 1]) for (let i = 0; i < 40; i++) {
    const kind = kindOf(uses.church, stuffs.brick, old, i / 40), nave = front(kind, 18 + i, 9 + (i % 9), i / 40);
    assert.equal(nave[13], 1);
    assert(nave[19] > 2 * nave[18] && 2 * nave[18] < 0.5 * nave[17], "more wall than glass");
    assert.equal(unpack(nave[22], "material"), 2);
    const tower = front(kind, 8, 40);
    assert(tower[13] === 1 && tower[20] > 28, "openings at the top alone");
  }
  // Below the slopes of a gable.
  const gable = front(kindOf(uses.church, 0, 1), 16, 20, 0.3, 8);
  assert(gable[20] + 2 * gable[19] < 8);
});

test("plans of every kind fit their wall and hold no balcony", () => {
  for (const use of Object.values(uses).slice(1)) for (let i = 0; i < 300; i++) {
    const height = 1 + (i * 7) % 47, width = 1 + (i % 53), r = front(kindOf(use, i % 7, i % 2, i / 300), width, height, i / 300, height * (0.3 + 0.7 * (i % 5) / 4));
    balconyColumns(r, 0, () => assert.fail("a balcony"));
    assert(Number.isInteger(r[22]) && r[22] < 2 ** 24 && r[23] % 2048 < 512);
    if (unpack(r[22], "material") === 7 || !r[18]) continue;
    assert.notEqual(r[23] % 2048, rooms.home);
    assert(2 * r[18] < r[17] && r[16] * r[17] <= width + 1e-3 && r[20] + 2 * r[19] <= r[14] + 1e-3, [use, width, height].join());
  }
  assert.equal(front(kindOf(uses.garage), 40, 15)[23], rooms.deck);
  assert.equal(front(kindOf(uses.glasshouse), 40, 5)[23], rooms.plants);
});

test("homes keep their fronts", () => {
  const r = new Float32Array(recordFloats);
  let rails = 0;
  for (let i = 0; i < 100; i++) {
    r.set([0, 0, 0, i / 100, 1, 0, 24, 18, .8, .7, .6, styles.funkis]);
    layoutWall(r, 0);
    rails += r[23] % 2048 >= 512;
    if (r[23] % 2048 < 512) assert.equal(r[23] % 2048, rooms.home);
  }
  assert(rails > 50);
});

test("a spire is roof on a church, a crack and other steep facets stay wall", () => {
  // A square tower of ten metres with a pyramid leaning 7 degrees on top.
  const ring = (y, half) => [[-half, y, -half], [half, y, -half], [half, y, half], [-half, y, half]];
  const points = [...ring(0, 5), ...ring(30, 5), [0, 70, 0]], indices = [];
  for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; indices.push(k, k + 4, n, n, k + 4, n + 4, k + 4, 8, n + 4); }
  const mesh = { vertices: new Float32Array(points.flatMap(([x, y, z]) => [x + 100, y, z + 100, -1, 0])), indices: Uint16Array.from(indices) };
  const top = (walls) => Math.max(...walls.map((w) => w.y1));
  assert.equal(top(segmentWalls(mesh).walls), 70);
  assert.equal(top(segmentWalls(mesh, () => ({ use: uses.hall })).walls), 70);
  const { walls, spires } = segmentWalls(mesh, () => ({ use: uses.church }));
  assert(walls.length === 4 && top(walls) === 30);
  assert.equal(spires.reduce((a, b) => a + b), 4);
  // One facet alone closes a crack: it stays a wall.
  const crack = { ...mesh, indices: mesh.indices.filter((_, i) => i < 9 || Math.floor(i / 3) % 3 < 2) };
  assert.equal(segmentWalls(crack, () => ({ use: uses.church })).spires.reduce((a, b) => a + b), 0);
});
