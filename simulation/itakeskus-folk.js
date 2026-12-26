import { shortWays } from "../domain/short-ways.js";
import { rounds } from "./rounds.js";

// People between the doors in the street and the two platforms of Itäkeskus, an estimate like
// everybody else down there: in at a door, down, a wait on the platform, and up again. Some
// change from the northern platform to the southern one through the house over both.
const { street, platform, doors: [A, B, C], wells: [first, north, up, south, east] } = shortWays["Itäkeskus"];
const stairs = [first, north, south, east].map(({ own: { k, stair, foot, top }, stair: [n, s] }) => ({ n, s, from: Math.min(k * foot, k * top) - 1, to: Math.max(k * foot, k * top) + 1, flight: { p: k * stair.to, q: k * stair.from, low: platform, high: street, count: stair.steps, first: 0 } }));
const find = ([u, w]) => { const one = stairs.find(({ n, s, from, to }) => w > n && w < s && u > from && u < to); return one && { flight: one.flight, a: u }; };
// The walks over stairs lead up at both ends of the platforms, away from their middle.
const height = ([u]) => (u < -22 || u > 50.5 ? street : platform);
const halfRound = (u, w) => [-u, -w];
// Where one steps on and off, by the floor.
const end = ({ own: { k, flight }, escalator: { w } }, y) => [k * (y === street ? flight.from + 0.1 : flight.to - 0.1), w];
const ride = ({ own: { k, flight }, escalator: { w, way } }) => ({ ride: flight, w: k * w, way, ...(k < 0 && { lies: halfRound }) });

function round(i, look) {
  const side = 0.5 * look(), door = i % 3 ? B : A, deep = i % 3 ? 7.4 : 4.4, hall = [-53 + side, 5.6 + side];
  const into = [door.at(0.5, -0.9), door.at(0.5, 0.9), [-59 + side, deep], hall], off = [[-53 - side, 6.4 + side], [-59.4 + side, deep], door.at(-0.5, 0.9), door.at(-0.5, -0.9)];
  const edge = look() < 0.5 ? -5.1 : 0.7, at = [-10 + 48 * look(), edge], far = [-12 + 50 * look(), 11.1 - 0.3 * look()], wait = (spot, turn) => ({ y: platform, wait: 15 + 80 * look(), at: spot, turn });
  const toNorth = [{ y: street, walk: [...into, [-31.5, 1.6], [-28.4, -3.15], end(north, street)] }, ride(north), { y: platform, walk: [end(north, platform), [-15.4, -3.1], [-13.6, edge], at] }, wait(at, edge < -2 ? Math.PI : 0)];
  const fromNorth = (end) => ({ walk: [at, [-13.6, edge], [-15.4, -1.5], [-27, -1.5], [-29.4, -1.2], ...end] });
  const toSouth = [[-29.4, 12.4], [-27.4, 13.4], [-16, 13.4], [-13.6, 11.2], far], fromSouth = i % 4
    ? [{ y: platform, walk: [far, [-13.6, 11.4], [-16, 15], end(south, platform)] }, ride(south), { y: street, walk: [end(south, street), [-28.4, 14.9], [-31.5, 9.4], ...off] }]
    : [{ y: platform, walk: [far, [-13.6, 11.2], [-31, 11.2], [-52.4, 11.3], [-52.8, 13.4], end(up, platform)] }, ride(up), { y: street, walk: [end(up, street), [-41.4, 13.4], [-40.6, 10.6], ...off] }];
  const away = { away: 6 + 50 * look() };
  if (i % 5 === 0) return [away, ...toNorth, fromNorth([[-31.6, 5], ...toSouth]), wait(far, Math.PI), ...fromSouth];
  if (i % 5 < 3) return [away, { walk: [...into, [-31.6, 8.6], ...toSouth] }, wait(far, Math.PI), ...fromSouth];
  if (i % 5 === 3) return [away, ...toNorth, fromNorth([[-31.6, 4.6], ...off])];
  const near = [16 + 26 * look(), edge];
  return [
    away,
    { y: street, walk: [C.at(0.4, -0.9), C.at(0.4, 0.9), [66.5, -3.4 + side], [57, -3.5], end(east, street)] }, ride(east), { y: platform, walk: [end(east, platform), [44.6, -3.4], [43, edge], near] }, wait(near, edge < -2 ? Math.PI : 0),
    { walk: [near, [43, edge], [44.6, -1.8], [47.4, -1.8], [56.4, -1.7], [66.5, -1.6 - side], C.at(-0.4, 0.9), C.at(-0.4, -0.9)] },
  ];
}
// On a phone, where two platforms with trains are in view already.
export const few = 12;
export const folk = (plan, count) => rounds({ count, seed: 1982, legs: round, find, height, toWorld: plan.toWorld });

// Whether somebody there can be in sight: on the same floor, or at the same stairs. The floor
// between them hides everybody else.
const reach = 3, wells = [first, north, up, south, east].map(({ foot, top, north: n, south: s }) => [Math.min(foot, top) - reach, Math.max(foot, top) + reach, n - reach, s + reach]);
export function inSight(plan, eye, p) {
  if (Math.abs(eye.y - 1.7 - p.y) < 1) return true;
  const [u, w] = plan.toLocal(eye.x, eye.z), [a, b] = plan.toLocal(p.px, p.pz);
  return wells.some(([l, r, n, s]) => a > l && a < r && b > n && b < s && u > l - 8 && u < r + 8 && w > n - 2 && w < s + 2);
}
