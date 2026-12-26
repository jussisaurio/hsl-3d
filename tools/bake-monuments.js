// node tools/bake-monuments.js writes public/monuments/
// The modelled landmarks, ready for the graphics card: the light copies of each batch,
// and the full form of each on its own, with the light of the sky and the floodlights
// in every corner. Run it again when a model, its place, its lamps or the terrain
// change; tests/landmark-files.test.js compares.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { bounds, localTile } from "../domain/grid.js";
import { monuments } from "../domain/monuments.js";
import { batches, formPath } from "../presentation/landmark-files.js";
import { monumentForms } from "../monument-meshes.js";
import { sampleTile, step, subdivisions } from "../surface.js";
import { columns, unpack } from "../terrain-grid.js";

// Steps in a metre. Parts lie a few millimetres on each other.
const grain = 1000;
function planes(list, itemSize) {
  const count = list.length / itemSize, steps = new list.constructor(list.length), wide = steps.BYTES_PER_ELEMENT;
  for (let k = 0; k < itemSize; k++) for (let i = 0; i < count; i++) steps[k * count + i] = list[i * itemSize + k] - (i ? list[(i - 1) * itemSize + k] : 0);
  const from = Buffer.from(steps.buffer), out = Buffer.alloc(from.length);
  for (let i = 0; i < steps.length; i++) for (let b = 0; b < wide; b++) out[b * steps.length + i] = from[i * wide + b];
  return out;
}
export function packForm({ index, attributes, ...form }, palette) {
  const { position, normal, uv, finish } = attributes, colours = [], ids = new Map(), own = finish.array.slice();
  for (let i = 0; i < own.length; i += 4) {
    if (!ids.has(own[i])) ids.set(own[i], colours.push([...palette.slice(own[i] * 4, own[i] * 4 + 4)]) - 1);
    own[i] = ids.get(own[i]);
  }
  const lists = [["position", Int32Array.from(position.array, (v) => Math.round(v * grain)), 3], ["normal", normal.array, 4], ["uv", uv.array, 2], ["finish", own, 4], ["index", index, 1]];
  const header = Buffer.from(JSON.stringify({ ...form, grain, colours,
    lists: lists.map(([name, list, itemSize]) => ({ name, kind: list.constructor.name, count: list.length / itemSize, itemSize })) }));
  const size = Buffer.alloc(4);
  size.writeUInt32LE(header.length);
  return Buffer.concat([size, header, ...lists.map(([, list, itemSize]) => planes(list, itemSize))]);
}
// The same heights as heightAt() gives in the browser.
const terrain = () => {
  const { heights } = unpack(gunzipSync(readFileSync("public/terrain.bin")));
  return (x, z) => heights[(Math.round(z / step) - bounds.north * subdivisions) * columns + Math.round(x / step) - bounds.west * subdivisions] * 0.1;
};
// Path and content of every file, not yet compressed.
export function* bakeMonuments() {
  const height = terrain();
  for (const tile of new Set(monuments.map(({ tile }) => tile))) for (const { id, sites } of batches(tile)) {
    const { light, full, finishes: { palette } } = monumentForms(sites, sampleTile(...localTile(tile), height), undefined, sites.map(({ id }) => id));
    yield [formPath(id), packForm(light, palette)];
    for (const one of full) yield [formPath(one.parts[0].site), packForm(one, palette)];
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  rmSync("public/monuments", { recursive: true, force: true });
  mkdirSync("public/monuments", { recursive: true });
  for (const [path, bytes] of bakeMonuments()) {
    const packed = gzipSync(bytes, { level: 9 });
    writeFileSync("public" + path, packed);
    console.log(path, packed.length);
  }
}
