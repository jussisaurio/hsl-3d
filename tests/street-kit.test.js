import { benches } from "../domain/senate-square.js";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { kit, footprints, packKit, unpackKit } from "../domain/street-kit.js";
import { tileProps } from "../tile-props.js";
import { furnish } from "../bake-street-kit.js";
import { roads } from "../road-strips.js";
import { footways } from "../footways.js";
import { forEachFootway } from "../domain/footway.js";
import { tileSize, localTile } from "../domain/grid.js";
import { roofCell } from "../domain/roof-grid.js";
import { walkingProfile } from "../domain/street.js";
import { extrude } from "../buildings.js";
import { sampleTile } from "../surface.js";
import { plantTrees } from "../tree-register.js";
import { solids, passage } from "../domain/street-kit.js";
import { publishPavement } from "../simulation/pavement.js";
import { footprintBlocked, clearFootprints, hasFootprints } from "../domain/footprints.js";
import { createFootTraffic } from "../simulation/foot-traffic.js";

const bytes = readFileSync("public/street-kit.bin");
const { names, pieces } = unpackKit(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
const stops = JSON.parse(readFileSync("public/stops.json"));
const canopies = JSON.parse(readFileSync("public/canopies.json"));
const treeCounts = JSON.parse(readFileSync("public/trees/index.json"));
// Roofs, walking lanes and trees as the tile worker builds them.
const scenes = new Map();
function scene(key) {
  if (scenes.has(key)) return scenes.get(key);
  const layers = new VectorTile(new PbfReader(readFileSync(`public/tiles/${key}.pbf`))).layers;
  const props = tileProps(key);
  const mask = readFileSync(`public/city/${key}.mask`);
  const { heights } = extrude(layers.building, key, sampleTile(0, 0, () => 0), mask, canopies[key], props.finishes, props.ridges, props.roofs, { x: 0, z: 0, tops: props.heights });
  const { occupied, curb } = roads(layers.transportation, props.lamps, key);
  const register = treeCounts[key] && new DataView(new Uint8Array(readFileSync(`public/trees/${key}.bin`)).buffer);
  const trees = plantTrees(register, props.grove, heights, undefined, occupied, props.yards);
  const made = { layers, heights, occupied, curb, trees, lanes: footways(layers.transportation, key, heights) };
  scenes.set(key, made);
  return made;
}
const crossings = JSON.parse(readFileSync("public/crossings.json"));
const seats = JSON.parse(readFileSync("mapped-seats.json"));

test("the kit file round trips", () => {
  const rows = [
    { x: 3.02, z: 1200, yaw: 0, kind: kit.bench, variant: 7 },
    { x: 1210.5, z: 4.5, yaw: Math.PI / 2, kind: kit.nameplate, variant: 0x8001 },
  ];
  const packed = packKit(["Å|Ö", "Katu|"], [["1-2", rows], ["1-3", []]]);
  const read = unpackKit(packed.buffer);
  assert.deepEqual(read.names, ["Å|Ö", "Katu|"]);
  assert.deepEqual(read.pieces.get("1-2"), rows);
  assert.deepEqual(read.pieces.get("1-3"), []);
  assert.throws(() => unpackKit(packed.buffer.slice(0, -2)));
});

test("a second bake places the same pieces", () => {
  const key = "9327-4742", near = (a, b) => Math.abs(a - b) < 0.011;
  const order = (a, b) => a.x - b.x || a.z - b.z;
  const fresh = furnish(key).sort(order), stored = pieces.get(key);
  assert.equal(fresh.length, stored.length);
  for (const { x, z, kind } of fresh)
    assert(stored.some((row) => row.kind === kind && near(row.x, x) && near(row.z, z)), `${x} ${z}`);
});

for (const key of ["9327-4742", "9326-4742", "9327-4743", "9326-4740"])
  test("pieces keep off roads, tracks, crossings, stops, walls and lanes in " + key, () => {
    const [col, row] = localTile(key), ox = col * tileSize, oz = row * tileSize;
    const { occupied, curb, lanes: walks } = scene(key);
    const mask = readFileSync(`public/city/${key}.mask`);
    const lanes = [];
    forEachFootway(walks, (...lane) => lanes.push(lane));
    const rows = pieces.get(key);
    assert(rows.length > 200);
    for (const { x, z, yaw, kind, variant } of rows) {
      const [hx, hz] = footprints[kind], where = `${key} ${x} ${z} ${kind}`;
      const c = Math.cos(yaw), s = Math.sin(yaw);
      for (const a of [-1, 1])
        for (const b of [-1, 1]) {
          const u = x + a * hx * c - b * hz * s, v = z + a * hx * s + b * hz * c;
          assert(!occupied(u, v), where);
          assert(!mask[roofCell(u, v)], where);
        }
      for (const [u, v, , , , , , p, q] of stops) {
        assert(Math.hypot(u - ox - x, v - oz - z) > 5, where);
        if (p != null) assert(Math.hypot(p - ox - x, q - oz - z) > 6, where);
      }
      if (kind !== kit.nameplate)
        for (const [u, v] of crossings[key]) assert(Math.hypot(u - x, v - z) > 6, where);
      for (let i = 0; i < curb.length; i += 3) assert(Math.hypot(curb[i] - x, curb[i + 1] - z) > 0.4, where);
      // A walker on a mapped lane passes every piece.
      for (const [a, b, u, v] of lanes) {
        const d = Math.hypot(u - a, v - b);
        const t = Math.max(0, Math.min(d, ((x - a) * (u - a) + (z - b) * (v - b)) / d));
        const gap = Math.hypot(a + (t * (u - a)) / d - x, b + (t * (v - b)) / d - z);
        assert(gap > Math.min(hx, hz) + walkingProfile.radius, where);
      }
      if (kind === kit.nameplate) assert(names[variant & 0x7fff], where);
    }
  });

// Half extents seen along another piece's own axes.
const across = (p, q, c, s) => {
  const [hx, hz] = footprints[q.kind], a = Math.cos(q.yaw), b = Math.sin(q.yaw);
  const dx = q.x - p.x, dz = q.z - p.z;
  return {
    u: Math.abs(dx * c + dz * s) - hx * Math.abs(a * c + b * s) - hz * Math.abs(b * c - a * s),
    v: Math.abs(dz * c - dx * s) - hx * Math.abs(b * c - a * s) - hz * Math.abs(a * c + b * s),
  };
};
test("a piece that would narrow the pavement is not there", () => {
  const key = "9327-4742", mask = readFileSync(`public/city/${key}.mask`);
  const rows = pieces.get(key).filter(({ kind }) => kind !== kit.nameplate);
  for (const p of rows) {
    const c = Math.cos(p.yaw), s = Math.sin(p.yaw), hz = footprints[p.kind][1];
    // From the kerb side, a wall may only stand beyond the passage.
    for (let d = 0; d <= passage; d += 0.25)
      assert(!mask[roofCell(p.x - (hz + d) * s, p.z + (hz + d) * c)], `${p.x} ${p.z} ${p.kind}`);
    for (const q of rows) {
      if (q === p || Math.abs(q.x - p.x) > 5 || Math.abs(q.z - p.z) > 5) continue;
      const { u, v } = across(p, q, c, s);
      // Members of one set stand in a row. Others leave a walkable gap.
      const offset = (r) => Math.abs((q.z - p.z) * Math.cos(r.yaw) - (q.x - p.x) * Math.sin(r.yaw));
      if (Math.min(offset(p), offset(q)) < 0.2) continue;
      if (u < -0.1 && v > 0.2) assert(v > passage - 0.55, `${p.x} ${p.z} ${p.kind} ${q.kind} ${v}`);
    }
  }
});

test("furniture is solid once loaded and leaves every mapped lane free", () => {
  const [col, row] = localTile("9327-4742"), ox = col * tileSize, oz = row * tileSize;
  const rows = pieces.get("9327-4742");
  publishPavement(new Map());
  assert(!hasFootprints());
  publishPavement(pieces);
  for (const kind of [kit.bench, kit.bin, kit.rack, kit.planter, kit.column, kit.cabinet, kit.terrace, kit.nameplate]) {
    const p = rows.find((p) => p.kind === kind), reach = solids[kind][1] + walkingProfile.radius;
    const beside = (d) => footprintBlocked(ox + p.x - d * Math.sin(p.yaw), oz + p.z + d * Math.cos(p.yaw));
    assert(beside(0) && beside(reach - 0.05) && beside(0.05 - reach), String(kind));
    // The passage beside it is wide enough for the player.
    assert(!beside(reach + 0.05) && !beside(footprints[kind][1] + passage / 2), String(kind));
  }
  for (const key of ["9327-4742", "9326-4742", "9327-4743"]) {
    const [c, r] = localTile(key);
    forEachFootway(scene(key).lanes, (x, z, u, v) => {
      const n = Math.ceil(Math.hypot(u - x, v - z));
      for (let i = 0; i <= n; i++) {
        const a = x + ((u - x) * i) / n + c * tileSize, b = z + ((v - z) * i) / n + r * tileSize;
        assert(!footprintBlocked(a, b), `${key} ${a} ${b}`);
      }
    });
  }
});

test("the crowd keeps out of the furniture without teleporting", () => {
  const key = "9327-4742", [x, y] = localTile(key);
  publishPavement(pieces);
  const crowd = createFootTraffic(), last = new Map();
  crowd.walkers({ key, x, y }, scene(key).lanes);
  let walkers = 0, jump = 0;
  for (let i = 0; i < 240; i++) {
    const actors = crowd.sample(300, 420, 260, 100 + i / 30, true, 1);
    clearFootprints(actors);
    for (const p of actors) {
      if (p.locked || p.seated || p.raise > 0.6) continue;
      const before = last.get(p);
      if (before) jump = Math.max(jump, Math.hypot(p.px - before[0], p.pz - before[1]));
      last.set(p, [p.px, p.pz]);
      if (i % 40) continue;
      walkers++;
      assert(!footprintBlocked(p.px, p.pz, 0.2), `${p.px} ${p.pz}`);
    }
  }
  assert(walkers > 500);
  assert(jump < 0.4, String(jump));
});

test("what the map knows stands where the map has it, and no bench or bin is invented", () => {
  const mapped = { [kit.rack]: ["bicycle_parking"], [kit.bollard]: ["bollard"],
    // Tables stand along the wall of a place that serves.
    [kit.terrace]: ["cafe", "restaurant", "bar", "pub", "biergarten"] };
  const total = {}, stood = {};
  for (const [key, rows] of pieces) {
    const { poi } = new VectorTile(new PbfReader(readFileSync(`public/tiles/${key}.pbf`))).layers;
    const points = Array.from({ length: poi?.length ?? 0 }, (_, i) => poi.feature(i)).map((f) => {
      const [[{ x, y }]] = f.loadGeometry(), k = tileSize / f.extent;
      return { x: x * k, z: y * k, is: f.properties.subclass };
    });
    const close = (list, p, range) => list.some((q) => q !== p && Math.hypot(q.x - p.x, q.z - p.z) < range);
    const of = (...kinds) => rows.filter(({ kind }) => kinds.includes(kind));
    for (const kind in mapped)
      for (const p of of(+kind))
        assert(close(points.filter(({ is }) => mapped[kind].includes(is)), p, +kind === kit.terrace ? 15.5 : 3.1), `${key} ${p.x} ${p.z} ${kind}`);
    for (const kind of [kit.bench, kit.bin, kit.table, kit.planter]) {
      const known = (seats[key] ?? []).filter((r) => r[2] === kind).map(([x, z]) => ({ x, z })), here = of(kind);
      total[kind] = (total[kind] ?? 0) + known.length;
      stood[kind] = (stood[kind] ?? 0) + here.length;
      // Only a tub may also mark the end of a terrace.
      for (const p of here) assert(close(known, p, 3.1) || key === "9327-4742" && kind === kit.bench && benches.some(([x, z]) => Math.hypot(x - p.x, z - p.z) < 0.1) || kind === kit.planter && close(of(kit.terrace), p, 2), `${key} ${p.x} ${p.z} ${kind}`);
    }
  }
  for (const kind in total) assert(stood[kind] > 0.9 * total[kind], `${stood[kind]} of ${total[kind]} of kind ${kind}`);
});

const holds = (rings, x, z) => {
  const [a, b, c, d] = rings.box ??= [0, 1].map((e) => Math.min(...rings.flat().map((p) => p[e]))).concat([0, 1].map((e) => Math.max(...rings.flat().map((p) => p[e]))));
  if (x < a || z < b || x > c || z > d) return false;
  let odd = false;
  for (const ring of rings)
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++)
      if (ring[i][1] > z !== ring[j][1] > z &&
          x < ((ring[j][0] - ring[i][0]) * (z - ring[i][1])) / (ring[j][1] - ring[i][1]) + ring[i][0]) odd = !odd;
  return odd;
};
// Quay, square, park and street. Benches stand where the map has them.
for (const key of ["9327-4742", "9326-4742", "9327-4743", "9326-4740"])
  test("planters stand at an edge in " + key, () => {
    const { layers, heights, occupied, trees, lanes } = scene(key);
    const areas = (layer, accept = () => true) => Array.from({ length: layer?.length ?? 0 }, (_, i) => layer.feature(i))
      .filter((f) => accept(f.properties))
      .map((f) => f.loadGeometry().map((ring) => ring.map((p) => [(p.x * tileSize) / f.extent, (p.y * tileSize) / f.extent])));
    const water = areas(layers.water), parks = areas(layers.landcover, (p) => p.subclass === "park"),
      lawns = areas(layers.landcover, (p) => p.subclass !== "park");
    const inside = (list, x, z) => list.some((rings) => holds(rings, x, z));
    const paths = [], service = [];
    forEachFootway(lanes, (...lane) => paths.push(lane));
    for (let i = 0; i < layers.transportation.length; i++) {
      const f = layers.transportation.feature(i);
      if (f.type !== 2 || f.properties.class !== "service") continue;
      for (const line of f.loadGeometry())
        for (let j = 1; j < line.length; j++)
          service.push([line[j - 1].x, line[j - 1].y, line[j].x, line[j].y].map((v) => (v * tileSize) / f.extent));
    }
    const span = ([a, b, u, v], x, z) => {
      const d = Math.hypot(u - a, v - b) || 1, t = Math.max(0, Math.min(d, ((x - a) * (u - a) + (z - b) * (v - b)) / d));
      return Math.hypot(a + (t * (u - a)) / d - x, b + (t * (v - b)) / d - z);
    };
    // Service lanes cross yards and quays without a kerb.
    const kerb = (x, z) => occupied(x, z) && !service.some((line) => span(line, x, z) < 2.2);
    const roof = (x, z) => x >= 0 && z >= 0 && x < tileSize && z < tileSize && heights[roofCell(x, z)] > 0;
    const seated = new Set([kit.planter]), told = (seats[key] ?? []).filter((r) => r[2] === kit.planter);
    const lost = pieces.get(key).filter(({ kind, x, z }) => {
      if (!seated.has(kind) || told.some(([u, v]) => Math.hypot(u - x, v - z) < 3.1)) return false;
      const lawn = inside(lawns, x, z);
      for (let d = 0.5; d <= 6.5; d += 0.5)
        for (let i = 0; i < 24; i++) {
          const u = x + d * Math.cos((i * Math.PI) / 12), v = z + d * Math.sin((i * Math.PI) / 12);
          if (kerb(u, v) || roof(u, v) || inside(water, u, v) || inside(lawns, u, v) !== lawn) return false;
        }
      for (let i = 0; i < trees.length; i += 5) if (Math.hypot(trees[i] - x, trees[i + 1] - z) < 6.5) return false;
      return !inside(parks, x, z) || !paths.some((path) => span(path, x, z) < 6.5);
    });
    assert.deepEqual(lost.map(({ x, z, kind }) => [x, z, kind]), []);
  });

