import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { bakeMonuments, packForm } from "../tools/bake-monuments.js";
import { monuments, monumentsIn } from "../domain/monuments.js";
import { formPath, readForm } from "../presentation/landmark-files.js";
import { monumentForms } from "../monument-meshes.js";
import { sampleTile } from "../surface.js";

const files = new Map(readdirSync("public/monuments").map((name) => ["/monuments/" + name, readFileSync("public/monuments/" + name)]));

test("the committed landmarks match the models and the terrain", () => {
  const baked = new Set();
  for (const [path, bytes] of bakeMonuments()) {
    baked.add(path);
    assert(files.has(path) && gunzipSync(files.get(path)).equals(bytes), path + ": run node tools/bake-monuments.js again");
  }
  assert.deepEqual([...files.keys()].sort(), [...baked].sort());
  for (const { id } of monuments) assert(baked.has(formPath(id)), id);
});

test("a file gives back the model that went in", () => {
  const { light, full, finishes } = monumentForms(monumentsIn("9326-4741"), sampleTile(0, 0, () => 5), undefined, ["finlandia"]);
  // The page has other colours already.
  const earlier = { palette: new Float32Array(1024).fill(.25, 0, 8), used: 8 };
  earlier.palette.set(finishes.palette.slice(4, 8), 4);
  for (const form of [light, ...full]) {
    const { mesh, finishes: own } = readForm(packForm(form, finishes.palette), earlier), { attributes, index, ...rest } = form;
    assert.deepEqual([mesh.index, mesh.attributes.normal, mesh.attributes.uv], [index, attributes.normal, attributes.uv]);
    assert.deepEqual(Object.fromEntries(Object.keys(rest).map((key) => [key, mesh[key]])), rest);
    attributes.position.array.forEach((v, i) => assert(Math.abs(v - mesh.attributes.position.array[i]) <= .00051));
    const ids = attributes.finish.array, now = mesh.attributes.finish.array;
    for (let i = 0; i < ids.length; i += 4) {
      assert.deepEqual(own.palette.slice(now[i] * 4, now[i] * 4 + 4), finishes.palette.slice(ids[i] * 4, ids[i] * 4 + 4));
      assert.deepEqual(now.slice(i + 1, i + 4), ids.slice(i + 1, i + 4));
    }
    assert(own.used > 8 && own.used <= finishes.used + 8);
  }
});

test("landmarks stay light to download", () => {
  const weight = (light) => [...files].filter(([path]) => /\d+-\d+-\d\.bin$/.test(path) === light).reduce((sum, [, { length }]) => sum + length, 0);
  console.log(weight(true), "bytes of light copies,", weight(false), "of full forms");
  assert(weight(true) < 9e5 && weight(false) < 2e6);
});
