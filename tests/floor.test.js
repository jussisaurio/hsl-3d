// Feet stand on what is drawn. Every surface of the waterfront that lies open and
// level and that a walker could step onto has to answer in standingAt().
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { harborMeshes } from "../harbor-meshes.js";
import { shoreMeshes } from "../shore-meshes.js";
import { deckMeshes } from "../deck-meshes.js";
import { addDecks } from "../deck-height.js";
import { floorAt, floorNear, floorsLaid, layFloor, packFloor } from "../floor-grid.js";
import { walkingSurface } from "../island-spans.js";
import { spans } from "../bridge-model.js";
import { heightAt, loadTerrain, standingAt, topAt, useDecks } from "../terrain.js";

const original = globalThis.fetch;
globalThis.fetch = async (p) => new Response(await readFile("public" + p));
await loadTerrain();
globalThis.fetch = original;
const read = async (name) => JSON.parse(await readFile(`public/${name}.json`));
const sets = {};
for (const [name, make] of [["harbor", harborMeshes], ["shore", shoreMeshes], ["decks", deckMeshes]])
  sets[name] = [...make(await read(name), heightAt)].filter(Boolean);
useDecks(addDecks(await read("decks")));

// The highest drawn face over each square of 50 cm, with the size of its triangle.
function drawn(parts) {
  const seen = new Map();
  for (const { xyz, index, finish } of parts) for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => { const v = 3 * index[i + k]; return [xyz[v], xyz[v + 1], xyz[v + 2]]; });
    const ux = b[0] - a[0], uz = b[2] - a[2], vx = c[0] - a[0], vz = c[2] - a[2], area = ux * vz - uz * vx;
    if (Math.abs(area) < 0.02) continue;
    for (let p = Math.ceil(2 * Math.min(a[0], b[0], c[0])); p <= 2 * Math.max(a[0], b[0], c[0]); p++)
      for (let q = Math.ceil(2 * Math.min(a[2], b[2], c[2])); q <= 2 * Math.max(a[2], b[2], c[2]); q++) {
        const px = p / 2 - a[0], pz = q / 2 - a[2], s = (px * vz - pz * vx) / area, t = (ux * pz - uz * px) / area;
        if (s < 0 || t < 0 || s + t > 1) continue;
        const y = a[1] + s * (b[1] - a[1]) + t * (c[1] - a[1]), key = p + "," + q, last = seen.get(key);
        if (!last || y > last.y) seen.set(key, { x: p / 2, z: q / 2, y, kind: finish[index[i]] });
      }
  }
  return seen;
}
// Where the neighbours are as high, something wide enough for feet is drawn.
function open(seen, { x, z, y }) {
  for (const [u, v] of [[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]]) {
    const other = seen.get(2 * (x + u) + "," + 2 * (z + v));
    if (!other || Math.abs(other.y - y) > 0.2) return false;
  }
  return true;
}
// On a bridge the question is whether its deck carries, not who passes below.
function wrong(seen, feetAt) {
  const places = [];
  for (const p of seen.values()) {
    const feet = feetAt(p.x, p.z), off = p.y - feet;
    if (off > 0.06 && off < 0.9 && open(seen, p)) places.push([p.x, p.z, +off.toFixed(2), p.kind]);
  }
  return places;
}

test("piers, quays, bridges and shore carry whoever stands on them", () => {
  const before = floorsLaid();
  const feet = (name) => (name === "decks" ? topAt : standingAt);
  // Loose boulders and what is fixed to a quay are things, not ground.
  const ground = (name, parts) => parts.filter((part) => !(name === "shore" && part.reach === 240) && !part.detail);
  const all = Object.fromEntries(Object.entries(sets).map(([name, parts]) => [name, drawn(ground(name, parts))]));
  const bare = Object.fromEntries(Object.entries(all).map(([name, seen]) => [name, wrong(seen, feet(name)).length]));
  for (const [name, parts] of Object.entries(sets)) layFloor(name, packFloor(parts, heightAt));
  assert(floorsLaid() > before);
  for (const [name, seen] of Object.entries(all)) {
    const places = wrong(seen, feet(name));
    console.log(`${name}: ${seen.size} squares drawn, ${bare[name]} above the feet without floors, ${places.length} with them`);
    if (process.env.WHY) { const by = {}; for (const [x, z, d, k] of places) { const e = by[k] ??= { n: 0, max: 0, at: [] }; e.n++; e.max = Math.max(e.max, d); if (e.n % 97 === 1 && e.at.length < 4) e.at.push([x, z, d]); } console.log(JSON.stringify(by)); }
    assert(places.length <= seen.size * 0.002, `${name}: ${places.length} squares, for example ${places.slice(0, 5).join(" | ")}`);
  }
});

