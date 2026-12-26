import { stands } from "./indoors.js";
import { flight, rails } from "./metro-way.js";
import { leaf } from "./short-ways.js";

// Ways between the street and a deep platform by long escalators, laid from the plan of a
// station (kamppi-way.js) in the metres of its hall: u along the platform, w to the right
// of that, heights over the sea. deep-way-meshes.js builds them.
//
// A plan has
//   platform, site   where the platform and the hall lie
//   shafts   { from, to, high, lanes, turned, front, north, south, rock }: long escalators
//            from the floor `high` at u = from to the platform. `front` is the open end of
//            their house there. With `turned` they rise towards smaller u, and are laid
//            half round. All numbers are those of the hall. `dark` ones have black walls under
//            a pale ceiling in waves, and over a `barrel` a tiled half tube stands in the room
//            in front. One that is `flush` begins in a room of the way itself, the others behind
//            the frame that the hall draws round its opening. With `low` they end on the floor of
//            a room there, whose wall stands at `front`
//   stairs   { from, to, high, low, lanes, turned, roof, lid }: short escalators that stand free
//            in a room with its floor at `low` and its ceiling at `lid`. A well leads them
//            through that up to another room, whose ceiling is `roof` over its floor `high`.
//            `past` is where the room below ends, if the well goes on behind its wall.
//            A lane without `way` is a flight of stone steps
//   ends     { front, west, w, half }: openings at the ends of the hall that lead straight into a
//            room, for ways without a shaft. `west` is the one at the smaller u
//   doors    { A: { at, out, street, ground, quiet } }: `quiet` ones have no name over them, a point in the front of our house, the way
//            out, the floor behind it and the street before it
//   rooms    see roomsOf()
const thick = 0.35, room = 0.36, approach = 4.6;
export const post = 0.42;
export const headroom = 3.4, mouth = 2.9;
export const unit = (a, b) => { const l = Math.hypot(a, b); return [a / l, b / l]; };

// `ground` is the street before the door. The way slopes to it over the last two metres.
function doorOf(name, { at, out, street, ground, quiet }) {
  return {
    name, quiet, street, ground, half: 1.2, height: 2.4, thick, y: Math.min(street, ground), front: [-out[1], out[0]],
    at: (t, deep) => [at[0] - out[1] * t - out[0] * deep, at[1] + out[0] * t - out[1] * deep],
    // How far somebody is behind the front, and along it from the middle of the door.
    from: (u, w) => [(at[0] - u) * out[0] + (at[1] - w) * out[1], (at[0] - u) * out[1] + (w - at[1]) * out[0]],
  };
}
// The corners of a room that is a box: from the north-west one with the sun.
export const box = (a, b, n, s) => [[a, n], [b, n], [b, s], [a, s]];
// Where the inner side of a front is at a given u (k 0) or w (k 1).
export function behind({ at, out }, k, v) {
  const p = [at[0] - out[0] * thick, at[1] - out[1] * thick], d = [-out[1], out[0]];
  return p[1 - k] + d[1 - k] * (v - p[k]) / d[k];
}

// A side that runs along neither axis: its first corner and its direction.
export function slanted(points, side) {
  const p = points[side], q = points[(side + 1) % 4], x = q[0] - p[0], y = q[1] - p[1];
  return Math.abs(side % 2 ? x : y) < 1e-6 ? undefined : [p, unit(x, y)];
}

// How far the covers of escalators reach past their ends, and to both sides.
const over = rails - 0.445, cover = 0.69;
function stairOf({ turned, from, to, high, low, lanes, roof, lid, past, speed = 0.5 }) {
  const k = turned ? -1 : 1, own = lanes.map(({ w, way = 0 }) => ({ w: k * w, way })).sort((a, b) => a.w - b.w), f = flight(k * from, k * to, high, low, speed, own), ws = lanes.map(({ w }) => w);
  const north = Math.min(...ws) - cover, south = Math.max(...ws) + cover, clear = f.begin - (high + 2.9 - lid) * f.run / (high - low);
  if (own.some(({ way }) => !way)) f.stones = Math.round((high - low) / 0.168);
  // The well ends where one is far enough below the ceiling of the room.
  const ends = [from, k * clear].sort((a, b) => a - b), foot = [from + k * over, to - k * over].sort((a, b) => a - b);
  return { k, flight: f, north, south, roof, lid, past, well: [...ends, north - 0.05, south + 0.05], block: [...foot, north, south] };
}

export function layWay({ platform, shafts = [], ends = [], stairs = [], doors, rooms, ...plan }) {
  const short = stairs.map(stairOf);
  const all = shafts.map(({ turned, from, to, high, lanes, north, south, front, low = platform, speed = 0.75, ...rest }) => {
    const k = turned ? -1 : 1, own = lanes.map(({ w, way }) => ({ w: k * w, way })).sort((a, b) => a.w - b.w), f = flight(k * from, k * to, high, low, speed, own);
    f.walls = turned ? [-south, -north] : [north, south];
    return { ...rest, k, flight: f, north, south, middle: (north + south) / 2, front, inner: low !== platform, spring: 2.1, rise: 1.3 };
  });
  const way = {
    ...plan, platform, rooms, shafts: all, stairs: short, doors: Object.entries(doors).map(([name, door]) => doorOf(name, door)), state: { way: undefined, wanted: false },
    // Every opening to the platform, with the side to which the way lies.
    mouths: [...all.filter(({ inner }) => !inner).map(({ k, front, middle, north, south }) => ({ k, front, middle, half: (south - north) / 2 })), ...ends.map(({ front, west, w, half }) => ({ k: west ? -1 : 1, front, middle: w, half }))],
    // Those laid as they are, and those turned half round.
    flights: [1, -1].map((k) => [...all, ...short].filter((one) => one.k === k).map((one) => one.flight)),
  };
  way.areas = areasOf(way, ends);
  return way;
}

