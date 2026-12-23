import { test } from "node:test";
import assert from "node:assert/strict";
import { monuments, monumentsIn, plainWall } from "../domain/monuments.js";
import { monumentMesh } from "../monument-meshes.js";
import { sampleTile } from "../surface.js";

const grid = sampleTile(0, 0, () => 5);
let finishes;
const built = monuments.map((site) => {
  const result = monumentMesh(site.id, grid, finishes);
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
  assert(mesh.coarse > 0 && mesh.coarse % 3 === 0 && mesh.coarse <= mesh.index.length);
  assert(mesh.index.length / 3 < 50000, mesh.index.length / 3 + " triangles");
  for (let i = 0; i < count; i++)
    assert(Math.abs(Math.hypot(normal.array[i * 4], normal.array[i * 4 + 1], normal.array[i * 4 + 2]) - 127) < 2);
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

test("a tile arriving while a model is placed posts no job twice", async () => {
  const { gatherMonuments } = await import("../monuments.js");
  // The gap only opens once the queue has run dry: start on a tile with one.
  const alone = monuments.find((site) => monumentsIn(site.tile).length === 1).tile;
  const tiles = [alone, monuments.find((site) => site.tile !== alone).tile];
  const sites = tiles.flatMap(monumentsIn), posted = [], raised = [];
  const real = { Worker: globalThis.Worker, requestAnimationFrame: globalThis.requestAnimationFrame };
  let worker;
  globalThis.requestAnimationFrame = (frame) => setTimeout(() => frame(performance.now()), 0);
  globalThis.Worker = class {
    constructor() { worker = this; }
    postMessage({ id }) { posted.push(id); }
    terminate() {}
  };
  const answer = () => {
    const { mesh, finishes } = built.find(({ site }) => site.id === posted.at(-1));
    return worker.onmessage({ data: { mesh, finishes } });
  };
  try {
    const gather = gatherMonuments({ add: (mesh) => raised.push(mesh.name) },
      ({ landmarkFinishes }) => ({ uniforms: { landmarkFinishes } }), {});
    gather([tiles[0]]);
    const first = answer();
    gather([tiles[1]]);
    await first;
    while (raised.length < sites.length) await answer();
  } finally {
    Object.assign(globalThis, real);
  }
  const ids = sites.map((site) => site.id);
  assert.deepEqual(posted, ids);
  assert.deepEqual(raised, ids);
});
