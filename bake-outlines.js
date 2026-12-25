// node bake-outlines.js writes public/monuments.bin
// A few hundred triangles for each modelled monument. Run it again when a
// model, its place or its lamps change; tests/outlines.test.js checks.
import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { bounds, localTile } from "./domain/grid.js";
import { outlined } from "./domain/monuments.js";
import { farIndex } from "./monument-parts.js";
import { monumentTile } from "./monument-meshes.js";
import { subdivisions } from "./surface.js";
import { columns, unpack } from "./terrain-grid.js";

// Each component on its own, as steps from one point to the next.
function planes(Kind, list, size) {
  const out = new Kind(list.length), n = list.length / size;
  for (let k = 0; k < size; k++) for (let i = 0; i < n; i++) out[k * n + i] = list[i * size + k] - (i ? list[(i - 1) * size + k] : 0);
  return out;
}
// These stand in front in the opening view, where the model replaces the outline
// before everybody's eyes. With fewer triangles the cathedral loses its corner
// towers, the parliament its columns and the rows of solar panels run together.
const finer = { "helsinki-cathedral": 4300, "music-centre": 1000, parliament: 2500, oodi: 1500 };
export function bakeOutlines(sites = outlined) {
  const { heights } = unpack(gunzipSync(readFileSync("public/terrain.bin")));
  const colours = [], position = [], normal = [], finish = [], index = [], parts = [];
  for (const site of sites) {
    const [x, z] = localTile(site.tile), grid = [];
    for (let j = 0; j <= subdivisions; j++) for (let i = 0; i <= subdivisions; i++)
      grid.push(heights[((z - bounds.north) * subdivisions + j) * columns + (x - bounds.west) * subdivisions + i] * 0.1);
    const { mesh, finishes: { palette } } = monumentTile([site], grid, undefined, true), [part] = mesh.parts, { array: points } = mesh.attributes.position;
    const normals = Float32Array.from(mesh.attributes.normal.array, (v) => v / 127).filter((_, i) => i % 4 < 3);
    const packed = mesh.attributes.finish.array, ids = packed.filter((_, i) => i % 4 === 0);
    const near = mesh.index.slice(part.near[0], part.near[0] + part.coarse);
    // Coarser cells until the outline is light enough for its size.
    const budget = finer[site.id] ?? 420 + part.radius * 6;
    let list = near, cell = 0.8;
    while (list.length / 3 > budget && cell < 4) { cell *= 1.15; list = farIndex(points, normals, ids, near, cell); }
    const seen = new Map(), c = Math.cos(site.survey.yaw), s = Math.sin(site.survey.yaw), start = index.length;
    const place = (o) => [site.survey.x + c * points[o] + s * points[o + 2], points[o + 1], site.survey.z + c * points[o + 2] - s * points[o]];
    for (const v of list) {
      if (!seen.has(v)) {
        seen.set(v, position.length / 3);
        position.push(...place(v * 3).map((n) => Math.round(n * 10)));
        const [nx, ny, nz] = normals.slice(v * 3, v * 3 + 3), colour = [...palette.slice(ids[v] * 4, ids[v] * 4 + 4)];
        normal.push(...[c * nx + s * nz, ny, c * nz - s * nx, 0].map((n) => Math.round(n * 127)));
        let id = colours.findIndex((k) => k.every((n, i) => n === colour[i]));
        if (id < 0) id = colours.push(colour) - 1;
        // Sixteen steps of shade and light pack far better.
        finish.push(id, ...[1, 2, 3].map((k) => Math.round(packed[v * 4 + k] / 17) * 17));
      }
      index.push(seen.get(v));
    }
    const [mx, my, mz] = part.centre;
    parts.push({ site: site.id, centre: [site.survey.x + c * mx + s * mz, my, site.survey.z + c * mz - s * mx].map((n) => +n.toFixed(1)), radius: +part.radius.toFixed(1), range: [start, index.length - start] });
  }
  if (position.length / 3 > 65535) throw Error("Too many outline points");
  // Pad the header so that every array starts on its own alignment.
  let header = JSON.stringify({ colours, parts, vertices: position.length / 3, indices: index.length });
  header += " ".repeat((4 - Buffer.byteLength(header) % 4) % 4);
  const size = Buffer.alloc(4);
  size.writeUInt32LE(Buffer.byteLength(header));
  return Buffer.concat([size, Buffer.from(header), ...[planes(Int16Array, position, 3), planes(Int8Array, normal, 4), planes(Uint8Array, finish, 4), planes(Uint16Array, index, 1)].map((a) => Buffer.from(a.buffer))]);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync("public/monuments.bin", bakeOutlines());
