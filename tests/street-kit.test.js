import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { kit, footprints, packKit, unpackKit } from "../domain/street-kit.js";
import { furnish } from "../bake-street-kit.js";
import { roads } from "../road-strips.js";
import { footways } from "../footways.js";
import { forEachFootway } from "../domain/footway.js";
import { tileSize, localTile } from "../domain/grid.js";
import { roofCell } from "../domain/roof-grid.js";
import { walkingProfile } from "../domain/street.js";

const bytes = readFileSync("public/street-kit.bin");
const { names, pieces } = unpackKit(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
const stops = JSON.parse(readFileSync("public/stops.json"));
const crossings = JSON.parse(readFileSync("public/crossings.json"));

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
    const layer = new VectorTile(new PbfReader(readFileSync(`public/tiles/${key}.pbf`))).layers.transportation;
    const { occupied, curb } = roads(layer, JSON.parse(readFileSync(`public/props/${key}.json`)).lamps, key);
    const mask = readFileSync(`public/city/${key}.mask`);
    const lanes = [];
    forEachFootway(footways(layer, key, mask), (...lane) => lanes.push(lane));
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
