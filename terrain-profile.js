import { tileSize, halfTile } from "./domain/grid.js";
import {
  prepareTerrain,
  terrainGeometry,
  localTerrain,
  clipTerrain,
} from "./terrain-blocks.js";
import { sampleTile } from "./surface.js";
import { Mesh, BufferAttribute, Sphere, Vector3 } from "three";
import { clipSurvey } from "./survey-view.js";
const grid = sampleTile(
  0,
  0,
  (x, z) => Math.sin(x * 0.021) * Math.cos(z * 0.047) * 8,
);
const prepared = prepareTerrain(grid, null, []);
const inputs = Array.from({ length: 96 }, () => structuredClone(prepared));
function old(packet) {
  const g = localTerrain(),
    position = g.attributes.position;
  let lo = Infinity,
    hi = -Infinity;
  for (let i = 0; i < grid.length; i++) {
    let y = grid[i];
    position.setY(i, y);
    lo = Math.min(lo, y);
    hi = Math.max(hi, y);
  }
  g.boundingSphere = new Sphere(
    new Vector3(halfTile, (lo + hi) / 2, halfTile),
    Math.hypot(tileSize, tileSize, hi - lo) / 2 + 0.001,
  );
  g.setAttribute("normal", new BufferAttribute(packet.normal, 4, true));
  const m = new Mesh(g, null);
  clipTerrain(m, grid);
  return m;
}
function current(packet) {
  const m = new Mesh(terrainGeometry(packet), null);
  clipSurvey(m, packet.boxes);
  return m;
}
const samples = [[], []];
for (let r = 0; r < 40; r++)
  for (let k = 0; k < 2; k++) {
    const i = (r + k) % 2;
    const t = performance.now();
    const list = inputs.map(i ? current : old);
    if (r > 7) samples[i].push(performance.now() - t);
    if (list.length !== 96) throw Error();
  }
console.log(samples.map((a) => a.sort((a, b) => a - b)[16]));
