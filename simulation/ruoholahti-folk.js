import { levels, ruoholahti } from "../domain/ruoholahti-way.js";
import { rounds } from "./rounds.js";

// People between the doors in the street and the platform of Ruoholahti, an estimate like
// everybody else down there: in at a door, down, a wait on the platform, and up again.
const { platform, street } = levels, { doors: [A, B], flights: [, [long]] } = ruoholahti;
const halfRound = (u, w) => [-u, -w], down = -long.lanes.find(({ way }) => way > 0).w, ups = long.lanes.filter(({ way }) => way < 0).map(({ w }) => -w);
const top = -long.from, foot = -long.to;

function round(i, look) {
  const side = 0.5 * look(), climb = ups[i % 2], k = look() < 0.5 ? -1 : 1, at = [2 + 44 * look(), k * (5 + 6 * look())];
  const into = i % 3 ? [B.at(0.5, -0.9), B.at(0.5, 0.9), [-76 - side, 3.2]] : [A.at(0.5, -0.9), A.at(0.5, 0.9), [-77 + side, -1.4]];
  const off = i % 4 ? [[-76.4 + side, -1.8], A.at(-0.5, 0.9), A.at(-0.5, -0.9)] : [[-75.6 - side, 2.2], B.at(-0.5, 0.9), B.at(-0.5, -0.9)];
  return [
    { away: 6 + 50 * look() },
    { y: street, walk: [...into, [-71.6, down], [top - 0.1, down]] },
    { ride: long, w: -down, way: 1, lies: halfRound },
    { y: platform, walk: [[foot + 0.1, down], [-8, down + side], [-3 + side, down], [-1 - side, k * 5], at] },
    { y: platform, wait: 15 + 80 * look(), at, turn: k < 0 ? Math.PI : 0 },
    { y: platform, walk: [at, [-1 - side, k * 5], [-3 + side, -1.4], [-8, -1.8 + side], [foot + 1.4, climb], [foot + 0.1, climb]] },
    { ride: long, w: -climb, way: -1, lies: halfRound },
    { y: street, walk: [[top - 0.1, climb], [-71.8, climb], ...off] },
  ];
}
export const folk = (plan, count) => rounds({ count, seed: 1993, legs: round, find: () => undefined, height: () => platform, toWorld: plan.toWorld });

// Whether somebody there can be in sight: on the same floor, or up and down the shaft.
export function inSight(plan, eye, p) {
  const inShaft = (x, z) => Math.abs(plan.toLocal(x, z)[1] + 0.5) < 4.2;
  return Math.abs(eye.y - 1.7 - p.y) < 3 || inShaft(eye.x, eye.z) && inShaft(p.px, p.pz);
}
