import { levels, puotila } from "../domain/puotila-way.js";
import { rounds } from "./rounds.js";

// People between the two doors in the street and the platform of Puotila, an estimate like
// everybody else down there: in at a door, down the stairs, a wait on the platform, and up
// again on the escalator, often at the other end.
const { platform } = levels, { doors: [A, B], flights: [[east], [west]] } = puotila;
// Half round, as the western stairs are laid.
const ends = [
  { k: 1, f: east, door: A, street: levels.east, walk: (side) => [[92.4 + side, 5.5], [90.4, 1.2 + side]] },
  { k: -1, f: west, door: B, street: levels.west, walk: (side) => [[-100, 0.6 + side], [-96.4, 0.6 + side]] },
].map((end) => {
  const { k, f } = end, lanes = f.lanes.map(({ w, way }) => ({ w: k * w, way })), stones = lanes.filter(({ way }) => !way).map(({ w }) => w);
  return { ...end, stones, climb: lanes.find(({ way }) => way).w, flight: { p: k * f.end, q: k * f.begin, low: f.low, high: f.high, count: f.stones, first: 0 } };
});
const find = ([u, w]) => {
  const end = ends.find(({ k, f }) => k * u > f.to - 0.5 && k * u < f.from + 0.5);
  return end?.stones.some((at) => Math.abs(w - at) < 0.45) ? { flight: end.flight, a: u } : undefined;
};
const height = ([u]) => { const end = ends.find(({ k, f }) => k * u > (f.from + f.to) / 2); return end ? end.street : platform; };

function round(i, look) {
  const side = 0.5 * look(), into = ends[i % 2], off = ends[i % 3 ? i % 2 : 1 - i % 2], stone = into.stones[(i >> 1) % 2], edge = look() < 0.5 ? -1 : 1, at = [-52 + 104 * look(), edge * (2.2 + 0.9 * look())];
  // Round the columns and the benches, which stand in the middle.
  const lies = off.k > 0 ? undefined : (u, w) => [-u, -w], aisle = edge * (1.7 + side);
  return [
    { away: 6 + 50 * look() },
    { walk: [into.door.at(0.5, -0.9), into.door.at(0.5, 0.9), ...into.walk(side), [into.k * (into.f.from + 1.5), stone], [into.k * (into.f.from + 0.6), stone], [into.k * (into.f.to - 0.8), stone], [into.k * (into.f.to - 1.6), stone], [into.k * 71.5, into.k * -0.7], [into.k * 67, aisle], at] },
    { y: platform, wait: 15 + 80 * look(), at, turn: edge < 0 ? Math.PI : 0 },
    { y: platform, walk: [at, [off.k * 67, aisle], [off.k * 71.5, off.k * 0.4], [off.k * (off.f.to - 1.4), off.climb], [off.k * (off.f.to - 0.1), off.climb]] },
    { ride: off.f, w: off.k * off.climb, way: -1, ...(lies && { lies }) },
    { y: off.street, walk: [[off.k * (off.f.from + 0.1), off.climb], [off.k * (off.f.from + 1.4), off.climb], ...off.walk(side).toReversed().slice(1), off.door.at(-0.5, 0.9), off.door.at(-0.5, -0.9)] },
  ];
}
export const folk = (plan, count) => rounds({ count, seed: 1998, legs: round, find, height, toWorld: plan.toWorld });

// Whether somebody there can be in sight: on the same floor, or up and down the same stairs.
export function inSight(plan, eye, p) {
  const stairs = (x, z) => { const [u, w] = plan.toLocal(x, z); return Math.abs(w) < 4 && Math.abs(u) > 73 ? Math.sign(u) : 0; }, mine = stairs(eye.x, eye.z);
  return Math.abs(eye.y - 1.7 - p.y) < 2.6 || !!mine && mine === stairs(p.px, p.pz);
}
