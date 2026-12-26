import { stands } from "./indoors.js";
import { flight } from "./metro-way.js";

// The ways between the street and the platforms of Herttoniemi and Itäkeskus, one floor
// each, in the metres of their halls (domain/station-halls.js): u along the platform, w to
// the right of that, heights over the sea.
//
// Mapped (OpenStreetMap): the houses in the street and the doors in their fronts, how one
// goes from the doors to the stairs, where the stairs, escalators and lifts are, and which
// way each escalator runs. At Itäkeskus the western house stands over both platforms, so
// one goes from the one to the other through it.
//
// Our estimate: all heights, how far the rooms reach within the houses, materials, lamps.
// Our platforms lie 3.75 and 3.2 m under the street. Escalators of 30 degrees need 6.5 and
// 5.5 m for that, and 5 to 13 m are mapped, so the real floors lie further apart. Ours
// begin at the mapped foot, and the floor above them reaches further.
//
// Not built: at Itäkeskus the three southern escalators at the eastern end, which lead
// into the shopping centre, and at both the lifts, whose doors stay shut.
//
// A room is [west, east, north, south]. A well goes from `foot`, the end of a house on the
// platform with an opening there, up to `top`. Its hole in the floor above begins at `clear`. An escalator is
// { w, way }, 1 down and -1 up, and `stair` its two sides. A door has a place `at` in the
// front of the house, the way `out` and the thickness of the wall.
const plans = {
  Herttoniemi: {
    file: "herttoniemi", street: 11.8, platform: 8.05, steps: 23, tread: 0.29,
    site: { x: 5078.3216, z: -2281.187, yaw: 0.774091 },
    rooms: [[4.3, 27.8, -4.6, 4.6], [18.1, 21.3, 4.6, 8.31], [18.3, 21.5, -9.55, -4.6], [-93.9, -81.4, -4.3, 1.55]],
    wells: [
      { foot: 4.2, open: [-0.45, 1.5], top: 13, clear: 8, north: -2.14, south: 1.94, escalator: { w: 0.5, way: -1 }, stair: [-2.14, -0.25] },
      { foot: 27.9, open: [-0.4, 1.2], top: 19.1, clear: 24.1, north: -2.14, south: 1.94, escalator: { w: -1, way: 1 }, stair: [-0.25, 1.94] },
      { foot: -77.7, open: [-1, 1.6], top: -85.67, clear: -81.4, north: -2.74, south: 0.74, stair: [-2.74, 0.74], rail: -1 },
    ],
    doors: [{ at: [19.7, 8.61], out: [0, 1], thick: 0.3 }, { at: [19.9, -9.85], out: [0, -1], thick: 0.3 }, { at: [-91.7, 1.88], out: [0, 1], thick: 0.33 }, { at: [-91.3, -4.66], out: [0, -1], thick: 0.36 }],
    lifts: [{ box: [15.2, 17, -1.7, 0.1], face: -1, w: -0.8 }],
    signs: [{ at: [4.38, 2.6], way: [0, -1], wide: 4.8 }, { at: [-93.82, 0.6], way: [0, -1], wide: 4 }],
  },
  "Itäkeskus": {
    file: "itakeskus", street: 5.2, platform: 2, steps: 20, tread: 0.3,
    site: { x: 7693.7297, z: -3998.0607, yaw: 0.50543 },
    rooms: [[-61.5, -54.1, 1.2, 10.4], [-54.1, -21.1, -3.94, 15.72], [47, 79.5, -5.3, 1.3]],
    wells: [
      { foot: -50.1, open: [-1.15, 0.6], top: -42.9, clear: -47.4, north: -1.9, south: -0.46, stair: [-1.9, -0.46] },
      { foot: -18, open: [-2.25, 1.5], top: -25.94, clear: -21.1, north: -3.94, south: -0.56, escalator: { w: -3.15, way: 1 }, stair: [-2.4, -0.56] },
      { foot: -51.1, open: [13.5, 0.6], top: -43.16, clear: -47.9, north: 12.86, south: 14.4, escalator: { w: 13.6, way: -1 } },
      { foot: -18, open: [14.3, 1.4], top: -25.94, clear: -21.1, north: 12.56, south: 15.72, escalator: { w: 15, way: -1 }, stair: [12.56, 14.25] },
      { foot: 46.9, open: [-2.6, 1.5], top: 54.84, clear: 50.1, north: -4.24, south: -0.16, escalator: { w: -3.5, way: 1 }, stair: [-2.75, -0.16] },
    ],
    doors: [{ at: [-59.7, 0.9], out: [0, -1], thick: 0.3 }, { at: [-59.8, 10.7], out: [0, 1], thick: 0.3 }, { at: [79.8, -3.2], out: [1, 0], thick: 0.3 }],
    lifts: [{ box: [-40.1, -38.3, -3.94, -1.9], face: 1, w: -2.8 }, { box: [-39.6, -37.8, 13.8, 15.72], face: 1, w: 14.7 }, { box: [67.9, 69.5, -0.3, 1.3], face: -1, w: 0.5 }],
    // White steel overhead in pictures, and floors of pale tiles.
    paint: { ceiling: [0.66, 0.66, 0.64], floor: [0.64, 0.62, 0.57], steel: [0.66, 0.65, 0.63] },
    signs: [{ at: [-21.18, 3.6], way: [0, 1], wide: 4.8 }, { at: [47.08, 1], way: [0, -1], wide: 4 }],
  },
};
export const height = 2.9, parapet = { high: 1, thick: 0.1 }, door = { half: 1.2, height: 2.4 }, newel = 0.355;
// So far before the front the outer leaves of a door are drawn. Whoever is past them is inside.
export const leaf = 0.12;
const slab = 0.1, landing = 1.2, room = 0.36;

