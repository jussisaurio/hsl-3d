import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Scene } from "three";
import { monuments, monumentsIn, modelled, plainWall, replaced } from "../domain/monuments.js";
import { monumentTile } from "../monument-meshes.js";
import { farRange } from "../monument-draw.js";
import { stationTile } from "../domain/grid.js";
import { stationSites } from "../domain/landmarks.js";
import { sampleTile } from "../surface.js";

const grid = sampleTile(0, 0, () => 5);
let finishes;
const built = monuments.map((site) => {
  const result = monumentTile([site], grid, finishes);
  finishes = result.finishes;
  return { site, ...result };
});

test("every monument is found through its own tile", () => {
  for (const site of monuments) assert(monumentsIn(site.tile).includes(site));
  assert.deepEqual(monumentsIn("0-0"), []);
});

for (const { site, mesh } of built) test(site.id + " is one valid mesh with a coarse range", () => {
  const { position, normal, finish } = mesh.attributes, count = finish.array.length / 4;
  assert(position.array.every(Number.isFinite));
  assert.equal(position.array.length, count * 3);
  assert(mesh.index.every((i) => i < count));
  const [{ far, near, coarse }] = mesh.parts;
  assert(coarse > 0 && coarse % 3 === 0 && coarse <= near[1]);
  // The cathedral carries its apostles and capitals.
  assert(near[1] / 3 < (site.id === "helsinki-cathedral" ? 120000 : 50000), near[1] / 3 + " triangles");
  assert(far[1] % 3 === 0 && far[1] / 3 < (site.id === "helsinki-cathedral" ? 21000 : 15500) && far[1] < near[1] * 0.75, far[1] / 3 + " distant triangles");
  let blind = 0;
  for (let i = 0; i < count; i++)
    blind += !(Math.abs(Math.hypot(normal.array[i * 4], normal.array[i * 4 + 1], normal.array[i * 4 + 2]) - 127) < 2);
  // 18 of the 129,714 points of the cathedral have no normal.
  assert(blind <= (site.id === "helsinki-cathedral" ? 18 : 0), blind + " points without a normal");
});

test("a landmark loses triangles only while its cells stay about two pixels wide", () => {
  for (const { site, mesh } of built) {
    const [part] = mesh.parts, lists = [part.far, ...part.stages.map(({ range }) => range), part.near];
    // The stages lie one after the other and fill the index.
    lists.reduce((at, [start, size]) => { assert.equal(start, at, site.id); return at + size; }, 0);
    assert.equal(lists.reduce((sum, [, size]) => sum + size, 0), mesh.index.length);
    const slender = ["central-station-clock", "kamppi-chapel", "stadium-tower"].includes(site.id);
    assert(slender ? part.stages[1].range[1] === part.far[1] : part.stages[1].range[1] < part.far[1] * 0.4, site.id);
    assert.equal(farRange(part, 1), part.far);
    assert.equal(farRange(part, 1.2), part.stages[0].range);
    assert.equal(farRange(part, 2.4), part.stages[1].range);
    // A phone may take cells of three of its pixels.
    assert.equal(farRange(part, 1.6, 3), part.stages[1].range);
    assert.equal(farRange(part, 1.5, 3), part.stages[0].range);
  }
});

test("monuments share one palette", () => {
  // The palette only grows, so the last snapshot serves every earlier mesh.
  const { palette } = built.at(-1).finishes;
  for (const { mesh, finishes: { palette: own } } of built) {
    const ids = mesh.attributes.finish.array;
    for (let i = 0; i < ids.length; i += 4) for (let k = 0; k < 4; k++)
      assert.equal(palette[ids[i] * 4 + k], own[ids[i] * 4 + k]);
  }
});

test("floodlights reach the walls and leave shade", () => {
  for (const { site, mesh } of built) {
    const flood = mesh.attributes.finish.array.filter((_, i) => i % 4 === 2);
    assert(flood.some((v) => v > 90) && flood.some((v) => v < 10), site.id);
  }
});

test("plain walls cover landmark leftovers and spare the houses beside them", () => {
  assert(plainWall(-683, -1450, 28));
  assert(plainWall(-300, 240, 7));
  assert.equal(plainWall(-300, 240, 18), undefined);
  assert.equal(plainWall(731, 437, 10), undefined);
});

