import { toLocal, toWorld } from "./great-hall.js";
import { stands } from "./indoors.js";
import { levels } from "./metro-way.js";
import { find as findShort, lay, wayRoom } from "./short-ways.js";
import { ceiling as ringCeiling, passages } from "./station-tunnel.js";

// The passage from Rautatientori west under the block of Sokos and on towards Forum, in the
// metres of domain/great-hall.js: u east, w south, heights over the sea.
//
// Mapped (OpenStreetMap, 26 December 2026): the middle lines of the passages (ways 23653322, 45314105,
// 45314106, 45314107 and the one towards exit F), the stairs of exits S (18379391, node
// 664317439) and F (28903127, node 189438734), and the houses that both come up in.
//
// Our estimate: all widths, heights, materials and lamps. The map has no steps on the passage, but the
// stairs at its end are much shorter than a floor at the level of the station would need:
// 7.4 m under a street at 6.3, 12.4 m under one at 7.1. So ours rises to the west, by 3 m on
// the first 56, which is less steep than one in fourteen, and stays under the street.
// The stairs of S are mapped less than 2 m from the middle of the passage. Ours lie 1 m
// nearer to the front of the house, and begin where there is room for both.
//
// Not built: what lies behind the ends. The map goes on into the basement of Sokos and
// through a sliding door into Forum. Ours ends at a shut door at both.
const unit = ([a, b]) => { const l = Math.hypot(a, b); return [a / l, b / l]; };
const minus = (p, q) => [p[0] - q[0], p[1] - q[1]], along = (p, d, s, r = 0) => [p[0] + d[0] * s - d[1] * r, p[1] + d[1] * s + d[0] * r];
const cross = ([a, b], [c, d]) => a * d - b * c, dot = ([a, b], [c, d]) => a * c + b * d;
// Where the line through p along d meets that through q along e.
function meet(p, d, q, e) { const t = cross(minus(q, p), e) / cross(d, e); return along(p, d, t); }

// The frame of stairs that rise along `d` from `at`: x up along them, z to the right.
function frameAt(at, d) {
  const inside = (q) => { const p = minus(q, at); return [dot(p, d), cross(d, p)]; };
  return { at, turn: Math.atan2(-d[1], d[0]), spot: (x, z) => along(at, d, x, z), toWorld: (x, z) => toWorld(...along(at, d, x, z)), toLocal: (a, b) => inside(toLocal(a, b)), inside };
}
const start = [passages.far[0], (passages.far[2] + passages.far[3]) / 2];
const bend = [-132.1, 35.2], fork = [-143.6, 44.2], stairsS = [-150.9, 54], turnR = [-159.9, 58], crossF = [-171.1, 89.8], forumDoor = [-180.9, 120.8], sokosEnd = [-154.8, -16.3], sokosBend = [-149.8, 38.5];
// Along the front of Sokos, and along the little house over exit F.
const dS = unit([-6.2, 4.1]), dF = unit([-4.15, -6.2]), frontF = [-188.2, 72.25];
export const frameS = frameAt(along(turnR, dS, dot(minus(stairsS, turnR), dS)), dS);
export const frameF = frameAt(along(frontF, dF, dot(minus([-181, 83.1], frontF), dF)), dF);
const wide = { trunk: 2, side: 1.6, sokos: 1.7, toF: 1.35 };
// Floor and ceiling at the bends.
const heights = { start: [levels.deck, ringCeiling], bend: [1.2, 4.2], fork: [1.8, 4.6], hall: [2.1, 4.8], cross: [2.2, 4.9], forum: [2.6, 5.3], sokos: [1.2, 3.9] };

