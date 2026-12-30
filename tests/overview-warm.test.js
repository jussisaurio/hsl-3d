import test from "node:test";
import assert from "node:assert/strict";
import { limits, project, originX, originZ, tileSize, zoom } from "../domain/grid.js";
import { bundledVector } from "../domain/region-grid.js";
import { warmOverview, showWhenPainted } from "../presentation/overview-warm.js";

test("the entire speculative viewport uses bundled parents, including at the four map corners", () => {
  const [west, east, north, south] = limits;
  for (const x of [west, 185, east]) for (const z of [north, 515, south]) {
    const style = {};
    const { center: [lon, lat], zoom: level } = warmOverview({ style }, x, z);
    const [cx, cz] = project(lat, lon);
    const scale = 2 ** (zoom - level);
    const tileX = (cx / tileSize + originX) / scale;
    const tileZ = (cz / tileSize + originZ) / scale;
    const dx = parseInt(style.maxWidth) / 1024, dz = parseInt(style.maxHeight) / 1024;
    for (let col = Math.floor(tileX - dx); col <= tileX + dx; col++)
      for (let row = Math.floor(tileZ - dz); row <= tileZ + dz; row++)
        assert.ok(bundledVector(level, col, row), [level, col, row].join("/"));
  }
});

test("cold entry keeps the city until the regional vector source paints", () => {
  const hooks = new Map(), container = { style: {} };
  showWhenPainted(container, {
    on: (name, fn) => hooks.set(name, fn), off: name => hooks.delete(name),
    once: (name, fn) => hooks.set(name, fn),
  });
  const data = hooks.get("sourcedata");
  data({ sourceId: "region" });
  data({ sourceId: "metro", tile: { state: "loaded" } });
  data({ sourceId: "region", tile: { state: "errored" } });
  assert.equal(hooks.has("render"), false);
  assert.equal(container.style.opacity, "0");
  data({ sourceId: "region", tile: { state: "loaded" } });
  assert.equal(hooks.has("sourcedata"), false);
  assert.equal(container.style.opacity, "0");
  hooks.get("render")();
  assert.equal(container.style.opacity, "");
});
