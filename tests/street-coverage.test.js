// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { retirementRange, streetRequests, streetRadius } from "../domain/street-coverage.js";
import { bounds, tileSize, tileKey, stationTile } from "../domain/grid.js";
import { regionalTileURL } from "../domain/map-source.js";

const ready = () => true;
const view = {
  x: 0,
  z: 0,
  quality: 1,
  compact: false,
  visible: ready,
  terrainReady: ready,
};

test("radius search agrees with exhaustive city coverage across seams, corners and wider views", () => {
  for (const [x, z] of [
    [0, 0],
    [-1, -1],
    [0.5, -1.5],
    [bounds.west, bounds.north],
    [bounds.east, bounds.south],
    [bounds.east + 2, bounds.north + 1],
  ]) {
    for (const radius of [streetRadius(0.7), streetRadius(1), tileSize * 6]) {
      const expected = new Set();
      for (let i = bounds.west; i < bounds.east; i++)
        for (let j = bounds.north; j < bounds.south; j++)
          if (Math.hypot(i + 0.5 - x, j + 0.5 - z) * tileSize <= radius)
            expected.add(tileKey(i, j));
      const rows = streetRequests({
        ...view,
        x: x * tileSize,
        z: z * tileSize,
        radius,
      });
      assert.equal(rows.length, expected.size);
      assert.deepEqual(new Set(rows.map((r) => r.key)), expected);
    }
  }
});

test("near streets stay behind the camera, distant streets require visibility and terrain", () => {
  const rows = streetRequests({
    ...view,
    radius: streetRadius(1),
    visible: (cx) => cx > 0,
    terrainReady: (x, y) => x !== 0 || y !== 0,
  });
  assert(!rows.some((r) => r.key === stationTile));
  assert(rows.some((r) => r.x === -1 && r.y === -1));
  assert(!rows.some((r) => r.x === -2));
  assert(rows.some((r) => r.x === 1));
});

test("worker requests switch from bundled to regional data at the survey boundary", () => {
  const rows = streetRequests({
    ...view,
    x: 4 * tileSize,
    radius: tileSize,
    compact: true,
  });
  const west = rows.find((r) => r.x === 3 && r.y === 0);
  const east = rows.find((r) => r.x === 4 && r.y === 0);
  assert(west.local && !east.local);
  assert.equal(west.url, "/tiles/" + tileKey(3, 0) + ".pbf");
  assert.equal(east.url, regionalTileURL(4, 0));
  assert(rows.every((r) => r.compact && r.quality === 1));
});

test("what is asked for is not let go of at once, at any quality", () => {
  for (const compact of [true, false]) for (const quality of [0, .5, .79, .8, 1, 1.5]) {
    const keep = retirementRange(quality, compact);
    assert.ok(keep >= streetRadius(quality) + 300, `${quality} ${compact}: ${keep}`);
    // A slow spell alone throws nothing away on a computer.
    if (!compact) assert.equal(keep, retirementRange(1, false));
  }
});