test("a slope ends at the edge of a quay", () => {
  const out = [0, 0, 0], [s] = spans.slice(1), at = (t, k) => [s.x + t * s.u - k * s.v, s.z + t * s.v + k * s.u];
  for (let t = 1; t < s.d; t++) for (const k of [0, s.r - 0.05, 0.05 - s.r]) {
    walkingSurface(...at(t, k), out);
    assert(out[0] > 2 && Math.abs(out[1]) < 0.3 && Math.abs(out[2]) < 0.3, `${t} ${k} ${out}`);
  }
});

test("coincident decks and colliding horizontal keys still share only identical corners", () => {
  const xyz = Float32Array.of(0, 2, 1, 1 / 65536, 2, 0, 2, 2, 0, 0, 3, 1);
  const part = { xyz, index: Uint16Array.of(0, 1, 2, 3, 1, 2, 0, 1, 2), treads: [0, 9] };
  const floor = packFloor([part], () => 0);
  assert.deepEqual(floor.xyz, xyz);
  assert.deepEqual(floor.corners, part.index);
});

test("a floor can be laid again and taken away", () => {
  const xyz = Float32Array.of(5e4, 3, 5e4, 5e4 + 4, 3, 5e4, 5e4, 3, 5e4 + 4), part = { xyz, index: Uint16Array.of(0, 1, 2), treads: [0, 3] };
  const high = { ...part, xyz: xyz.map((v, i) => (i % 3 === 1 ? 4 : v)) }, low = () => 0;
  layFloor("a", packFloor([part], low));
  assert.equal(floorAt(5e4 + 1, 5e4 + 1, 0), 3);
  assert.equal(floorAt(5e4 + 1, 5e4 + 1, 9), 9);
  assert.equal(floorAt(5e4 + 3, 5e4 + 3, 0), 0);
  assert.equal(standingAt(5e4 + 1, 5e4 + 1), Math.max(3, heightAt(5e4 + 1, 5e4 + 1)));
  layFloor("a", packFloor([high], low));
  assert.equal(floorAt(5e4 + 1, 5e4 + 1, 0), 4);
  layFloor("a");
  assert.equal(floorNear(5e4 + 1, 5e4 + 1), false);
  // Under water, under the terrain and too steep.
  assert.equal(packFloor([part], () => 5).xyz.length, 0);
  assert.equal(packFloor([{ ...part, xyz: Float32Array.of(0, 0, 0, 1, 3, 0, 0, 0, 1) }], low).xyz.length, 0);
});

test("whoever asks for the ground says on which level", () => {
  // How many arguments each call needs. A missing one would throw in the running city.
  const needs = { surfaceAt: 4, freeCameraGround: 3, wayGround: 4 };
  const files = execFileSync("git", ["ls-files", "*.js", ":!tests"], { encoding: "utf8" }).trim().split("\n").filter((f) => !f.startsWith("public/") && existsSync(f));
  let calls = 0;
  for (const file of files) {
    const code = readFileSync(file, "utf8").replace(/\/\/.*/g, "");
    for (const [name, least] of Object.entries(needs)) for (const { index } of code.matchAll(RegExp(`(?<!function )\\b${name}\\(`, "g"))) {
      let depth = 0, count = 1, spread = false;
      for (let i = index + name.length; ; i++) {
        if ("([{".includes(code[i])) depth++;
        else if (")]}".includes(code[i])) { if (!--depth) break; }
        else if (code[i] === "," && depth === 1) count++;
        else if (code.startsWith("...", i)) spread = true;
      }
      calls++;
      assert(spread || count >= least, `${file}: ${code.slice(index, index + 60)}`);
    }
  }
  assert(calls > 20);
});