test("a tile joins its monuments without moving them", () => {
  const sites = monuments.filter(({ tile }) => tile === monuments[0].tile), { mesh } = monumentTile(sites, grid);
  assert.equal(mesh.parts.length, sites.length);
  const point = (m, i) => {
    const [x, y, z] = m.attributes.position.array.slice(m.index[i] * 3, m.index[i] * 3 + 3), c = Math.cos(m.yaw), s = Math.sin(m.yaw);
    return [m.x + c * x + s * z, y, m.z + c * z - s * x];
  };
  for (const [k, { near, far }] of mesh.parts.entries()) {
    const own = built.find(({ site }) => site.id === sites[k].id).mesh;
    for (const [at, from] of [[near, own.parts[0].near], [far, own.parts[0].far]]) {
      assert.equal(at[1], from[1]);
      for (let i = 0; i < at[1]; i += 997) point(mesh, at[0] + i).forEach((v, d) =>
        assert(Math.abs(v - point(own, from[0] + i)[d]) < 0.01));
    }
  }
});

test("map parts give way only where a model includes them", () => {
  const { survey: { x, z }, tile } = monuments.find(({ id }) => id === "oodi");
  const at = (u, w) => ({ x: x + u + 1216 * Math.ceil(-x / 1216), y: z + w });
  assert(modelled(tile, [at(-20, 0), at(-10, 40)]));
  assert(!modelled(tile, [at(-20, 0), at(60, 40)]));
  assert(!modelled("0-0", [at(-20, 0)]));
  // Nor do balconies, chimneys or skylights of ordinary houses join it.
  assert(replaced(x, z) && plainWall(x - 14, z + 30, 15));
  assert(!replaced(x + 40, z) && !plainWall(x + 40, z, 25));
  assert(!replaced(1158.5, 643.9));
});

test("a tile arriving while a model is placed posts no job twice, and one that leaves is dropped", async () => {
  const { gatherMonuments } = await import("../monuments.js");
  const tiles = [...new Set(monuments.map(({ tile }) => tile))].filter((tile) => tile !== stationTile).slice(0, 2), posted = [], scene = new Scene();
  const real = { fetch: globalThis.fetch, Worker: globalThis.Worker, requestAnimationFrame: globalThis.requestAnimationFrame };
  let worker;
  globalThis.requestAnimationFrame = (frame) => setTimeout(() => frame(performance.now()), 0);
  globalThis.fetch = async () => new Response(readFileSync("public/monuments.bin"));
  globalThis.Worker = class {
    constructor() { worker = this; }
    postMessage(job) { posted.push(job); }
    terminate() {}
  };
  const answer = () => {
    const { key, sites } = posted.at(-1);
    return worker.onmessage({ data: { key, ...monumentTile(sites, grid) } });
  };
  const on = (...keys) => new Map(keys.map((key) => [key, 1]));
  const material = { uniforms: { landmarkFinishes: { value: { image: { data: new Uint8Array(1024) } } } } };
  try {
    const gather = gatherMonuments(scene, material);
    gather(on(tiles[0]));
    // Outlines come first and stay.
    while (!posted.length) await new Promise((done) => setTimeout(done, 1));
    const [outline] = scene.children;
    assert.equal(scene.children.length, 1);
    // The light of the city waits for the last of them.
    assert(gather.coming());
    const first = answer();
    gather(on(...tiles));
    await first;
    assert(gather.coming());
    await answer();
    assert(!gather.coming());
    assert.deepEqual(posted.map(({ key }) => key), tiles);
    assert.equal(scene.children.length, 3);
    const [, , stays] = scene.children;
    gather(on(tiles[1]));
    assert.deepEqual(scene.children, [outline, stays]);
    // The cathedral comes on its own. It also returns if its tile left and came
    // back while the rest was still being built.
    posted.length = 0;
    gather(on(stationTile));
    await answer();
    assert.deepEqual(posted.map(({ sites }) => sites[0].id), ["helsinki-cathedral", "uspenski"]);
    gather(on());
    gather(on(stationTile));
    await answer();
    await answer();
    assert.deepEqual(posted.map(({ sites }) => sites[0].id), ["helsinki-cathedral", "uspenski", "helsinki-cathedral"]);
    assert.equal(scene.children.length, 3);
  } finally {
    Object.assign(globalThis, real);
  }
});

test("the cathedral and the clock tower go up in one piece of bearable size", () => {
  const { mesh } = monumentTile(stationSites, grid);
  assert(mesh.clock, "the hands of the clock move");
  const bytes = Object.values(mesh.attributes).reduce((sum, { array }) => sum + array.byteLength, mesh.index.byteLength);
  assert(bytes < 5.8e6, bytes + " bytes");
});
