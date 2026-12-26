import { kamppi, levels } from "../domain/kamppi-way.js";
import { rounds } from "./rounds.js";

// People between the four doors in the street and the platform of Kamppi, an estimate like
// everybody else down there: in at a door, down, a wait on the platform, and up again on
// the same side. They stand on the right of the steps and keep to the right in the rooms.
const { platform } = levels, { doors: [D, A, B, C], flights: [[east], [west]] } = kamppi;
const lanes = (f, k) => ({ down: k * f.lanes.find(({ way }) => way > 0).w, up: f.lanes.filter(({ way }) => way < 0).map(({ w }) => k * w) });
// The western flight is laid half round.
const halfRound = (u, w) => [-u, -w];
const eastern = lanes(east, 1), western = lanes(west, -1);

// A place on the platform, away from the benches in its middle.
const spot = (look, u) => [u, (look() < 0.5 ? -1 : 1) * (5 + 7 * look())];
function easternRound(i, look) {
  const side = 0.5 * look(), climb = eastern.up[i % 2], at = spot(look, 20 - 16 * look());
  return [
    { away: 6 + 50 * look() },
    { y: levels.east, walk: [D.at(-0.5, -0.9), D.at(-0.5, 0.9), [120, 13.9 - side], [104.5, 13.8 - side], [96, 13 - side], [89.6, 12.2 - side / 4], [86.2 - side, 10], [82.9 - side, 3], [81.8, eastern.down + 0.2], [81.2, eastern.down], [east.from + 0.1, eastern.down]] },
    { ride: east, w: eastern.down, way: 1 },
    { y: platform, walk: [[east.to - 0.1, eastern.down], [31, eastern.down + 0.3], at] },
    { y: platform, wait: 15 + 80 * look(), at, turn: look() < 0.5 ? 0 : Math.PI },
    { y: platform, walk: [at, [30, climb + 0.6], [east.to - 0.1, climb]] },
    { ride: east, w: climb, way: -1 },
    { y: levels.east, walk: [[east.from + 0.1, climb], [81.4, climb], [84.4 + side, 2], [86.6 + side, 8.6], [88.4, 13.4 + side], [96, 15 + side], [104.5, 15.6 + side], [120, 15.6 + side], D.at(0.5, 0.9), D.at(0.5, -0.9)] },
  ];
}
const ways = {
  A: { in: (s) => [A.at(0.5, -0.9), A.at(0.5, 0.9), [-120.4 - s, -16]], out: (s) => [[-118.6 + s, -16], A.at(-0.5, 0.9), A.at(-0.5, -0.9)] },
  B: { in: (s) => [B.at(0.5, -0.9), B.at(0.5, 0.9), [-126, -0.8 - s / 2], [-121, -0.4]], out: (s) => [[-121.4, -2.8], [-125, -2.6 + s / 2], B.at(-0.5, 0.9), B.at(-0.5, -0.9)] },
  C: { in: (s) => [C.at(0.5, -0.9), C.at(0.5, 0.9), [-119.4 + s, 5]], out: (s) => [[-121 - s / 2, 3], C.at(-0.5, 0.9), C.at(-0.5, -0.9)] },
};
function westernRound(i, look) {
  const side = 0.5 * look(), climb = western.up[i % 2], at = spot(look, -38 + 18 * look()), way = ways["ABC"[i % 3]];
  return [
    { away: 6 + 50 * look() },
    { y: levels.west, walk: [...way.in(side), [-118, western.down - 0.3], [-115, western.down], [-west.from - 0.1, western.down]] },
    { ride: west, w: -western.down, way: 1, lies: halfRound },
    { y: platform, walk: [[-west.to + 0.1, western.down], [-48.8, western.down], at] },
    { y: platform, wait: 15 + 80 * look(), at, turn: look() < 0.5 ? 0 : Math.PI },
    { y: platform, walk: [at, [-48, climb], [-west.to + 0.1, climb]] },
    { ride: west, w: -climb, way: -1, lies: halfRound },
    { y: levels.west, walk: [[-west.from - 0.1, climb], [-118.4, climb], ...way.out(side)] },
  ];
}
export const round = (i, look) => (i % 2 ? westernRound(i >> 1, look) : easternRound(i >> 1, look));
export const kamppiFolk = (plan, count) => rounds({ count, seed: 1983, legs: round, find: () => undefined, height: () => platform, toWorld: plan.toWorld });

// Whether somebody there can be in sight: not from the one end to the other but on the
// platform, and between that and the rooms above only down the shaft.
export function inSight(plan, eye, p) {
  const [u, w] = plan.toLocal(eye.x, eye.z), [a, b] = plan.toLocal(p.px, p.pz), low = eye.y < platform + 5;
  if (low && p.y < platform + 5) return true;
  if (u * a < 0) return false;
  const beside = (v) => Math.abs(v) < 4.2;
  return Math.abs(eye.y - p.y) < 5 || beside(w) && beside(b);
}
