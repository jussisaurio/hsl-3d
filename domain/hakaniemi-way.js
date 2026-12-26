import { stands } from "./indoors.js";
import { flight } from "./metro-way.js";

// The way from the street to the platform of Hakaniemi, in the local metres of its hall
// (domain/station-halls.js): u east, w south of the middle, heights over the sea.
//
// Mapped (OpenStreetMap): entrance B (node 10719145719) and the stairs behind it (way
// 1238138491), the corridor one floor down (18377579), the three long escalators
// (18377621, 1580250910, 1580250911), the corridor over the track to the west (182700326),
// from its end two escalators down to the west (18377770, 1580250912) and stairs to the
// east (1580250905), which way each escalator runs, and the lifts. The platform lies 21 m
// under the sea (published, without a source there).
//
// Our estimate: every other height, all widths, lamps and materials. Two things do not fit
// together: at 30 degrees the long escalators are 35 m long for these heights, and 46.5 m
// are mapped. They stand in the middle of the mapped line, with more level floor at both
// ends. The escalators and stairs over the platform begin at one point of the map, so they
// are moved apart by a metre or two.
//
// Not built: entrance A with its escalator, and the southern ticket hall, whose way down is
// closed until 2027 while its escalators are renewed.
export const levels = { street: 5.7, hall: 2.1, bridge: -16.7, platform: -21 };
const { street, hall: upper, bridge: middle, platform } = levels;
const up = -1, down = 1;
export const short = flight(24.2, 15.3, middle, platform, 0.65, [{ w: -0.8, way: down }, { w: 0.9, way: up }]);
export const long = flight(76.5, 41.7, upper, middle, 0.75, [{ w: -20.7, way: down }, { w: -18.6, way: up }, { w: -16.4, way: up }]);
export const flights = [short, long];

// The house on the platform from inside, a hand's breadth within its walls.
export const house = { west: 14.0, east: 34.2, north: -1.65, south: 1.75, ceiling: -14.1, wall: 0.1, door: 2.6 };
short.walls = [house.north, house.south];
export const shaft = { north: -22.4, south: -14.7, middle: -18.55, spring: 2.1, rise: 1.2, door: 2.6 };
long.walls = [shaft.north, shaft.south];
// Fixed stairs: from the top at `from` down towards larger u.
export const stairs = [
  { from: 26.6, high: middle, low: platform, steps: 26, tread: 0.254, north: house.north, south: house.south },
  { from: 75.6, high: street, low: upper, steps: 22, tread: 0.3, north: -8.55, south: -6.15 },
];
for (const one of stairs) one.to = one.from + one.steps * one.tread;
export const [inner, outer] = stairs;

// Where the hall lies in the city, as its rails give it (domain/station-halls.js). The
// door in the street stands there before the rails are loaded.
export const site = { x: 613.0803, z: -707.0977, yaw: 1.613256 };

// Halls and corridors: west, east, north, south, floor and ceiling.
const box = (west, east, north, south, floor, ceiling) => ({ west, east, north, south, floor, ceiling });
export const neck = box(23.4, 27.6, shaft.south, house.north, middle, house.ceiling);
export const landing = box(23.4, 41.7, shaft.north, shaft.south, middle, house.ceiling);
export const ticket = box(76.5, 86, shaft.north, shaft.south, upper, 4.7);
export const corridor = box(82.2, 86, shaft.south, 1.2, upper, 4.7);
export const lifts = box(78.6, 82.2, -5.6, 1.2, upper, 4.7);
// Where the corridor to entrance A goes on, and the leaves of the three lifts.
export const shut = { u: 84.1, w: shaft.north, half: 1.5, height: 2.4 };
export const leaves = [0, -1.8, -4.2].map((w) => ({ u: lifts.west, w, half: 0.5, height: 2.15 }));

// The room behind entrance B, against the front of the house, which runs askew: from its
// corner along `front`. The survey of the city has that wall.
export const corner = [68.7, -9.4];
const front = [0.744, 0.668], inwards = [0.668, -0.744], thick = 0.3;
const onFront = (t, deep) => [corner[0] + front[0] * t + inwards[0] * deep, corner[1] + front[1] * t + inwards[1] * deep];
const frontAt = (w) => onFront((w - corner[1] - inwards[1] * thick) / front[1], thick);
export const lobby = { points: [frontAt(-8.75), [75.6, -8.75], [75.6, -4], frontAt(-4)], floor: street, ceiling: street + 2.8 };
// The door is 2 m further along it than the mapped point, or it would stand half across a
// window of our front.
export const entrance = { t: 5.5, half: 1.2, height: 2.4, thick, front, inwards, at: onFront };

