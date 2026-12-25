import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { PbfReader } from "pbf";
import { VectorTile } from "@mapbox/vector-tile";
import { extrude } from "../buildings.js";
import { sampleTile } from "../surface.js";
import { tileProps } from "../tile-props.js";
import { localTile, tileSize } from "../domain/grid.js";
import { clearance, freePlace, trackDistance, trackPieces } from "../domain/track-room.js";
import { layTracks, sampleStep, trackPoint, way, wayAt } from "../domain/metro-line.js";

const canopies = JSON.parse(readFileSync("public/canopies.json"));
const flat = sampleTile(0, 0, () => 0);
const half = 0.069;
const packed = readFileSync("public/metro.bin");
const line = layTracks(packed.buffer.slice(packed.byteOffset, packed.byteOffset + packed.length)).flatMap((track) =>
  Array.from({ length: track.count - 1 }, (_, i) => i * sampleStep).filter((s) => wayAt(track, s) < way.tunnel)
    .map((s) => [...trackPoint(track, s, []), ...trackPoint(track, s + sampleStep, [])]));
// The columns of the open roofs of a tile: the foot of each stands a metre under the floor.
function columns(key, tracks, shifted) {
  const layers = new VectorTile(new PbfReader(readFileSync(`public/tiles/${key}.pbf`))).layers;
  const props = tileProps(key), mask = `public/city/${key}.mask`;
  const town = { x: 0, z: 0, tops: props.heights, tracks: tracks && trackPieces(layers.transportation, tileSize), shifted };
  const { openings } = extrude(layers.building, key, flat, existsSync(mask) ? readFileSync(mask) : null, canopies[key], props.finishes, props.ridges, props.roofs, town);
  const found = new Map();
  for (const list of openings?.values() ?? [])
    for (let i = 0; i < (list?.length ?? 0); i += 2) found.set(list[i] + "," + list[i + 1], [list[i], list[i + 1]]);
  return { found: [...found.values()], pieces: trackPieces(layers.transportation, tileSize) };
}

test("no column of an open roof stands in the way of a train, a metro or a tram", () => {
  const counts = { "left out": 0, moved: 0, roof: 0 };
  let kept = 0, before = 0, closest = Infinity, metroClosest = Infinity;
  for (const file of readdirSync("public/tiles").filter((name) => name.endsWith(".pbf"))) {
    const key = file.slice(0, -4);
    if (!canopies[key]?.length) continue;
    const [column, row] = localTile(key), ox = column * tileSize, oz = row * tileSize;
    before += columns(key).found.length;
    const { found, pieces } = columns(key, true, (what) => counts[what]++);
    kept += found.length;
    for (const [x, z] of found) {
      closest = Math.min(closest, trackDistance(pieces, x, z) - half);
      metroClosest = Math.min(metroClosest, trackDistance(line, x + ox, z + oz) - half);
    }
  }
  console.log(`Columns of open roofs: ${before} without tracks, ${counts.moved} moved, ${counts["left out"]} left out, ${kept} stand. ${counts.roof} roofs without any are not drawn.`);
  console.log(`Closest to a mapped track ${closest.toFixed(2)} m, to the line of the metro ${metroClosest.toFixed(2)} m.`);
  assert(counts.moved + counts["left out"] > 0 && kept > before / 2);
  assert(closest >= clearance);
  assert(counts.roof < 5);
  // The bodies of the metro are 3.2 m wide.
  assert(metroClosest > 1.7);
});

test("a column gives way along its edge, and is left out where the track runs under all of it", () => {
  const place = (t) => [20 * t, 0], across = [[5, -9, 5, 9]], along = [[-9, 0.5, 40, 0.5]];
  const t = freePlace(across, place, 0.25, 0.25, 20, half);
  assert(Math.abs(20 * t - 5) >= clearance && Math.abs(20 * t - 5) <= 2.5 + 1e-9);
  assert.equal(freePlace(along, place, 0.5, 0.25, 20, half), undefined);
  assert.equal(freePlace(across, place, 0.75, 0.25, 20, half), 0.75);
});
