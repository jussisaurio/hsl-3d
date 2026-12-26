import test from "node:test";
import assert from "node:assert/strict";
import { ready } from "../bake-solids.js";
import { surveySheet } from "../building-survey.js";
import { firstCorners, shareCorners } from "../first-corners.js";
import { roofFrames } from "../roof-frames.js";
import { surveyBounds } from "../survey-bounds.js";
import { wallFrames } from "../wall-frames.js";

test("two faces share their edge, and each keeps its look at the first corner", () => {
  // A ridge: corners 1 and 2 are there twice, once for each face.
  const { indices, from, carries } = firstCorners([0, 1, 2, 3, 4, 5], [0, 1, 2, 2, 1, 3], [0, 1]);
  assert.equal(from.length, 4);
  assert.equal(carries[indices[0]], 0);
  assert.equal(carries[indices[3]], 1);
  const round = (t) => Array.from(indices.subarray(t * 3, t * 3 + 3), (i) => [10, 11, 12, 12, 11, 13][from[i]]).join();
  assert.ok(["10,11,12", "11,12,10", "12,10,11"].includes(round(0)), "turned, never mirrored");
  assert.ok(["12,11,13", "11,13,12", "13,12,11"].includes(round(1)));
});

test("a sheet with shared corners shows exactly the same faces in the same order", async () => {
  await ready();
  for (const [key, i] of [["9327-4742", 0], ["9327-4742", 1], ["9325-4741", 0]]) {
    const sheet = surveySheet(key, i), walls = { ...sheet, ...wallFrames(sheet) }, old = { ...walls, ...roofFrames(walls) }, apart = i === 0, now = shareCorners(old, apart);
    assert.ok(now.wall.length < .6 * old.wall.length, `${now.wall.length} of ${old.wall.length} corners`);
    assert.equal(now.indices.length, old.indices.length);
    const size = old.normals.length / old.wall.length, uv = (c) => [old.vertices[c * 5 + 3], old.vertices[c * 5 + 4]];
    for (let t = 0; t < old.indices.length; t += 3) {
      const a = [...old.indices.subarray(t, t + 3)], b = [...now.indices.subarray(t, t + 3)];
      const place = (part, list, turn, step = 5) => list.map((_, k) => part.vertices.subarray(list[(k + turn) % 3] * step, list[(k + turn) % 3] * step + 3).join()).join(" ");
      assert.ok([0, 1, 2].some((turn) => place(old, a, turn) === place(now, b, 0, 3)), "face " + t / 3);
      assert.deepEqual([...now.normals.subarray(b[0] * size, b[0] * size + 3)], [...old.normals.subarray(a[0] * size, a[0] * size + 3)]);
      assert.equal(now.wall[b[0]], old.wall[a[0]]);
      // Without a place in a photograph: marked so, or one single point of it.
      const none = uv(a[0])[0] < -.5 || a.every((c) => uv(c).join() === uv(a[0]).join());
      assert.equal(now.normals[b[0] * size + 3] === 127, none);
      // A shopfront moves the corners of walls and no others.
      if (apart) for (const c of b) assert.equal(now.wall[c] >= 0, old.wall[a[0]] >= 0);
    }
    assert.deepEqual(surveyBounds(now.vertices, 3, now.indices), surveyBounds(old.vertices, 5, old.indices));
  }
});
