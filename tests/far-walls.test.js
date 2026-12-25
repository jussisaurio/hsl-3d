import test from "node:test";
import assert from "node:assert/strict";
import { ready } from "../bake-solids.js";
import { surveySheet } from "../building-survey.js";
import { farWalls, highest, surfaces, wallAfar } from "../far-walls.js";
import { firstCorners } from "../first-corners.js";
import { roofFrames } from "../roof-frames.js";
import { heightAt } from "../terrain.js";
import { recordFloats } from "../wall-record.js";
import { wallFrames } from "../wall-frames.js";

test("two faces share their edge, and each keeps its look at the first corner", () => {
  // A ridge: corners 1 and 2 are there twice, once for each face.
  const { indices, from, carries } = firstCorners([0, 1, 2, 3, 4, 5], [10, 11, 12, 12, 11, 13], [7, 8]);
  assert.equal(from.length, 4);
  assert.equal(carries[indices[0]], 0);
  assert.equal(carries[indices[3]], 1);
  const round = (t) => Array.from(indices.subarray(t * 3, t * 3 + 3), (i) => [10, 11, 12, 12, 11, 13][from[i]]).join();
  assert.ok(["10,11,12", "11,12,10", "12,10,11"].includes(round(0)), "turned, never mirrored");
  assert.ok(["12,11,13", "11,13,12", "13,12,11"].includes(round(1)));
});

test("a sheet from afar has the same faces in the same order, with a third of the corners", async () => {
  await ready();
  const sheet = surveySheet("9327-4742", 0), walls = { ...sheet, ...wallFrames(sheet) }, part = { ...walls, ...roofFrames(walls) };
  const far = farWalls(part, heightAt), { vertices: v, normals, indices, wall } = part, stride = normals.length / wall.length;
  assert.equal(far.indices.length, indices.length);
  const corners = far.place.length / 4;
  assert.ok(corners < .45 * wall.length, `${corners} of ${wall.length}`);
  const at = (i) => [0, 1, 2].map((k) => part.min[k] + far.place[i * 4 + k] / 65535 * far.size[k]);
  for (let t = 0; t < indices.length; t += 3) {
    const old = [0, 1, 2].map((k) => indices[t + k]), now = [0, 1, 2].map((k) => far.indices[t + k]), places = now.map(at);
    const near = (a, b) => a.every((x, k) => Math.abs(x - v[old[b] * 5 + k]) < .02);
    assert.ok([0, 1, 2].some((turn) => places.every((p, k) => near(p, (k + turn) % 3))), "triangle " + t / 3);
    assert.deepEqual([...far.facing.subarray(now[0] * 4, now[0] * 4 + 3)], [...normals.subarray(old[0] * stride, old[0] * stride + 3)]);
    const surface = far.facing[now[0] * 4 + 3], id = wall[old[0]];
    assert.ok(id >= 0 ? surface <= surfaces.polished : id < -1.5 ? [surfaces.roof, surfaces.steel, surfaces.glass].includes(surface) : surface === surfaces.plain);
    const [x, y, z] = places[0];
    assert.ok(Math.abs(Math.max(0, y - heightAt(x, z)) - far.place[now[0] * 4 + 3] / 65535 * highest) < .1);
  }
});

test("glass takes its share of a wall, and a wall without openings has none", () => {
  const r = new Float32Array(recordFloats);
  // 20 m long and 17 m high: a street storey of 4 m and four of 3.25 m with half panes of .6 x .8 m every 2.5 m.
  r.set([0, 0, 0, .3, 1, 0, 20, 17, .7, .6, .5, 1, 4, 4, 3.25, 0, 8, 2.5, .6, .8, .9, 0, 0, 0]);
  const { glass, colour, surface } = wallAfar(r, 0), pane = 4 * .6 * .8 / (2.5 * 3.25);
  assert.ok(Math.abs(glass - .74 * (4 * .5 + 13 * pane) / 17) < 1e-6);
  assert.ok(colour.every((c) => c > .3 && c < .8));
  assert.equal(surface, surfaces.home);
  r[22] = 7;
  assert.equal(wallAfar(r, 0).glass, 0);
});
