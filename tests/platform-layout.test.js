// One of the quick checks: npm run test:contracts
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
    assert(
      column >= 0 && column < atlas.columns && row >= 0 && row < atlas.rows,
    );
    const cell = row * atlas.columns + column;
    assert(!used.has(cell));
    used.add(cell);
  }
  assert.throws(() => platformAtlas([1, 1]), /Duplicate/);
});

import { roads } from "../road-strips.js";
import { strip, stripType, vertexStride } from "../domain/street-strips.js";
import { sampleTile } from "../surface.js";
import { roadMesh } from "../tile-bounds.js";

// A terminal vertex measures signed metres from its own buffer. Check the
// interpolated coordinate even where the terrain splits a long track.
function checkRailContacts(rails, expected) {
  const raw = roads(layer, [], stationTile, rails).road;
  const { road } = roadMesh(
    raw,
    sampleTile(0, 0, (x, z) => x / 80 + z / 55),
  );
  const found = new Set();
  for (let i = 0; i < road.length; i += vertexStride) {
    if (stripType(road[i + 5]) !== strip.terminal) continue;
    const x = road[i],
      z = road[i + 2],
      along = road[i + 4];
    const track = rails.find(
      (t) =>
        t.stop &&
        Math.abs((x - t.stop.x) * t.ux + (z - t.stop.z) * t.uz - along) <
          0.001 &&
        Math.abs((x - t.stop.x) * t.uz - (z - t.stop.z) * t.ux) < 2,
    );
    assert(track, "stray buffer shading");
    found.add(track.stop.id);
  }
  assert.deepEqual(found, new Set(expected.map((t) => t.stop.id)));
}
test("rail shading follows each surveyed buffer through reordering, movement and removal", () => {
  checkRailContacts(surveyed.toReversed(), surveyed);
  const moved = structuredClone(surveyed);
  for (const [i, t] of moved.entries()) {
    t.stop.x += t.ux * i * 0.25;
    t.stop.z += t.uz * i * 0.25;
  }
  delete moved[0].stop;
  checkRailContacts(moved, moved.slice(1));
  checkRailContacts([], []);
});

import {
  hall,
  hallCorners,
  hallFrame,
  hallPosition,
  hallLamps,
} from "../domain/station-hall.js";
import { trackEndGeometry, endFinish } from "../track-end-geometry.js";
import { railAxis, terminalTrack } from "../domain/platform-layout.js";

test("reversed paths keep the matching stop and a branch at the same endpoint stays independent", () => {
  const north = { x: 1, y: 0 },
    south = { x: 6, y: 90 };
  const track = { ...railAxis([north, south], 2), stop: { id: 345 } };
  assert.equal(terminalTrack([track], [south, north], 2), track);
  assert.equal(
    terminalTrack([track], [{ ...north, x: 3 }, south], 2),
    undefined,
  );
  assert.equal(railAxis([north, north], 2), undefined);
});

test("the western hall and its actual ceiling fixtures share the survey frame", () => {
  const west = hallPosition(...hallCorners[0]);
  assert(Math.abs(west.x + hall.width) < 1e-10 && Math.abs(west.z) < 1e-10);
  assert.throws(
    () =>
      hallFrame([
        [1, 1],
        [1, 1],
        [2, 2],
      ]),
    /survey/,
  );
  const mesh = trackEndGeometry(surveyed, () => 0);
  const { position, finish } = mesh.attributes;
  const materials = new Set(Object.values(endFinish));
  const fixtures = new Map();
  for (let i = 0; i < position.count; i++) {
    const material = finish.getX(i);
    assert(materials.has(material));
    if (material !== endFinish.lamp) continue;
    const { x, z } = hallPosition(position.getX(i), position.getZ(i));
    const col = Math.round((hallLamps.firstX - x) / hallLamps.across);
    const row = Math.round((z - hallLamps.firstZ) / hallLamps.along);
    assert(
      col >= 0 && col < hallLamps.columns && row >= 0 && row < hallLamps.rows,
    );
    const key = col + "," + row;
    const bounds = fixtures.get(key) ?? [
      Infinity,
      -Infinity,
      Infinity,
      -Infinity,
    ];
    fixtures.set(key, [
      Math.min(bounds[0], x),
      Math.max(bounds[1], x),
      Math.min(bounds[2], z),
      Math.max(bounds[3], z),
    ]);
  }
  assert.equal(fixtures.size, 48);
  for (const [key, [left, right, start, end]] of fixtures) {
    const [col, row] = key.split(",").map(Number);
    assert(
      Math.abs(
        (left + right) / 2 - (hallLamps.firstX - col * hallLamps.across),
      ) < 0.0001,
    );
    assert(
      Math.abs((start + end) / 2 - (hallLamps.firstZ + row * hallLamps.along)) <
        0.0001,
    );
  }
  mesh.dispose();
});
