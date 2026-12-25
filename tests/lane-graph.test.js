import assert from "node:assert/strict";
import { test } from "node:test";
import { laneLinks, laneOffsets, laneTours, laneStates, linkName, streetEdges, wayHome } from "../domain/lane-graph.js";

const near = (a, b) => assert(a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 1e-9), `${a} is not ${b}`);
const street = (nodes, xz, more) => ({ class: 3, nodes, xz: xz.map((v) => v * 10), one: 1, lanes: [1, 0], ...more });

test("lanes lie where the map puts them", () => {
  near(laneOffsets({ class: 2, one: 1, lanes: [2, 0] }, true), [-1.6, 1.6]);
  // Kaivokatu: the line runs along the right edge of the second of three lanes.
  near(laneOffsets({ class: 2, one: 1, lanes: [3, 0], place: "right_of:2" }, true), [-4.8, -1.6, 1.6]);
  near(laneOffsets({ class: 1, lanes: [1, 1] }, true), [1.6]);
  near(laneOffsets({ class: 1, lanes: [2, 1] }, true), [0, 3.2]);
  near(laneOffsets({ class: 1, lanes: [2, 1] }, false), [3.2]);
});

test("drivers turn from the lane with the arrow and carry on in their own", () => {
  const [a, ahead, left, right] = streetEdges([
    street([1, 2], [0, 0, 100, 0], { lanes: [3, 0], turns: ["left|through|through;right"] }),
    street([2, 3], [100, 0, 200, 0], { lanes: [3, 0] }),
    street([2, 4], [100, 0, 100, -100]),
    street([2, 5], [100, 0, 100, 100], { lanes: [2, 0] }),
  ]);
  const usual = laneLinks(a, ahead).filter(([, , extra]) => !extra).map(([i, j]) => [i, j]);
  assert.deepEqual(usual, [[1, 1], [2, 2]]);
  assert.deepEqual(laneLinks(a, left).map(([i, j]) => [i, j]), [[0, 0]]);
  assert.deepEqual(laneLinks(a, right).map(([i, j]) => [i, j]), [[2, 1]]);
});

test("the lane of the buses stays theirs and nobody turns back on the spot", () => {
  const edges = streetEdges([
    street([1, 2], [0, 0, 100, 0], { lanes: [2, 0], cars: ["10"] }),
    street([2, 3], [100, 0, 200, 0], { lanes: [1, 1], one: undefined }),
  ]);
  assert.deepEqual(laneLinks(edges[0], edges[1]).map(([i]) => i), [0]);
  assert.deepEqual(laneLinks(edges[1], edges[2]), []);
});

test("every tour comes home and uses one direction of a small street", () => {
  // A block of small streets, both ways open on each side.
  const side = (nodes, xz) => street(nodes, xz, { class: 0, one: undefined, lanes: [1, 1] });
  const edges = streetEdges([
    side([1, 2], [0, 0, 200, 0]), side([2, 3], [200, 0, 200, 200]), side([3, 4], [200, 200, 0, 200]), side([4, 1], [0, 200, 0, 0]),
  ]);
  const { tours } = laneTours(edges);
  assert(tours.length >= 1);
  const used = new Set();
  for (const tour of tours)
    tour.forEach(({ edge }, i) => {
      assert.equal(edge.to, tour[(i + 1) % tour.length].edge.from);
      used.add(edge.id);
    });
  for (const id of used) assert(!used.has(edges[id].twin.id));
});

test("the way home prefers a detour to a turn that is better avoided", () => {
  // Out along the first street, home through the short cut or around the block.
  const edges = streetEdges([
    street([1, 2], [0, 0, 100, 0]), street([2, 5], [100, 0, 100, 100]),
    street([2, 3], [100, 0, 200, 0]), street([3, 4], [200, 0, 200, 100]), street([4, 5], [200, 100, 100, 100]),
    street([5, 6], [100, 100, 0, 100]), street([6, 1], [0, 100, 0, 0]),
  ]);
  const cut = linkName({ edge: edges[0], lane: 0 }, { edge: edges[1], lane: 0 });
  const way = (states, metres = 0) => wayHome(states, states.findIndex((s) => s.edge === edges[0]), (a, b) => (linkName(a, b) === cut ? metres : 0))?.map((s) => s.edge.id);
  assert.deepEqual(way(laneStates(edges)), [0, 1, 5, 6]);
  assert.deepEqual(way(laneStates(edges), 150), [0, 1, 5, 6], "A detour of 200 m is too long");
  assert.deepEqual(way(laneStates(edges), 2000), [0, 2, 3, 4, 5, 6]);
  assert.deepEqual(way(laneStates(edges, { usable: (e) => e.id !== 3 }), 2000), [0, 1, 5, 6], "The only way home stays");
  assert.equal(way(laneStates(edges, { usable: (e) => e.id !== 3, barred: new Set([cut]) })), undefined);
});
