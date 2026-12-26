import { koivusaari, levels } from "../domain/koivusaari-way.js";
import { rounds } from "./rounds.js";

// People between the door in the street and the platform of Koivusaari, an estimate like
// everybody else down there: in, down, a wait on the platform, and up again.
const { platform, street } = levels, { doors: [A], flights: [[long]] } = koivusaari;
const down = long.lanes.find(({ way }) => way > 0).w, ups = long.lanes.filter(({ way }) => way < 0).map(({ w }) => w);

function round(i, look) {
  const side = 0.5 * look(), climb = ups[i % 2], k = look() < 0.5 ? -1 : 1, at = [18 - 50 * look(), k * (4.4 + 2.6 * look())];
  return [
    { away: 6 + 50 * look() },
    { y: street, walk: [A.at(0.5, -0.9), A.at(0.5, 0.9), [90.6, 6.4 - side], [94.4 + side, 4.6], [94.2 + side, -1], [92, down], [long.from + 0.1, down]] },
    { ride: long, w: down, way: 1 },
    { y: platform, walk: [[long.to - 0.1, down], [27, down], [24 - side, k * 3], at] },
    { y: platform, wait: 15 + 80 * look(), at, turn: k < 0 ? Math.PI : 0 },
    { y: platform, walk: [at, [23 + side, k * 2], [27, climb], [long.to - 0.1, climb]] },
    { ride: long, w: climb, way: -1 },
    { y: street, walk: [[long.from + 0.1, climb], [91.6, climb], [92.6 + side, 4.6], [91, 7.4 - side], A.at(-0.5, 0.9), A.at(-0.5, -0.9)] },
  ];
}
export const folk = (plan, count) => rounds({ count, seed: 2017, legs: round, find: () => undefined, height: () => platform, toWorld: plan.toWorld });

// Whether somebody there can be in sight: on the same floor, or up and down the shaft.
export function inSight(plan, eye, p) {
  const inShaft = (x, z) => Math.abs(plan.toLocal(x, z)[1]) < 4.2;
  return Math.abs(eye.y - 1.7 - p.y) < 3 || inShaft(eye.x, eye.z) && inShaft(p.px, p.pz);
}
