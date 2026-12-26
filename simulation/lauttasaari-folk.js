import { lauttasaari, levels } from "../domain/lauttasaari-way.js";
import { rounds } from "./rounds.js";

// People between door B in the street and the platform of Lauttasaari, an estimate like
// everybody else down there: in, down, a wait on the platform, and up again.
const { platform, street } = levels, { doors: [B], flights: [[long]] } = lauttasaari;
const down = long.lanes.find(({ way }) => way > 0).w, ups = long.lanes.filter(({ way }) => way < 0).map(({ w }) => w);

function round(i, look) {
  const side = 0.5 * look(), climb = ups[i % 2], k = look() < 0.5 ? -1 : 1, at = [50 - 50 * look(), k * (3.4 + 3 * look())];
  return [
    { away: 6 + 50 * look() },
    { y: street, walk: [B.at(0.5, -0.9), B.at(0.5, 0.9), [118 - side, -9.6], [118 - side, -2], [117.4, down], [long.from + 0.1, down]] },
    { ride: long, w: down, way: 1 },
    { y: platform, walk: [[long.to - 0.1, down], [58, down], [54, k * 2.5], at] },
    { y: platform, wait: 15 + 80 * look(), at, turn: k < 0 ? Math.PI : 0 },
    { y: platform, walk: [at, [55, k * 2], [58, climb], [long.to - 0.1, climb]] },
    { ride: long, w: climb, way: -1 },
    { y: street, walk: [[long.from + 0.1, climb], [118, climb], [119.4 + side, -2], [119.2 + side, -9.8], [117.6, -11.6], B.at(-0.5, 0.9), B.at(-0.5, -0.9)] },
  ];
}
export const folk = (plan, count) => rounds({ count, seed: 2018, legs: round, find: () => undefined, height: () => platform, toWorld: plan.toWorld });

// Whether somebody there can be in sight: on the same floor, or up and down the shaft.
export function inSight(plan, eye, p) {
  const inShaft = (x, z) => Math.abs(plan.toLocal(x, z)[1] - 2.2) < 4.2;
  return Math.abs(eye.y - 1.7 - p.y) < 3 || inShaft(eye.x, eye.z) && inShaft(p.px, p.pz);
}
