import test from "node:test";
import assert from "node:assert/strict";
import { Triangle, Vector3 } from "three";
import { joinEdges } from "../join-edges.js";
import { farSteps } from "../monument-parts.js";
import { monumentTile } from "../monument-meshes.js";
import { monuments } from "../domain/monuments.js";
import { sampleTile } from "../surface.js";

// A wall of 20 by 10 cells of a metre, with a bay that stands out by `deep`.
function wall(deep) {
  const position = [], list = [], at = (i, j) => j * 21 + i;
  for (let j = 0; j <= 10; j++) for (let i = 0; i <= 20; i++) position.push(i, j, i > 7 && i < 13 && j > 3 && j < 8 ? deep : 0);
  for (let j = 0; j < 10; j++) for (let i = 0; i < 20; i++) list.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1));
  return { position, list };
}
const area = (position, list) => { let sum = 0; for (let i = 0; i < list.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => list[i + k] * 3); sum += ((position[b] - position[a]) * (position[c + 1] - position[a + 1]) - (position[b + 1] - position[a + 1]) * (position[c] - position[a])) / 2; } return sum; };
const none = () => 0;

test("a flat wall becomes two triangles, and a bay goes only when it may", () => {
  const flat = wall(0), [two] = joinEdges(flat.position, flat.list, () => true, none, [.1]);
  assert.equal(two.length, 6);
  assert.equal(area(flat.position, two), 200, "the whole wall, the same side out");
  const { position, list } = wall(1), [kept, gone] = joinEdges(position, list, () => true, none, [.3, 3]);
  assert(kept.some((c) => position[c * 3 + 2] === 1) && kept.length < list.length / 4);
  assert(gone.length < kept.length);
});

test("what differs in finish or light keeps its border", () => {
  const { position, list } = wall(0);
  // One finish left and another right, each with corners of its own along the border.
  const twin = position.length / 3, places = [...position, ...position], split = list.map((c, i) => [0, 1, 2].reduce((sum, k) => sum + position[list[i - i % 3 + k] * 3], 0) < 30 ? c : c + twin);
  const [out] = joinEdges(places, split, (a, b) => a < twin === b < twin, none, [.5]);
  assert.equal(area(places, out.filter((_, i) => out[i - i % 3] < twin)), 100);
  assert.equal(area(places, out), 200);
  const [lit] = joinEdges(position, list, (a, b, plain) => plain || Math.abs(position[a * 3] - position[b * 3]) <= 5, none, [.5]);
  assert(lit.length > 6, "a wall whose light changes is not one piece");
});

test("the copies of a landmark lie where the landmark is", () => {
  const { mesh } = monumentTile([monuments.find(({ id }) => id === "city-hall")], sampleTile(0, 0, () => 5)), points = mesh.attributes.position.array, [{ far, stages }] = mesh.parts;
  const corner = (i) => new Vector3().fromArray(points, mesh.index[i] * 3), near = new Vector3();
  for (const [i, { off, range: [start, count] }] of stages.entries()) {
    const faces = Array.from({ length: count / 3 }, (_, t) => new Triangle(corner(start + 3 * t), corner(start + 3 * t + 1), corner(start + 3 * t + 2))), away = [];
    for (let k = 0; k < far[1]; k += 7) { const p = corner(far[0] + k); away.push(Math.min(...faces.map((f) => f.closestPointToPoint(p, near).distanceTo(p)))); }
    away.sort((a, b) => a - b);
    assert.equal(off, farSteps[i + 1]);
    assert(away[Math.floor(.95 * away.length)] <= off, `${off} m: ${away[Math.floor(.95 * away.length)]}`);
    assert(away.at(-1) <= 2.5 * off + .5, `${off} m: at most ${away.at(-1)}`);
  }
});