// Where a walker's middle may be, with the floor there. They overlap at every opening.
const room = 0.36;
const areas = [];
const add = (holds, floor, ceiling, carry) => areas.push({ holds, floor: typeof floor === "number" ? () => floor : floor, ceiling, carry });
const within = (a, b, c, d) => (u, w) => u >= a && u <= b && w >= c && w <= d;
const hallOf = ({ west, east, north, south, floor, ceiling }) => add(within(west + room, east - room, north + room, south - room), floor, ceiling);
for (const one of [landing, ticket, corridor, lifts]) hallOf(one);
add(within(landing.west + room, neck.east - room, neck.north - 1, -2), middle, neck.ceiling);
// Into the house, through its opening in the wall.
add(within(short.from + 0.3, inner.from - 0.1, -3, house.south - room), middle, house.ceiling);
add(within(short.from - 0.6, short.from + 0.5, house.north + room, house.south - room), middle, house.ceiling);
add(within(long.from - 0.8, ticket.west + 1, shaft.north + room, shaft.south - room), upper, upper + shaft.door);
add(within(landing.east - 1, long.to + 0.8, shaft.north + room, shaft.south - room), middle, middle + shaft.door);
add(within(corridor.west + room, corridor.east - room, shaft.south - 1, shaft.south + 1), upper, corridor.ceiling);
add(within(lifts.east - 1, corridor.west + 1, lifts.north + room, lifts.south - room), upper, lifts.ceiling);
for (const f of flights) for (const lane of f.lanes) add(within(f.to - 0.9, f.from + 0.9, lane.w - f.half + 0.2, lane.w + f.half - 0.2), (u) => f.height(u), Infinity, { from: f.from, to: f.to, speed: -lane.way * f.speed });
export const stairHeight = ({ from, to, high, low }, u) => high - (high - low) * Math.max(0, Math.min(1, (u - from) / (to - from)));
for (const one of stairs) add(within(one.from - 0.9, one.to + 0.9, one.north + room, one.south - room), (u) => stairHeight(one, u), Infinity);
// The foot of each end of the house, and out through its doors onto the platform.
add(within(house.west + 0.2, short.to - 0.6, house.north + room, house.south - room), platform, platform + 3);
add(within(inner.to - 0.3, house.east - 0.2, house.north + room, house.south - room), platform, platform + 3);
export const doorways = [{ u: house.west, w: 0.05, half: 1.4 }, { u: house.east, w: 0.05, half: 1.2 }];
// Whoever builds the way says so here, see station-way.js. Until then slats hang before
// the doors on the platform.
export const doors = { places: doorways, way: undefined, wanted: false };
for (const { u, w, half } of doorways) add(within(u - 1.3, u + 1.3, w - half + 0.3, w + half - 0.3), platform, platform + house.door);
const inwardsOf = ([p, q], [a, b], u, w) => ((a - p) * (w - q) - (b - q) * (u - p)) / Math.hypot(a - p, b - q);
add((u, w) => lobby.points.every((p, i) => inwardsOf(p, lobby.points[(i + 1) % 4], u, w) > room), street, lobby.ceiling);
add(within(74.8, outer.from, outer.north + room, outer.south - room), street, lobby.ceiling);
// How far somebody is from the front, inwards, and along it from the middle of the door.
export const atDoor = (u, w) => [(u - corner[0]) * inwards[0] + (w - corner[1]) * inwards[1], (u - corner[0]) * front[0] + (w - corner[1]) * front[1] - entrance.t];
// The survey keeps a walker up to 3.5 m from a house, so the way begins before that.
const approach = 4.6;
add((u, w) => { const [deep, side] = atDoor(u, w); return deep > -approach && deep < 1.2 && Math.abs(side) < entrance.half - 0.3; }, street, street + 2.4);

// Where somebody on the way is, or nothing. `inside` is past the door.
export function find(plan, x, z, eye) {
  const [u, w] = plan.toLocal(x, z);
  let floor = -Infinity, best;
  for (const area of areas) {
    if (!area.holds(u, w)) continue;
    const y = area.floor(u, w);
    if (y > floor && stands(y, eye)) { floor = y; best = area; }
  }
  return best && { u, w, floor, ceiling: best.ceiling, carry: best.carry, inside: floor < street - 0.1 || atDoor(u, w)[0] > 0 };
}
export function wayRoom(plan) {
  const [ax, az] = plan.toWorld(1, 0), [ox, oz] = plan.toWorld(0, 0);
  const ends = [[12, -23], [12, 3], [88, -23], [88, 3]].map((p) => plan.toWorld(...p)), xs = ends.map((p) => p[0]), zs = ends.map((p) => p[1]);
  return {
    box: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], deep: true,
    floor: (x, z, eye) => find(plan, x, z, eye)?.floor ?? -Infinity,
    ceiling(x, z, eye) { const at = find(plan, x, z, eye); return at ? Math.min(at.ceiling - 0.2, at.floor + 2.3) : -Infinity; },
    carry(x, z, eye) {
      const at = find(plan, x, z, eye), belt = at?.carry;
      if (!belt || (at.u - belt.from) * (at.u - belt.to) > 0) return;
      return [(ax - ox) * belt.speed, (az - oz) * belt.speed];
    },
  };
}
// The middle of the way from the street to the platform and up again, for tests.
const outside = onFront(entrance.t, -3.5), sill = onFront(entrance.t, 1);
const upperEnd = [[84.1, -7.35], [84.1, -13.6]], lowerEnd = [[32, -18.6], [25.4, -17], [25.4, -3]];
export const routes = {
  down: [outside, sill, [74.9, -7.35], [outer.to + 0.6, -7.35], ...upperEnd, [84.1, -17.5], [78, -20.7], [40, -20.7], ...lowerEnd, [25.4, -0.8], [23.6, -0.8], [12.5, -0.8]],
  up: [[12.5, 0.9], [24.6, 0.9], [25.4, 0], ...lowerEnd.toReversed(), [40, -18.6], [78, -18.6], [84.1, -17.5], ...upperEnd.toReversed(), [outer.to + 0.6, -7.35], [74.9, -7.35], sill, outside],
  stairs: [[25.4, 0], [33.7, 0.05], [35.5, 0.05]],
};
