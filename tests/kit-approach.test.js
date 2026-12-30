import { packKitModels } from "../presentation/street-kit-stream.js";
import test from "node:test";
import assert from "node:assert/strict";
import { streetKit, boardApproach } from "../street-kit.js";
import { kit, packKit } from "../domain/street-kit.js";
import { stationTile, tileKey, tileSize } from "../domain/grid.js";
import { kitModels, lampSheet } from "../presentation/street-kit-models.js";
import { Group } from "three";

test("the camera looks ahead for displays, including replacements at rest", () => {
  let queries = 0;
  const rows = [{ x: 0, z: 0 }, { x: 100, z: 0, shelter: { display: true } }];
  const registry = { revision: 1, candidates() { queries++; return rows; } };
  const approaching = boardApproach(registry);
  assert(!approaching(0, 0));
  assert(!approaching(20, 0));
  assert.equal(queries, 1);
  assert(approaching(33, 0));
  assert(!approaching(200, 200));
  rows.push({ x: 200, z: 200, shelter: { display: true } });
  registry.revision++;
  assert(approaching(200, 200));
});

test("reading a tile during linking never commits a selection for a past camera", async (t) => {
  const post = (x) => ({ kind: kit.bin, variant: 0, x, z: 100, yaw: 0 });
  const a = [post(100)], b = [post(100), post(102)];
  const bytes = packKit([], [[stationTile, a], [tileKey(1, 0), b]]);
  const { models, moving, up } = packKitModels(kitModels([a, b])), lamps = lampSheet();
  const saved = { fetch, Worker: globalThis.Worker, requestIdleCallback: globalThis.requestIdleCallback, cancelIdleCallback: globalThis.cancelIdleCallback };
  t.after(() => Object.assign(globalThis, saved));
  globalThis.fetch = async () => new Response(bytes);
  globalThis.Worker = class extends EventTarget {
    postMessage(buffer) { this.onmessage({ data: { buffer, models, moving, up, platforms: new Map(), lamps } }); }
    terminate() {}
  };
  let idle;
  globalThis.requestIdleCallback = (fn) => { idle = fn; return 1; };
  globalThis.cancelIdleCallback = () => { idle = undefined; };
  const scene = new Group(), view = { x: 100, z: 100 };
  let visits = 0;
  const loaded = await streetKit(scene, () => { visits++; return true; }, async () => {
    await Promise.resolve();
    idle();
    assert(visits > 0);
    assert.equal(scene.children.length, 0);
  }, undefined, undefined, view);
  loaded.update(tileSize + 100, 100, 90, 1);
  const { geometry } = loaded.mesh;
  assert(loaded.mesh.visible);
  const count = geometry.drawRange.count;
  assert(count > 0);
  assert(geometry.attributes.position.getX(0) > tileSize);
  loaded.update(100, 100, 90, 1);
  assert.equal(geometry.drawRange.count, count / 2);
  assert(geometry.attributes.position.getX(0) < tileSize);
});
