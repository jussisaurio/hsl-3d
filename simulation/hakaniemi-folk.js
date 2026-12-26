import { atDoor, corridor, entrance, landing, levels, long, outer, short, stairHeight } from "../domain/hakaniemi-way.js";
import { rounds } from "./rounds.js";

// People between the door in the street and the platform of Hakaniemi, an estimate like
// everybody else down there: in at the door, down, a wait on the platform, and up again
// by the other escalators. Behind the door nobody sees them. They keep to the right.
const { street, hall, bridge, platform } = levels;
const stair = { p: outer.to, q: outer.from, low: hall, high: street, count: outer.steps, first: 0 };
const stairAt = ([u, w]) => (u > 74 && u < corridor.east && w > outer.north && w < outer.south ? { flight: stair, a: u } : undefined);
const down = { short: short.lanes.find(({ way }) => way > 0).w, long: long.lanes.find(({ way }) => way > 0).w };
const up = { short: short.lanes.find(({ way }) => way < 0).w, long: long.lanes.filter(({ way }) => way < 0).map(({ w }) => w) };

export function round(i, look) {
  const side = 0.35 * look(), climb = up.long[i % up.long.length], at = [4 - 14 * look(), (look() < 0.5 ? -1 : 1) * (0.9 + 0.8 * look())];
  const outside = entrance.at(entrance.t + 0.5, -0.9), sill = entrance.at(entrance.t + 0.5, 0.9), back = [entrance.at(entrance.t - 0.5, 0.9), entrance.at(entrance.t - 0.5, -0.9)];
  return [
    { away: 6 + 50 * look() },
    { walk: [outside, sill, [74.6, -6.9], [outer.to + 1, -6.85], [83.7 - side, -8.6], [83.4 - side, -14], [82 - side, -18.4], [79, down.long], [long.from + 0.1, down.long]] },
    { ride: long, w: down.long, way: 1 },
    { y: bridge, walk: [[long.to - 0.1, down.long], [38, down.long], [32, -19.6 - side], [26, -18.2], [24.9 - side, -14], [24.8 - side, -4], [25.3, down.short - 0.2], [short.from + 0.1, down.short]] },
    { ride: short, w: down.short, way: 1 },
    { y: platform, walk: [[short.to - 0.1, down.short], [13.9, -0.6], [12, -0.6], at] },
    { y: platform, wait: 15 + 80 * look(), at, turn: look() < 0.5 ? 0 : Math.PI },
    { y: platform, walk: [at, [12, 0.75], [13.9, 0.75], [short.to - 0.1, up.short]] },
    { ride: short, w: up.short, way: -1 },
    { y: bridge, walk: [[short.from + 0.1, up.short], [25.7, up.short - 0.1], [26.4 + side, -1.4], [26.5 + side, -4], [26.4 + side, -14], [29, -17.6 + side], [38, climb], [long.to - 0.1, climb]] },
    { ride: long, w: climb, way: -1 },
    { walk: [[long.from + 0.1, climb], [79, climb], [83.6 + side, -16], [84.7 + side, -13], [84.7 + side, -9], [83.4, -7.9], [outer.to + 1, -7.85], [74.6, -7.7], ...back] },
  ];
}
// The floor of the two upper rooms, with the stair between them.
export const height = ([u, w]) => (w < outer.north - 0.5 && u > long.from - 2 ? hall : atDoor(u, w)[0] < 1.2 ? street : stairHeight(outer, u));
export const hakaniemiFolk = (plan, count) => rounds({ count, seed: 1977, legs: round, find: stairAt, height, toWorld: plan.toWorld });

// Whether somebody there can be in sight: between the platform and the floors over it
// one sees only within the house round the escalators.
export function inSight(plan, eye, p) {
  const low = eye.y < bridge + 0.6, their = p.y < bridge - 0.4;
  if (low === their) return true;
  const [u, w] = plan.toLocal(eye.x, eye.z), [a] = plan.toLocal(p.px, p.pz), foot = (v) => v > short.to - 5 && v < landing.west + 6;
  return Math.abs(w) < 6 && foot(u) && foot(a);
}
