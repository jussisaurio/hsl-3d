import assert from "node:assert/strict";
import { test } from "node:test";
import { coordinate, greenOf, shareGreen } from "../domain/junction-lights.js";
import { laneTours, streetEdges } from "../domain/lane-graph.js";
import { signalPlan } from "../domain/signal-plan.js";

const junction = (offset = 1) => ({ offset });
// [metres, unused here, junction, main street, lane]
const stop = (at, group, main, lane) => [at, 0, group, main, lane];

test("the fuller street gets the longer green and the two never overlap", () => {
  const group = junction(7);
  const main = stop(50, group, true, 1), side = stop(50, group, false, 2);
  for (const [a, b] of [[1, 1], [1, 5], [5, 1], [1, 0], [0, 1]]) {
    shareGreen([{ stops: [main], weight: a }, { stops: [side], weight: b }]);
    const [from, green] = greenOf(main), [next, sideGreen] = greenOf(side);
    if (a !== b) assert.equal(green > sideGreen, a > b);
    assert(Math.min(green, sideGreen) >= 9, "both streets get through");
    const wait = (next - from + signalPlan.period) % signalPlan.period;
    assert(wait > green && signalPlan.period - wait > sideGreen, `green ${green} and ${sideGreen}, ${wait} s apart`);
  }
});

test("the fullest lane counts, not the number of lanes", () => {
  const group = junction();
  const main = [1, 2, 3].map((lane) => ({ stops: [stop(50, group, true, lane)], weight: 1 }));
  shareGreen([...main, { stops: [stop(50, group, false, 9)], weight: 1 }]);
  assert.equal(group.green[0], group.green[1]);
});

test("a junction with lamps of its own keeps their plan", () => {
  const group = junction(6), next = junction(20);
  const runs = [{ stops: [stop(10, group, false, 1), stop(110, next, true, 2)], length: 900, weight: 9 }];
  const lamps = (g) => (g === group ? 12 : undefined);
  shareGreen(runs, (g) => lamps(g) !== undefined);
  coordinate(runs, lamps);
  assert.deepEqual(greenOf(runs[0].stops[0]), [12 + signalPlan.sideStart, signalPlan.sideGreen]);
});

test("the next light turns green for the cars that the last one let go", () => {
  const groups = [0, 1, 2].map((i) => junction(1 + i * 13));
  const runs = [{ stops: groups.map((g, i) => stop(100 + i * 150, g, true, i)), length: 3000, weight: 1 }];
  shareGreen(runs);
  const { before, after } = coordinate(runs);
  assert(after < 0.05 && after < before);
  const lead = (groups[1].offset - groups[0].offset + signalPlan.period) % signalPlan.period;
  assert(Math.abs(lead - 15) < 2, `${lead} s for 150 m`); // 20 s to drive, 5 s for its own queue
});

test("a busy light gets a tour of its own through every lane", () => {
  const side = (nodes, xz) => ({ class: 2, nodes, xz: xz.map((v) => v * 10), one: 1, lanes: [3, 0], turns: ["right|right|right"] });
  const edges = streetEdges([side([1, 2], [0, 0, 200, 0]), side([2, 3], [200, 0, 200, 200]), side([3, 4], [200, 200, 0, 200]), side([4, 1], [0, 200, 0, 0])]);
  const { tours } = laneTours(edges, { busy: ({ edge }) => edge.id === 0 });
  const extra = tours.filter((tour) => tour.busy);
  assert.deepEqual(extra.map((tour) => tour.find((s) => s.edge.id === 0).lane).sort(), [0, 1, 2]);
  assert.equal(laneTours(edges).tours.filter((tour) => tour.busy).length, 0);
});