// A cell is a flat or sloping piece of floor with corners in the order of the sun, as [u, w].
// Cells that share a side are open to each other, every other side is a wall. A gate is a
// hole in a wall: { a, b, high }, from corner to corner of the hole.
export const cells = [], gates = [];
const flat = (points, [floor, ceiling]) => cells.push({ points, floor: () => floor, ceiling: () => ceiling });
// A strip between two sides [left, right], as one looks along d. It slopes from `s0` to `s1` metres after p.
function strip(from, to, p, d, half, low, high, s0, s1) {
  if (low === high) return flat([from[0], to[0], to[1], from[1]], low);
  const cut = (s) => [along(p, d, s, -half), along(p, d, s, half)], [a, b] = [cut(s0), cut(s1)], share = (u, w) => Math.max(0, Math.min(1, (dot(minus([u, w], p), d) - s0) / (s1 - s0)));
  flat([from[0], a[0], a[1], from[1]], low);
  cells.push({ points: [a[0], b[0], b[1], a[1]], slope: true, floor: (u, w) => low[0] + (high[0] - low[0]) * share(u, w), ceiling: (u, w) => low[1] + (high[1] - low[1]) * share(u, w) });
  flat([b[0], to[0], to[1], b[1]], high);
}
let corner;
const way = (p, q) => unit(minus(q, p)), length = (p, q) => Math.hypot(...minus(q, p));
// Both sides of a line, at the place where they meet those of the next.
const mitre = (p, d, h, e, k = h) => [-1, 1].map((s) => meet(along(p, d, 0, s * h), d, along(p, e, 0, s * k), e));
const d1 = way(start, bend), d2 = way(bend, fork), d3 = way(fork, stairsS), dK = way(fork, sokosBend), dL = way(sokosBend, sokosEnd), d4 = way(turnR, crossF), d5 = way(crossF, forumDoor);
{
  const mouth = [[start[0], passages.far[3]], [start[0], passages.far[2]]], open = [along(start, d1, 3, -wide.trunk), along(start, d1, 3, wide.trunk)], atBend = mitre(bend, d1, wide.trunk, d2);
  flat([mouth[0], open[0], open[1], mouth[1]], heights.start);
  strip(open, atBend, start, d1, wide.trunk, heights.start, heights.bend, 4, length(start, bend) - 1.6);
  // The fork is a triangle between the sides of its three ways.
  const left = (d, h) => along(fork, d, 0, -h), right = (d, h) => along(fork, d, 0, h);
  const south = meet(left(d2, wide.trunk), d2, left(d3, wide.trunk), d3), west = meet(right(d3, wide.trunk), d3, left(dK, wide.sokos), dK), north = meet(right(dK, wide.sokos), dK, right(d2, wide.trunk), d2);
  flat([south, west, north], heights.fork);
  const back = Math.max(dot(minus(fork, south), d2), dot(minus(fork, north), d2));
  strip(atBend, [south, north], bend, d2, wide.trunk, heights.bend, heights.fork, 1.6, length(bend, fork) - back - 0.1);
  // West to the hall before the stairs of S, which is as wide as both.
  const hallLeft = -3.5, base = frameS.spot(0, 0), entry = [meet(left(d3, wide.trunk), d3, along(base, dS, 0, hallLeft), dS), meet(right(d3, wide.trunk), d3, along(base, dS, 0, wide.side), dS)];
  const on = Math.max(dot(minus(south, fork), d3), dot(minus(west, fork), d3)) + 0.1, end = Math.min(...entry.map((p) => dot(minus(p, fork), d3))) - 0.1;
  strip([south, west], entry, fork, d3, wide.trunk, heights.fork, heights.hall, on, end);
  const foot = Math.max(...entry.map((p) => dot(minus(p, base), dS))) + 0.6, [a, split, b] = [hallLeft, -wide.side, wide.side].map((z) => frameS.spot(foot, z));
  frameS.foot = foot;
  flat([entry[0], a, split, b, entry[1]], heights.hall);
  const atR = mitre(turnR, dS, wide.side, d4);
  flat([split, atR[0], atR[1], b], heights.hall);
  // The crossing with the way to exit F.
  const axis = frameF.spot(0, 0), dY = way(crossF, [-176.9, 89.4]);
  corner = meet(crossF, dY, axis, dF);
  const l = (d, h) => along(crossF, d, 0, -h), r = (d, h) => along(crossF, d, 0, h);
  const east = [l(d4, wide.side), l(d5, wide.side)], e = meet(east[0], d4, east[1], d5), s = meet(r(d5, wide.side), d5, l(dY, wide.toF), dY), n = meet(r(dY, wide.toF), dY, r(d4, wide.side), d4);
  flat([e, s, n], heights.cross);
  strip(atR, [e, n], turnR, d4, wide.side, heights.hall, heights.cross, 2, length(turnR, crossF) - 4);
  const atY = mitre(corner, dY, wide.toF, dF), out = 0.9, footF = [frameF.spot(out, -wide.toF), frameF.spot(out, wide.toF)];
  frameF.foot = out;
  flat([s, atY[0], atY[1], n], heights.cross); flat([atY[0], footF[0], footF[1], atY[1]], heights.cross);
  const last = length(crossF, forumDoor), forum = [along(crossF, d5, last, -wide.side), along(crossF, d5, last, wide.side)];
  strip([e, s], forum, crossF, d5, wide.side, heights.cross, heights.forum, 4, last - 2);
  const atK = mitre(sokosBend, dK, wide.sokos, dL), far = length(sokosBend, sokosEnd), sokos = [along(sokosEnd, dL, 0, -wide.sokos), along(sokosEnd, dL, 0, wide.sokos)];
  flat([west, atK[0], atK[1], north], heights.fork);
  strip(atK, sokos, sokosBend, dL, wide.sokos, heights.fork, heights.sokos, 3, far - 3);
}
// The doors at both ends, which stay shut: the middle, the way one looks at them, and the floor.
export const shutDoors = [{ at: forumDoor, d: d5, floor: heights.forum[0] }, { at: sokosEnd, d: dL, floor: heights.sokos[0] }];
// The middle lines, for the lamps.
export const lines = [[along(start, d1, 0.6), bend], [bend, fork], [fork, along(stairsS, d3, 0)], [frameS.spot(frameS.foot - 0.4, 0), turnR], [turnR, crossF], [crossF, corner], [corner, frameF.spot(frameF.foot - 0.3, 0)], [crossF, along(forumDoor, d5, -0.4)], [fork, sokosBend], [sokosBend, along(sokosEnd, dL, -0.4)]];
// Boards across the way: the middle, the way one looks at them, the floor, and what they
// name, see presentation/west-passage-meshes.js.
export const boards = [
  { at: along(start, d1, 2.6), d: d1, floor: levels.deck, row: 0 }, { at: along(fork, d3, 3.2), d: d3, floor: heights.fork[0], row: 1 }, { at: along(fork, dK, 3.4), d: dK, floor: heights.fork[0], row: 2 },
  { at: along(crossF, d4, -4), d: d4, floor: heights.cross[0], row: 3 }, { at: along(crossF, way(crossF, corner), 2.4), d: way(crossF, corner), floor: heights.cross[0], row: 4 },
];
// The mouth towards the station, for the slats that close it until the other side is here.
export const mouth = { u: start[0], w: start[1], half: (passages.far[3] - passages.far[2]) / 2, height: heights.start[1] - heights.start[0], y: heights.start[0] };

