import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { drawOrder } from "../domain/draw-order.js";

const root = new URL("..", import.meta.url).pathname;
const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "--", "*.js"], { cwd: root, encoding: "utf8" })
  .split("\n").filter((file) => file && !/^(tests|tools|public|docs|gpu)\//.test(file));
const sources = files.map((file) => [file, readFileSync(root + file, "utf8").replace(/^\s*\/\/.*$/gm, "")]);
// A material that is seen through: `transparent: true` or by a condition, `transparent,` as
// a shorthand, or set later.
const seenThrough = /\btransparent\s*:\s*(?!false\b)|\.transparent\s*=(?!=)|(?<=[,{]\s*)transparent(?=\s*[,}])/g;
// Files that only name the word: they describe a material, compare one or pass it on. The
// mesh of the material is made and ordered elsewhere, as noted.
const elsewhere = {
  "domain/carriage-materials.js": "presentation/fleet-batches.js",
  "presentation/pipelines.js": undefined, "entry-geometry.js": undefined, "optics-lab.js": undefined,
  // Painted alone into a picture of its own, never in the scene of the city.
  "lamp-paths.js": undefined,
  "car-paint.js": "car-fleet.js", "crowd-paint.js": "crowd.js", "root-shade.js": "vegetation.js",
};
// Made only so that the program is built in time, never in the scene.
const neverDrawn = { "rooms.js": 1 };
const uses = (text) => new Set([...text.matchAll(/\bdrawOrder\.(\w+)/g)].map(([, name]) => name));

test("no two things that are seen through share an order", () => {
  const all = Object.values(drawOrder);
  assert.equal(new Set(all).size, all.length);
});

test("whatever is seen through takes its order from the table", () => {
  const owner = new Map();
  let found = 0;
  for (const [file, text] of sources) {
    const count = [...text.matchAll(seenThrough)].length;
    const used = uses(text);
    for (const name of used) {
      assert(name in drawOrder, `${file}: ${name} is not in domain/draw-order.js`);
      assert(!owner.has(name), `${name} orders things in ${owner.get(name)} and in ${file}. Give each its own.`);
      owner.set(name, file);
    }
    if (!count) continue;
    found += count;
    if (file in elsewhere) {
      const maker = elsewhere[file];
      if (maker) assert(uses(sources.find(([name]) => name === maker)[1]).size, `${maker} makes the mesh of ${file}`);
      continue;
    }
    assert(used.size >= 1, `${file} makes something transparent without an order. Which of two such things is drawn first would depend on which loads first. Add it to domain/draw-order.js.`);
    // One material may serve several meshes, but not the other way round.
    const materials = [...text.matchAll(/\btransparent\s*:\s*(?!false\b)/g)].length - (neverDrawn[file] ?? 0);
    assert(used.size >= materials, `${file} has ${materials} transparent materials and only ${used.size} orders`);
  }
  assert(found >= 25, `the search finds them, ${found}`);
  for (const name of Object.keys(drawOrder)) assert(owner.has(name), `${name} is used by nothing`);
});

test("light in the air leaves the mark of what moves alone", () => {
  // AdditiveBlending of Three adds alpha too: a car behind a halo would count as standing
  // still and leave a trail. On the ground it does no harm, for the shadows come after it.
  const allowed = new Set(["wall-props.js", "stars.js", "temporal.js"]);
  for (const [file, text] of sources) if (/blending\s*:\s*(T\.)?AdditiveBlending/.test(text)) assert(allowed.has(file), `${file} adds light with AdditiveBlending. Give it blendSrcAlpha ZeroFactor and blendDstAlpha OneFactor, as in streets.js.`);
  assert(drawOrder.shopLight < drawOrder.vehicleShade);
});
