import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { stationTracks } from "../station.js";
import { stationTile, tileSize } from "../domain/grid.js";

const layer = new VectorTile(
  new PbfReader(readFileSync("public/tiles/" + stationTile + ".pbf")),
).layers.transportation;
const surveyed = stationTracks(layer, tileSize);
function withoutOneTrack() {
  const features = Array.from({ length: layer.length }, (_, i) =>
    layer.feature(i),
  );
  const missing = surveyed[0];
  const rest = features.map((f) => ({
    properties: f.properties,
    extent: f.extent,
    loadGeometry: () =>
      f
        .loadGeometry()
        .filter(
          (line) =>
            !line.some(
              (p) =>
                Math.hypot(
                  (p.x * tileSize) / f.extent - missing.x,
                  (p.y * tileSize) / f.extent - missing.z,
                ) < 0.001,
            ),
        ),
  }));
  return stationTracks(
    { length: rest.length, feature: (i) => rest[i] },
    tileSize,
  );
}
test("a missing mapped rail leaves other buffer stops intact", () => {
  const remaining = withoutOneTrack();
  assert.equal(remaining.length, surveyed.length - 1);
  assert.deepEqual(
    remaining.map((t) => t.stop?.id),
    surveyed.slice(1).map((t) => t.stop.id),
  );
});

import { faces } from "../central-layout.js";
import { platformFaces, registerTracks } from "../domain/platform-layout.js";
import { platformSpan } from "../platform-profile.js";
import { central, inBoardRange } from "../domain/rail-network.js";
const buffers = JSON.parse(readFileSync("central-buffers.json"));
const outlines = JSON.parse(readFileSync("central-platforms.json"));
test("reordered rails and nodes retain the surveyed face and clearance", () => {
  const tracks = structuredClone(surveyed).reverse();
  registerTracks(tracks, buffers.toReversed(), faces);
  assert.deepEqual(tracks.toReversed(), surveyed);
  assert.deepEqual(
    new Set(tracks.map((t) => t.platform)),
    new Set(Object.keys(outlines).map(Number)),
  );
  assert.equal(faces.size, buffers.length);
  for (const t of tracks) {
    const face = faces.get(t.platform);
    assert.equal(t.stop.id, face.buffer);
    for (let z = 1; z < t.z - 6; z += 4) {
      const east = face.side === "east";
      const [left, right] = platformSpan(outlines[t.platform], z, t, east);
      const x = t.x + ((z - t.z) * t.ux) / t.uz;
      const gap = east ? x - right : left - x;
      assert(gap > 1.7 && gap < 2.6);
    }
  }
});
test("nonconsecutive refs, reversed parity, and a duplicate rail isolate the ambiguity", () => {
  const islands = [
    { east: { ref: 42, buffer: 90 }, west: { ref: 7, buffer: 91 } },
  ];
  const layout = platformFaces(islands);
  const a = { x: 10, z: 100, ux: 0, uz: 1 },
    b = { ...a, x: 2 };
  const nodes = [
    [91, 2, 75],
    [90, 10, 75],
  ];
  registerTracks([a, b], nodes, layout);
  assert.equal(a.platform, 42);
  assert.equal(layout.get(a.platform).side, "east");
  assert.equal(layout.get(a.platform).island.west.ref, b.platform);
  const duplicate = { ...a };
  registerTracks([b, a, duplicate], nodes, layout);
  assert(!a.stop && !duplicate.stop);
  assert.equal(b.platform, 7);
  assert.throws(() => platformFaces([...islands, ...islands]), /Duplicate/);
});
test("station board range includes the forecourt and respects the selected station", () => {
  assert(inBoardRange(central, 111, 408, 260));
  assert(!inBoardRange(central, 111, 408, 261));
  const remote = {
    board: { west: 900, east: 980, north: -50, south: 10, maxDistance: 120 },
  };
  assert(inBoardRange(remote, 940, 0, 120));
  assert(!inBoardRange(remote, 111, 408, 12));
});

import { platformAtlas } from "../domain/platform-layout.js";

test("platform plates pack sparse references densely and survive a worker transfer", () => {
  const refs = [31, 2, 900, 14, 8, 24];
  const atlas = structuredClone(platformAtlas(refs));
  assert.deepEqual(atlas, platformAtlas([...refs].reverse()));
  assert.equal(atlas.columns, 3);
  assert.equal(atlas.rows, 3);
  const used = new Set([0]);
  for (const ref of refs) {
    const { column, row } = atlas.cells.get(ref);
    assert(column >= 0 && column < atlas.columns && row >= 0 && row < atlas.rows);
    const cell = row * atlas.columns + column;
    assert(!used.has(cell));
    used.add(cell);
  }
  assert.throws(() => platformAtlas([1, 1]), /Duplicate/);
});