export const shortWays = Object.fromEntries(Object.entries(plans).map(([name, plan]) => [name, lay(name, plan)]));
export function lay(name, { street, platform, steps, tread, wells, doors, ...rest }) {
  const all = wells.map((well) => {
    // A flight is laid with its top at the larger u. The others are turned half round.
    const k = well.top > well.foot ? 1 : -1, turned = ([a, b]) => (k > 0 ? [a, b] : [-b, -a]), { foot, top, clear, escalator, stair } = well;
    const [north, south] = turned([well.north, well.south]), own = { k, foot: k * foot, top: k * top, clear: k * clear, north, south, rail: well.rail === undefined ? undefined : k * well.rail };
    if (escalator) own.flight = flight(own.top, own.foot + landing, street, platform, 0.65, [{ w: k * escalator.w, way: escalator.way }]);
    if (stair) {
      const [n, s] = turned(stair);
      own.stair = { from: own.top, to: own.top - steps * tread, high: street, low: platform, steps, tread, north: n, south: s };
    }
    // Stairs and escalator share the width between the walls.
    if (escalator) {
      const [{ w }] = own.flight.lanes, wide = own.flight.half + 0.25, first = own.stair?.north < w;
      own.split = stair && (first ? w - wide : w + wide);
      own.belt = !stair ? [north, south] : first ? [own.split, south] : [north, own.split];
    }
    return { ...well, own };
  });
  return {
    name, ...rest, street, platform, wells: all, under: street - slab, state: { way: undefined, wanted: false },
    doors: doors.map(({ at, out, thick, half = door.half, slope = 0 }) => ({
      ...door, slope, half, thick, y: street, front: [-out[1], out[0]],
      at: (t, deep) => [at[0] - out[1] * t - out[0] * deep, at[1] + out[0] * t - out[1] * deep],
      // How far somebody is behind the front, and along it from the middle of the door.
      from: (u, w) => [(at[0] - u) * out[0] + (at[1] - w) * out[1], (at[0] - u) * out[1] + (w - at[1]) * out[0]],
    })),
    // Where the houses on the platform open, for the slats before them.
    places: all.map(({ foot, open: [w, half], own: { k } }) => ({ u: foot + 0.2 * k, w, half: half + 0.1 })),
  };
}
export const stairHeight = ({ from, to, high, low }, u) => high - (high - low) * Math.max(0, Math.min(1, (from - u) / (from - to)));
// The hole of a well in the floor above, as [west, east, north, south].
export const holeOf = ({ top, clear, north, south }) => [Math.min(top, clear), Math.max(top, clear), north, south];
export const touches = (a, b) => Math.abs(a - b) < 0.02;