const footS = frameS.foot, topS = footS + 1 + 27 * 0.28, topF = 11.2;
export const exitS = lay("Rautatientori S", {
  file: "rautatientori-s", steelSides: true, street: 6.27, platform: heights.hall[0], steps: 27, tread: 0.28,
  rooms: [[topS - 4.6, topS + 2.6, -3.5, -1.8]],
  wells: [{ foot: footS, open: [-2.65, 0.8], top: topS, clear: topS - 4.6, north: -3.5, south: -1.8, stair: [-3.5, -1.8] }],
  doors: [{ at: [topS + 1.3, -3.92], out: [0, -1], thick: 0.42 }], lifts: [], signs: [],
});
export const exitF = lay("Rautatientori F", {
  file: "rautatientori-f", steelSides: true, street: 7.09, platform: heights.cross[0], steps: 31, tread: 0.29,
  rooms: [[topF - 4.8, 12.6, -1.02, 1.02]],
  wells: [{ foot: frameF.foot, open: [0, 0.9], top: topF, clear: topF - 4.8, north: -1.02, south: 1.02, stair: [-1.02, 1.02] }],
  doors: [{ at: [12.95, 0], out: [1, 0], thick: 0.35, half: 0.9 }], lifts: [], signs: [],
});
export const westExits = [[exitS, frameS], [exitF, frameF]];
// The holes at the foot of both stairs, as the two corners on the floor.
for (const [exit, frame] of westExits) { const { foot, open: [z, half] } = exit.wells[0]; gates.push({ a: frame.spot(foot, z - half), b: frame.spot(foot, z + half), floor: exit.platform, high: 2.4 }); }

