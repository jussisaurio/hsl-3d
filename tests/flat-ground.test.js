import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { flatGround } from "../flat-ground.js";
import { prepareTerrain, terrainGeometry } from "../terrain-blocks.js";
import { sampleTile, subdivisions as steps } from "../surface.js";
import { heightAt, loadTerrain } from "../terrain.js";

const original = globalThis.fetch;
globalThis.fetch = async (path) => new Response(await readFile("public" + path));
await loadTerrain();
globalThis.fetch = original;
const stride = steps + 1, row = (i) => Math.floor(i / stride), blocks = [];
for (let y = 0; y < steps; y += 4) for (let x = 0; x < steps; x += 4) blocks.push(y * stride + x);

test("level ground loses its cells, without a gap and at the same height", () => {
  for (const [x, z, most] of [[1, 1, .31], [0, 2, .31], [0, 0, 1], [-3, -4, 1]]) {
    const heights = sampleTile(x, z, heightAt), index = flatGround(heights, steps, blocks), edges = new Set();
    let area = 0;
    for (let t = 0; t < index.length; t += 3) {
      const [a, b, c] = index.subarray(t, t + 3), twice = (row(b) - row(a)) * (c % stride - a % stride) - (b % stride - a % stride) * (row(c) - row(a));
      assert(twice > 0, "the same side up");
      if (twice > 1) assert(heights[a] === heights[b] && heights[b] === heights[c]);
      area += twice;
      for (const [u, v] of [[a, b], [b, c], [c, a]]) if (!edges.delete(v * 65536 + u)) edges.add(u * 65536 + v);
    }
    assert.equal(area, 2 * steps * steps);
    assert.equal(edges.size, 4 * steps, "every corner on the edge of the tile is there");
    assert(index.length <= most * 6 * steps * steps, `${index.length / 3} triangles at ${x},${z}`);
  }
});
test("tiles that gain nothing share one index", () => {
  const land = terrainGeometry(prepareTerrain(sampleTile(-3, -4, heightAt), null, [])), other = terrainGeometry(prepareTerrain(sampleTile(-2, -4, heightAt), null, [])), sea = terrainGeometry(prepareTerrain(sampleTile(1, 1, heightAt), null, []));
  assert.equal(land.index, other.index);
  assert(sea.index.count < .31 * land.index.count);
  sea.dispose();
  assert(sea.index, "its own index is there for the renderer to free");
  land.dispose();
  assert.equal(land.index, null);
});
