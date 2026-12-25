import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { ready, solidTile } from "../bake-solids.js";
import { bundledKeys } from "../domain/map-source.js";
import { solidStep } from "../domain/solid-grid.js";
import { tileSize } from "../domain/grid.js";

test("solids.bin belongs to the houses that are drawn", async () => {
  const keys = bundledKeys(), file = new Uint8Array(readFileSync("public/solids.bin")), size = (tileSize / solidStep) ** 2;
  assert.equal(file.length, keys.length * size);
  await ready();
  // One tile with parts of Lauttasaari stands for all. A failure means: node bake-solids.js
  const key = "9325-4743", at = keys.indexOf(key) * size;
  assert(Buffer.compare(file.subarray(at, at + size), solidTile(key, keys)) === 0, "run node bake-solids.js");
});
