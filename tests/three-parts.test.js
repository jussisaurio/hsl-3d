import test from "node:test";
import assert from "node:assert/strict";
import * as whole from "three/src/Three.Core.js";
import { threeChunk, threeClasses, threeParts } from "../infrastructure/three-parts.js";

test("the classes one by one are all that the renderer takes from the whole file", async () => {
  const plugin = threeParts(), id = plugin.resolveId("./three.core.js", "/x/three/build/three.module.js");
  const more = [...plugin.load(id).matchAll(/export \{ (.*?) \} from "(.*?)"/g)];
  const names = new Set(Object.keys(whole));
  for (const [, list, file] of more) {
    const there = await import(file);
    for (const name of list.split(", ")) { assert.ok(name in there, name); names.add(name); }
  }
  const built = await import(new URL("./three.core.js", import.meta.resolve("three")));
  assert.deepEqual(Object.keys(built).filter((name) => !names.has(name)), []);
  assert.equal(plugin.resolveId("./other.js", "/x/three/build/three.module.js"), undefined);
});

test("curves and shapes stay out of the file of the opening", () => {
  const at = (path) => threeChunk(threeClasses.replace("Three.Core.js", path));
  assert.equal(at("extras/curves/SplineCurve.js"), "shapes");
  assert.equal(at("geometries/BoxGeometry.js"), "core");
  assert.equal(threeChunk("/x/main.js"), undefined);
});
