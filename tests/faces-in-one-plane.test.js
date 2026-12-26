import test from "node:test";
import assert from "node:assert/strict";
import { BufferAttribute, BufferGeometry, Box3, Vector3 } from "three";
import { ready } from "../bake-solids.js";
import { surveySheet } from "../building-survey.js";
import { monuments } from "../domain/monuments.js";
import { claimSurvey, leave, stand } from "../landmarks.js";
import { monumentTile } from "../monument-meshes.js";
import { sampleTile } from "../surface.js";
import { facesInOnePlane } from "./faces-in-one-plane.js";

const grid = sampleTile(0, 0, () => 5);
let finishes;
const built = monuments.map((site) => {
  const { mesh, finishes: next } = monumentTile([site], grid, finishes), [from, count] = mesh.parts[0].near;
  finishes = next;
  return { site, mesh, position: mesh.attributes.position.array, index: mesh.index.subarray(from, from + count), finish: mesh.attributes.finish.array };
});

test("two faces over each other are found, wherever they lie and however they are cut", () => {
  const square = (y, size, turn) => [[0, y, 0], [0, y, size], [size, y, size], [0, y, 0], [size, y, size], [size, y, 0]].map(([x, h, z]) => turn ? [h, x, z] : [x, h, z]).flat();
  const find = (...faces) => facesInOnePlane({ position: Float32Array.from(faces.flat()), index: Uint32Array.from({ length: faces.flat().length / 3 }, (_, i) => i), lookOf: (t) => t >> 1 });
  assert.ok(Math.abs(find(square(5, 10), square(5.01, 3))[0].area - 9) < 1e-3);
  assert.ok(Math.abs(find(square(0, 10, true), square(-.01, 3, true))[0].area - 9) < 1e-3, "on both sides of a drawer");
  assert.deepEqual(find(square(5, 10), square(5.03, 3)), []);
  assert.deepEqual(find(square(5, 10), square(5, 3).map((_, i, all) => all[(5 - Math.floor(i / 3)) * 3 + i % 3])), [], "backs are never drawn");
});

test("no surveyed house stands on in the model that takes its place", async () => {
  await ready();
  for (const { site, mesh, position, index } of built) {
    const c = Math.cos(mesh.yaw), s = Math.sin(mesh.yaw), points = [...position], corners = [...index], { x, z } = site.survey, [a, b] = site.tile.split("-").map(Number);
    for (const key of [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => `${a + i}-${b + j}`))) for (let i = 0; ; i++) {
      let sheet;
      // Not every neighbour is surveyed.
      try { sheet = surveySheet(key, i); } catch { break; }
      if (!sheet) break;
      const g = new BufferGeometry(), v = Float32Array.from({ length: sheet.vertices.length / 5 * 3 }, (_, n) => sheet.vertices[Math.floor(n / 3) * 5 + n % 3]);
      g.setIndex(new BufferAttribute(sheet.indices, 1));
      g.setAttribute("position", new BufferAttribute(v, 3));
      g.boundingBox = new Box3(new Vector3(...sheet.min), new Vector3(...sheet.max));
      claimSurvey(g);
      stand([site]);
      const list = g.index.array;
      for (let t = 0; t < list.length; t += 3) {
        if (list[t] === list[t + 1] && list[t] === list[t + 2] || Math.hypot(v[list[t] * 3] - x, v[list[t] * 3 + 2] - z) > 160) continue;
        for (let k = 0; k < 3; k++) {
          const o = list[t + k] * 3, u = v[o] - x, w = v[o + 2] - z;
          corners.push(points.length / 3);
          points.push(c * u - s * w, v[o + 1], s * u + c * w);
        }
      }
      leave([site]);
      g.dispose();
    }
    const found = facesInOnePlane({ position: Float32Array.from(points), index: Uint32Array.from(corners), lookOf: (t) => t * 3 < index.length ? "model" : "survey" });
    assert.ok(!found.some(({ area }) => area > 1.1), site.id + ": " + JSON.stringify(found));
  }
});

// Square metres of a model that lie in one plane with another paint of the same
// model. These were there when the test was written. Nobody has looked at each of them
// yet. A smaller number is welcome, a larger one is a new flicker.
const known = { "central-station-clock": 56, uspenski: 9, "market-hall": 44, palace: 7, skywheel: 25, parliament: 27, finlandia: 34, ateneum: 17, "stadium-tower": 2 };
test("the paints of a landmark do not lie over each other", () => {
  for (const { site, position, index, finish } of built) {
    const found = facesInOnePlane({ position, index, lookOf: (t) => finish[index[t * 3] * 4] }).filter(({ area }) => area > 1), sum = found.reduce((all, { area }) => all + area, 0);
    assert.ok(sum <= (known[site.id] ?? 0), site.id + ": " + JSON.stringify(found));
  }
});