test("the worker models every look that a tile can ask for", async () => {
  const { kitModels, lampSheet, lookOf, modelKey } = await import("../presentation/street-kit-models.js");
  const { platformFurniture } = await import("../platform-furniture.js");
  const tiles = [...pieces.values(), ...platformFurniture().values()];
  const models = kitModels(tiles);
  for (const rows of tiles)
    for (const { kind, variant } of rows)
      for (const fine of [false, true]) {
        const { points, corners, count } = models.get(modelKey(kind, lookOf(kind, variant), fine));
        assert(count > 0 && points.length === 12 * count);
        assert(corners.every((i) => i < count));
      }
  // A planter follows the trees: earth in winter, leaves in May, then flowers.
  const { growthAt, surface } = await import("../presentation/street-kit-models.js");
  const { seasonAt } = await import("../domain/season.js");
  const leaves = (month, day, fine) => {
    const growth = growthAt(seasonAt(Date.UTC(2026, month - 1, day)));
    const { points } = models.get(modelKey(kit.planter, lookOf(kit.planter, 5, growth), fine));
    let green = 0, bloom = 0;
    for (let k = 0; k < points.length; k += 12) if (points[k + 9] === surface.leaf) points[k + 7] > points[k + 6] ? green++ : bloom++;
    return [green > 0, bloom > 0];
  };
  for (const fine of [false, true]) {
    for (const [month, day] of [[12, 24], [1, 31], [3, 31], [11, 15]]) assert.deepEqual(leaves(month, day, fine), [false, false], `${month} ${day}`);
    assert.deepEqual(leaves(5, 14, fine), [true, false]);
    assert.deepEqual(leaves(7, 1, fine), [true, true]);
  }
  // Terraces stand outside from May to October, and never in snow.
  const { standsOut } = await import("../presentation/street-kit-models.js");
  const out = (month, day, snowy = false) => standsOut(kit.terrace, growthAt(seasonAt(Date.UTC(2026, month - 1, day))), snowy);
  for (const [month, day] of [[12, 24], [2, 1], [4, 1], [11, 15]]) assert.equal(out(month, day), false, `${month} ${day}`);
  for (const [month, day] of [[5, 20], [7, 1], [9, 30]]) assert.equal(out(month, day), true, `${month} ${day}`);
  assert.equal(out(7, 1, true), false);
  assert(standsOut(kit.bench, 0, true));
  // The live season reaches the planters in the form that lighting.js keeps it.
  const { season, setSkyTime } = await import("../lighting.js");
  for (const [month, stage] of [[11, 0], [6, 2]]) {
    setSkyTime(Date.UTC(2026, month, 24, 12));
    assert.equal(growthAt(season.value), stage);
  }
  const { position, facing, pigment, index } = lampSheet();
  assert.equal(facing.length, pigment.length);
  assert.equal(3 * facing.length, 4 * position.length);
  assert(index.length % 3 === 0 && index.every((i) => 3 * i < position.length));
});