// Where a walker's middle may be, with the floor there. They overlap at every opening.
function areasOf({ platform, shafts, stairs, doors, rooms }, ends) {
  const areas = [], add = (holds, floor, ceiling, carry) => areas.push({ holds, floor: typeof floor === "number" ? () => floor : floor, ceiling, carry });
  const inside = (a, b, n, s) => (u, w) => u >= a && u <= b && w >= n && w <= s;
  // Rooms: four corners, floor and height, and `skew` is the side from which a slanted one is lit. `open` are [side, from, to, top], side 0 the
  // north one, in u for the sides 0 and 2 and in w for the others.
  for (const { points, floor, high, open, columns = [], shut } of rooms) {
    if (shut) continue;
    const sides = points.map((p, i) => { const q = points[(i + 1) % 4], [a, b] = unit(q[0] - p[0], q[1] - p[1]); return (u, w) => a * (w - p[1]) - b * (u - p[0]); });
    add((u, w) => sides.every((deep) => deep(u, w) > room) && columns.every(([a, b, r = post]) => Math.hypot(u - a, w - b) > r + 0.3) &&
      stairs.every(({ flight: f, block: [a, b, n, s] }) => f.low !== floor || u < a - 0.3 || u > b + 0.3 || w < n - 0.3 || w > s + 0.3), floor, floor + high);
    for (const [side, a, b, top = high] of open) {
      const at = points[side][side % 2 ? 0 : 1], slant = slanted(points, side);
      // Through a slanted side: so far from it, and so far along it.
      if (slant) { const [p, d] = slant, [from, to] = [a, b].map((v) => (v - p[side % 2]) / d[side % 2]).sort((x, y) => x - y); add((u, w) => { const [x, z] = [u - p[0], w - p[1]], t = x * d[0] + z * d[1]; return Math.abs(d[0] * z - d[1] * x) < 0.5 && t > from + room && t < to - room; }, floor, floor + top); }
      else add(side % 2 ? inside(at - 0.5, at + 0.5, a + room, b - room) : inside(a + room, b - room, at - 0.5, at + 0.5), floor, floor + top);
    }
  }
  const beside = 0.8, onLanes = (k, f) => {
    for (const { w, way } of f.lanes) add((u, v) => k * u > f.to - 0.9 && k * u < f.from + 0.9 && Math.abs(k * v - w) < f.half - 0.2, (u) => f.height(k * u), Infinity, { from: k * f.from, to: k * f.to, speed: -k * way * f.speed });
  };
  for (const { k, flight: f, north, south, roof } of stairs) {
    onLanes(k, f);
    add((u, v) => k * u > f.from + beside - 0.4 && k * u < f.from + 1.2 && v > north + 0.2 && v < south - 0.2, f.high, f.high + roof);
    add((u, v) => k * u > f.to - 1.4 && k * u < f.to - beside + 0.4 && v > north + 0.2 && v < south - 0.2, f.low, Infinity);
  }
  for (const { k, flight: f, north, south, front } of shafts) {
    onLanes(k, f);
    const strip = (a, b, floor, ceiling) => add((u, v) => k * u > a && k * u < b && v > north + room && v < south - room, floor, ceiling);
    strip(f.from + beside, f.from + 1, f.high, f.high + headroom);
    // The foot of the shaft, and out of the open side of its house onto the platform.
    strip(k * front - 1.3, f.to - beside, f.low, f.low + mouth);
  }
  for (const { front, west, w, half } of ends) { const k = west ? -1 : 1; add((u, v) => k * (u - front) > -1.3 && k * (u - front) < 1.2 && Math.abs(v - w) < half - room, platform, platform + mouth); }
  // The survey keeps a walker up to 3.5 m from a house, so the way begins before that.
  for (const door of doors) {
    const { street, ground, half, height } = door;
    add((u, w) => { const [deep, side] = door.from(u, w); return deep > -approach && deep < 1.2 && Math.abs(side) < half - 0.3; }, (u, w) => {
      const t = Math.max(0, Math.min(1, 1 + door.from(u, w)[0] / 2));
      return ground + (street - ground) * t;
    }, street + height);
  }
  return areas;
}

// Where somebody on the way is, or nothing. `inside` is past a door.
export function find(way, plan, x, z, eye) {
  const [u, w] = plan.toLocal(x, z);
  let floor = -Infinity, best;
  for (const area of way.areas) {
    if (!area.holds(u, w)) continue;
    const y = area.floor(u, w);
    if (y > floor && stands(y, eye)) { floor = y; best = area; }
  }
  if (!best) return;
  const out = way.doors.some((door) => { const [deep, side] = door.from(u, w); return deep <= -leaf && deep > -5 && Math.abs(side) < 2; });
  return { u, w, floor, ceiling: best.ceiling, carry: best.carry, inside: !out };
}
export function wayRoom(way, plan) {
  const corners = [...way.rooms.flatMap(({ points }) => points), ...way.mouths.flatMap(({ front, middle, half }) => [[front, middle - half], [front, middle + half]]), ...way.doors.map((door) => door.at(0, 0))];
  const [us, ws] = [0, 1].map((i) => corners.map((p) => p[i])), [ax, az] = plan.toWorld(1, 0), [ox, oz] = plan.toWorld(0, 0);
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