// The handrails of an escalator reach past its first and last step, and beside them there
// are covers up to the wall or to the stairs.
function besideBelt({ flight: f, belt }, x, z) {
  return !!f && x > f.to - newel - 0.25 && x < f.from + newel + 0.25 && z > belt[0] - 0.25 && z < belt[1] + 0.25 && Math.abs(z - f.lanes[0].w) > 0.3;
}
// Where a walker's middle may be, with the floor there.
const areas = new Map();
function areasOf(way) {
  if (areas.has(way)) return areas.get(way);
  const { street, platform, under, rooms, wells, doors, lifts } = way, list = [], add = (holds, floor, ceiling, carry) => list.push({ holds, floor, ceiling, carry });
  const over = street + height, within = (a, b, c, d) => (u, w) => u >= a && u <= b && w >= c && w <= d;
  // Not over a hole. On the side of the steps its edge is open.
  const free = (u, w) => !lifts.some(({ box: [a, b, n, s] }) => u > a - room && u < b + room && w > n - room && w < s + room) && !wells.some((well) => {
    const { k, top, clear, north, south } = well.own, x = k * u, z = k * w, side = parapet.thick + room;
    if (besideBelt(well.own, x, z)) return true;
    // The low walls go on beside the first step as far as the handrail does.
    if (well.own.flight && x < top + newel + 0.25 && x > clear - side && (Math.abs(z - north) < side || Math.abs(z - south) < side)) return true;
    return x < top && x > clear - side && z > north - side && z < south + side;
  });
  for (const [a, b, n, s] of rooms) {
    const holds = within(a + room, b - room, n + room, s - room);
    add((u, w) => holds(u, w) && free(u, w), () => street, over);
  }
  // Where two rooms meet there is no wall between them.
  for (const [i, p] of rooms.entries()) for (const q of rooms.slice(i + 1)) {
    const [w0, w1, u0, u1] = [Math.max(p[2], q[2]), Math.min(p[3], q[3]), Math.max(p[0], q[0]), Math.min(p[1], q[1])];
    const holds = touches(u0, u1) && w1 > w0 ? within(u0 - 0.5, u1 + 0.5, w0 + room, w1 - room) : touches(w0, w1) && u1 > u0 ? within(u0 + room, u1 - room, w0 - 0.5, w1 + 0.5) : undefined;
    if (holds) add((u, w) => holds(u, w) && free(u, w), () => street, over);
  }
  for (const { open: [at, half], own } of wells) {
    const { k, foot, top, clear, north, south, flight: f, stair } = own, laid = (a, b, n, s) => (u, w) => k * u >= a && k * u <= b && k * w >= n && k * w <= s;
    const head = (u) => (k * u < clear ? under : Infinity);
    if (f) { const [{ w, way }] = f.lanes; add(laid(f.to - 0.9, f.from + 0.5, w - 0.3, w + 0.3), (u) => f.height(k * u), head, { from: k * f.from, to: k * f.to, speed: -k * way * f.speed }); }
    if (stair) add(laid(stair.to - 0.9, top + 0.5, stair.north + room, stair.south - room), (u) => stairHeight(stair, k * u), head);
    // The floor before the steps, and out through the door onto the platform.
    const before = laid(foot + 0.2, f ? f.to - 0.1 : stair.to, north + room, south - room), aside = stair && laid(foot + 0.2, stair.to, stair.north + room, stair.south - room);
    add((u, w) => (before(u, w) || aside?.(u, w)) && !besideBelt(own, k * u, k * w), () => platform, under);
    const through = laid(foot - 1.3, foot + 0.9, k * at - half + 0.3, k * at + half - 0.3);
    add((u, w) => through(u, w) && !besideBelt(own, k * u, k * w), () => platform, platform + 2.4);
  }
  // The survey keeps a walker up to 3.5 m from a house, so the way begins before that.
  for (const one of doors) add((u, w) => { const [deep, side] = one.from(u, w); return deep > -4.6 && deep < 1.2 && Math.abs(side) < one.half - 0.3; }, () => street, street + door.height);
  areas.set(way, list);
  return list;
}

// Where somebody on the way is, or nothing. `inside` is past a door.
export function find(way, plan, x, z, eye) {
  const [u, w] = plan.toLocal(x, z);
  let floor = -Infinity, best;
  for (const area of areasOf(way)) {
    if (!area.holds(u, w)) continue;
    const y = area.floor(u);
    if (y > floor && stands(y, eye)) { floor = y; best = area; }
  }
  if (!best) return;
  const { ceiling } = best;
  return { u, w, floor, ceiling: typeof ceiling === "number" ? ceiling : ceiling(u), carry: best.carry, inside: floor < way.street - 0.1 || !way.doors.some((one) => { const [deep, side] = one.from(u, w); return deep <= -leaf && deep > -5 && Math.abs(side) < 2; }) };
}
export function wayRoom(way, plan) {
  const [ax, az] = plan.toWorld(1, 0), [ox, oz] = plan.toWorld(0, 0), { rooms, wells } = way, us = [...rooms.flatMap(([a, b]) => [a, b]), ...wells.map(({ foot }) => foot)], ws = rooms.flatMap(([, , n, s]) => [n, s]);
  const ends = [Math.min(...us) - 6, Math.max(...us) + 6].flatMap((u) => [Math.min(...ws) - 6, Math.max(...ws) + 6].map((w) => plan.toWorld(u, w))), xs = ends.map((p) => p[0]), zs = ends.map((p) => p[1]);
  return {
    box: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], deep: true,
    floor: (x, z, eye) => find(way, plan, x, z, eye)?.floor ?? -Infinity,
    ceiling(x, z, eye) { const at = find(way, plan, x, z, eye); return at ? Math.min(at.ceiling - 0.2, at.floor + 2.3) : -Infinity; },
    carry(x, z, eye) {
      const at = find(way, plan, x, z, eye), belt = at?.carry;
      if (!belt || (at.u - belt.from) * (at.u - belt.to) > 0) return;
      return [(ax - ox) * belt.speed, (az - oz) * belt.speed];
    },
  };
}
