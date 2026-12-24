import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { loadTerrain, heightAt } from "../terrain.js";
import { shoreMeshes, paint } from "../shore-meshes.js";
import { berths, afloat } from "../moorings.js";
import { harborMeshes } from "../harbor-meshes.js";
import { perches } from "../gulls.js";
import * as T from "three";
const original = globalThis.fetch;
globalThis.fetch = async (p) => new Response(await readFile("public" + p));
await loadTerrain();
globalThis.fetch = original;
const read = async (name) => JSON.parse(await readFile("public/" + name));
const data = await read("shore.json"), piers = await read("harbor.json");
const parts = [...shoreMeshes(data, heightAt)].filter(Boolean);

test("shore strips are sound, bounded and lighter from afar", () => {
  let bytes = 0;
  for (const { xyz, uv, finish, index, far, bounds } of parts) {
    assert(xyz.every(Number.isFinite) && bounds.every(Number.isFinite));
    assert.equal(xyz.length / 3, finish.length);
    assert.equal(uv.length / 2, finish.length);
    assert(index.reduce((a, b) => Math.max(a, b), 0) < finish.length);
    if (far?.length) assert(far.length < index.length * 0.3);
    for (const a of [xyz, uv, finish, index, far]) bytes += a?.byteLength ?? 0;
  }
  assert(bytes < 9e6, String(bytes));
});
test("rock keeps to the shoreline and near the ground", () => {
  for (const { xyz, finish, far } of parts) {
    if (!far) continue;
    for (let i = 0; i < finish.length; i += 7) {
      assert(finish[i] >= paint.rock && finish[i] < paint.red);
      const over = xyz[3 * i + 1] - heightAt(xyz[3 * i], xyz[3 * i + 2]);
      assert(over < 4.5 && over > -4, String(over));
    }
  }
});
test("no run repeats a surveyed quay", () => {
  const corners = new Set(piers.walls.flatMap(([, path]) => path.slice(1, -1).map(([x, z]) => Math.round(x) + ":" + Math.round(z))));
  for (const [, , , flat] of data.runs) {
    let x = 0, z = 0, hits = 0;
    for (let i = 0; i < flat.length; i += 2) {
      x += flat[i]; z += flat[i + 1];
      hits += corners.has(Math.round(x / 10) + ":" + Math.round(z / 10));
    }
    assert(hits < 2);
  }
});
test("few boats winter afloat, and none blocks a ferry or another boat", () => {
  assert(afloat(Date.UTC(2026, 0, 15)) < 0.2 && afloat(Date.UTC(2026, 6, 1)) > 0.6);
  const winter = berths(piers, heightAt, 0.13), summer = berths(piers, heightAt, 0.73);
  assert(winter.length > 100 && winter.length < summer.length / 3);
  for (const [i, [x, z]] of summer.entries()) {
    assert(heightAt(x, z) <= 0.5);
    assert(Math.hypot(x - 2493, z - 2786) > 80);
    assert(!(x > 770 && x < 1060 && z > 700 && z < 950));
    for (let j = 0; j < i; j++) assert(Math.hypot(x - summer[j][0], z - summer[j][1]) >= 4.4);
  }
});
test("resting gulls stand on a bollard or on rock", () => {
  const solid = [...harborMeshes(piers, heightAt), ...parts].filter(Boolean).map(({ xyz, index }) => {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(xyz, 3));
    g.setIndex(new T.BufferAttribute(index, 1));
    return new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide }));
  });
  const ray = new T.Raycaster();
  for (const [x, z, y] of perches) {
    ray.set(new T.Vector3(x + 0.03, 50, z + 0.03), new T.Vector3(0, -1, 0));
    const [hit] = ray.intersectObjects(solid);
    assert(hit && Math.abs(hit.point.y - y) < 0.06, [x, z, hit?.point.y].join());
  }
});