// The walls that are left: every side that no other cell shares, without the gates.
const near = (p, q) => length(p, q) < 0.02;
export const walls = [];
for (const cell of cells) cell.points.forEach((p, i) => {
  const q = cell.points[(i + 1) % cell.points.length];
  if (near(p, start.with(1, passages.far[3])) || near(q, start.with(1, passages.far[3]))) { if (Math.abs(p[0] - q[0]) < 0.02) return; }
  if (cells.some((other) => other !== cell && other.points.some((a, j) => near(a, q) && near(other.points[(j + 1) % other.points.length], p)))) return;
  const d = way(p, q), l = length(p, q), holes = gates.map((gate) => [gate, dot(minus(gate.a, p), d), dot(minus(gate.b, p), d)]).filter(([gate, s, t]) => Math.abs(cross(d, minus(gate.a, p))) < 0.02 && Math.min(s, t) > -0.02 && Math.max(s, t) < l + 0.02);
  walls.push({ p, q, cell, holes: holes.map(([gate, s, t]) => ({ gate, from: Math.min(s, t), to: Math.max(s, t) })) });
});
const solid = walls.flatMap(({ p, q, holes }) => {
  const d = way(p, q), parts = [];
  let from = 0;
  for (const { from: s, to } of [...holes].sort((x, y) => x.from - y.from)) { if (s > from + 0.02) parts.push([along(p, d, from), along(p, d, s)]); from = to; }
  if (length(p, q) > from + 0.02) parts.push([along(p, d, from), q]);
  return parts;
});
const away = ([u, w], [p, q]) => { const l = minus(q, p), t = Math.max(0, Math.min(1, dot(minus([u, w], p), l) / dot(l, l))); return Math.hypot(u - p[0] - l[0] * t, w - p[1] - l[1] * t); };
const holds = ({ points }, at) => points.every((p, i) => cross(minus(points[(i + 1) % points.length], p), minus(at, p)) >= -0.001);
const room = 0.36, us = cells.flatMap(({ points }) => points.map(([u]) => u)), ws = cells.flatMap(({ points }) => points.map(([, w]) => w));
const bounds = [Math.min(...us), Math.max(...us), Math.min(...ws), Math.max(...ws)];
export function find(x, z, eye) {
  const at = toLocal(x, z), [u, w] = at;
  if (u < bounds[0] || u > bounds[1] || w < bounds[2] || w > bounds[3]) return;
  const cell = cells.find((one) => holds(one, at));
  if (!cell || !stands(cell.floor(u, w), eye) || solid.some((wall) => away(at, wall) < room)) return;
  return { floor: cell.floor(u, w), ceiling: cell.ceiling(u, w) };
}
const ends = [0, 1].flatMap((i) => [2, 3].map((j) => toWorld(bounds[i], bounds[j]))), span = (i) => [Math.min(...ends.map((p) => p[i])), Math.max(...ends.map((p) => p[i]))];
export const westRoom = {
  box: [...span(0), ...span(1)], deep: true,
  floor: (x, z, eye) => find(x, z, eye)?.floor ?? -Infinity,
  ceiling(x, z, eye) { const at = find(x, z, eye); return at ? Math.min(at.ceiling - 0.2, at.floor + 2.3) : -Infinity; },
};
export const westRooms = [westRoom, ...westExits.map(([exit, frame]) => wayRoom(exit, frame))];
// Whether somebody is below, or behind one of the doors.
export const inWest = (x, z, eye) => !!find(x, z, eye) || westExits.some(([exit, frame]) => findShort(exit, frame, x, z, eye)?.inside);
