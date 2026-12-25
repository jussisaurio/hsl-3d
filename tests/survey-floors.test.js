import test from "node:test";
import assert from "node:assert/strict";
import { dropFloors } from "../survey-floors.js";
import { surveySheet } from "../building-survey.js";
import { wallFrames } from "../wall-frames.js";
import { ready } from "../bake-solids.js";
import { heightAt } from "../terrain.js";

// Each triangle with all that its corners carry, and which way it looks.
function* faces({ vertices: v, normals, wall, indices }) {
  const size = normals.length / wall.length;
  for (let i = 0; i < indices.length; i += 3) {
    const at = [indices[i], indices[i + 1], indices[i + 2]], p = at.map((o) => [...v.subarray(o * 5, o * 5 + 5)]);
    const u = [0, 1, 2].map((k) => p[1][k] - p[0][k]), w = [0, 1, 2].map((k) => p[2][k] - p[0][k]);
    yield { p, up: u[2] * w[0] - u[0] * w[2], key: JSON.stringify([p, at.map((o) => [wall[o], ...normals.subarray(o * size, o * size + size)])]) };
  }
}

test("only floors on the ground leave a surveyed sheet", async () => {
  await ready();
  let before = 0, after = 0;
  for (const [key, i] of [["9327-4742", 0], ["9327-4742", 1], ["9325-4741", 0]]) {
    const sheet = surveySheet(key, i), whole = { ...sheet, ...wallFrames(sheet) }, part = dropFloors(whole, heightAt);
    const rest = faces(part);
    let next = rest.next().value;
    for (const face of faces(whole)) {
      before++;
      if (face.key === next?.key) { after++; next = rest.next().value; continue; }
      assert.ok(face.up < 0, "what left looks down");
      for (const [x, y, z] of face.p) assert.ok(y - heightAt(x, z) < .3, "and lies on the ground");
    }
    assert.equal(next, undefined, "the rest is there, in its order");
    assert.equal(new Set(part.indices).size, part.wall.length, "no corner is left over");
    assert.equal(part.boxes.length, Math.ceil(part.indices.length / 96) * 6);
  }
  assert.ok(after < .87 * before, `${before} to ${after}`);
});

test("an arch over the street keeps its underside", () => {
  const square = (y, turn) => turn ? [0, y, 0, 4, y, 0, 0, y, 4] : [0, y, 0, 0, y, 4, 4, y, 0];
  const corners = [...square(0, true), ...square(5, true), ...square(5.5)], vertices = new Float32Array(45);
  for (let i = 0; i < 9; i++) vertices.set(corners.slice(i * 3, i * 3 + 3), i * 5);
  const part = { vertices, normals: new Int8Array(36), wall: new Float32Array(9).fill(-1), indices: Uint16Array.from({ length: 9 }, (_, i) => i) };
  const { indices, vertices: left } = dropFloors(part, () => 0);
  assert.equal(indices.length, 6);
  assert.deepEqual([left[1], left[16]], [5, 5.5]);
});
