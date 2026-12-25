// Counts, over all walking lanes of the bundled city, where a walker would pass through
// a trunk, a lamp post, a traffic light or a piece of street furniture.
//   node tools/solid-lanes.js [tile ...]
// Trees, lamps and masts are placed as the tile worker does it, without a browser.
// Somebody walks every lane on the middle and on both edges, once with nothing solid
// and once as the crowd does. Steering between people is not part of it.
import { readFileSync as read } from "node:fs";
import { extrude } from "../buildings.js";
import { tileLayers } from "../building-survey.js";
import { catenaryData } from "../catenary.worker.js";
import { clearFootprints, footprintBlocked, skirtFootprints } from "../domain/footprints.js";
import { forEachFootway, footwayRoom } from "../domain/footway.js";
import { localTile, stationTile, tileSize } from "../domain/grid.js";
import { bundledKeys } from "../domain/map-source.js";
import { unpackKit } from "../domain/street-kit.js";
import { footways } from "../footways.js";
import { roads } from "../road-strips.js";
import { publishPavement } from "../simulation/pavement.js";
import { stationTracks } from "../station.js";
import { sampleTile } from "../surface.js";
import { loadTerrain } from "../terrain.js";
import { tileProps } from "../tile-props.js";
import { plantTrees } from "../tree-register.js";
import { publishTrunks } from "../trunks.js";

globalThis.fetch = async (path) => new Response(read("public" + path));
await loadTerrain();
const json = (name) => JSON.parse(read(`public/${name}.json`)), canopies = json("canopies"), counts = json("trees/index");
const flat = sampleTile(0, 0, () => 0), tiles = new Map();
publishTrunks(tiles, tileSize);
const kit = read("public/street-kit.bin");
publishPavement(unpackKit(kit.buffer.slice(kit.byteOffset, kit.byteOffset + kit.length)).pieces);

const step = 0.06, dt = step / 1.3, ease = Math.exp(-6.4 * dt);
const total = { tiles: 0, lanes: 0, metres: 0, pieces: 0, before: 0, lanesBefore: 0, after: 0, jumps: 0, held: 0 }, places = [], ways = [];
const asked = process.argv.slice(2);
for (const key of asked.length ? asked : bundledKeys()) {
  const layers = tileLayers(key), props = tileProps(key), [col, row] = localTile(key), ox = col * tileSize, oz = row * tileSize;
  let mask;
  try { mask = read(`public/city/${key}.mask`); } catch { /* outside the survey */ }
  const { heights } = layers.building ? extrude(layers.building, key, flat, mask, canopies[key], props.finishes, props.ridges, props.roofs, { x: 0, z: 0, tops: props.heights }) : {};
  const { road, occupied, curb } = roads(layers.transportation, props.lamps, key, key === stationTile ? stationTracks(layers.transportation, tileSize) : null);
  const register = counts[key] && new DataView(new Uint8Array(read(`public/trees/${key}.bin`)).buffer);
  const grove = plantTrees(register, props.grove, heights, undefined, occupied, props.yards), posts = [];
  for (let i = 0; i < curb.length; i += 3) posts.push(curb[i], curb[i + 1]);
  for (let i = 0; i < props.masts?.length; i += 4) posts.push(props.masts[i] / 10, props.masts[i + 1] / 10);
  const wires = catenaryData(road, flat, heights, curb);
  for (let i = 0; i < wires.length; i += 8) if (wires[i + 7] === 1 && wires[i + 4] - wires[i + 1] > 3) posts.push(wires[i], wires[i + 2]);
  tiles.set(key, { x: col, y: row, grove, posts });
  total.tiles++;
  total.pieces += grove.length / 5 + posts.length / 2;
  ways.push([ox, oz, footways(layers.transportation, key, heights)]);
}
// Only now, because a post beside the seam counts in both tiles.
for (const [ox, oz, lanes] of ways) {
  forEachFootway(lanes, (x, z, u, v, density, raise) => {
    const length = Math.hypot(u - x, v - z), dx = (u - x) / length, dz = (v - z) / length, room = footwayRoom(density);
    if (!(length > 0.3) || raise > 0.6) return;
    total.lanes++;
    let hit = false;
    for (const side of [-room, 0, room]) {
      total.metres += length;
      const p = { dx, dz, raise, length, seated: false, locked: false };
      let lastAx, lastX;
      for (let d = 0; d <= length; d += step) {
        p.ax = ox + x + dx * d + dz * side;
        p.az = oz + z + dz * d - dx * side;
        if (footprintBlocked(p.ax, p.az, -0.01)) { total.before++; hit = true; }
        skirtFootprints(p);
        const had = lastX && [p.px, p.pz];
        p.px = p.ax + (lastX ? (p.px - lastAx[0]) * ease : 0);
        p.pz = p.az + (lastX ? (p.pz - lastAx[1]) * ease : 0);
        clearFootprints([p]);
        lastAx = [p.ax, p.az];
        lastX = true;
        if (footprintBlocked(p.px, p.pz, -0.01)) { total.after++; if (places.length < 40) places.push([p.px, p.pz].map((n) => n.toFixed(1)).join(",")); }
        if (had && Math.hypot(p.px - had[0], p.pz - had[1]) > 0.25) total.jumps++;
        if (Math.hypot(p.px - p.ax, p.pz - p.az) > 1.5) total.held++;
      }
    }
    if (hit) total.lanesBefore++;
  });
}
console.log(JSON.stringify(total), "\nsteps of", step, "m; still inside:", places.join(" ") || "none");
if (total.after) process.exitCode = 1;
