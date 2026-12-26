import { stream, laneSeed } from "./street-random.js";
import { footwayRoom, sortedFootways } from "../domain/footway.js";

// Mapped pavements are short straight pieces. Whoever paces one of them turns on
// the spot every minute. Here the pieces of a tile are joined where they meet,
// and each gets a few longer routes that begin on it. A route that comes round to
// its beginning never turns back at all.
const near = 3, busyNear = 9, reachable = 5000;
const longest = 420, shortest = 110, tries = 14, variants = 3;
// Sharper corners look like somebody who has changed their mind.
const sharpest = -0.2;
const least = 10;
// The room of a piece carries its level too, as this many metres.
const storey = 10;

const clamp = (t, high) => Math.max(0, Math.min(high, t));
const at = (l, t) => [l.x + t * l.dx, l.z + t * l.dz];

// The place where two straight pieces cross, or else come closest: [t, u, distance].
export function meeting(a, b) {
  const x = b.x - a.x, z = b.z - a.z, cross = a.dx * b.dz - a.dz * b.dx;
  if (Math.abs(cross) > 1e-4) {
    const t = (x * b.dz - z * b.dx) / cross, u = (x * a.dz - z * a.dx) / cross;
    if (t >= 0 && t <= a.length && u >= 0 && u <= b.length) return [t, u, 0];
  }
  let best = [0, 0, Infinity];
  const look = (t, u) => {
    const [p, q] = at(a, t), [r, s] = at(b, u), d = Math.hypot(p - r, q - s);
    if (d < best[2]) best = [t, u, d];
  };
  for (const u of [0, b.length]) {
    const [p, q] = at(b, u);
    look(clamp((p - a.x) * a.dx + (q - a.z) * a.dz, a.length), u);
  }
  for (const t of [0, a.length]) {
    const [p, q] = at(a, t);
    look(t, clamp((p - b.x) * b.dx + (q - b.z) * b.dz, b.length));
  }
  return best;
}

function join(lanes, apart) {
  const links = lanes.map(() => []);
  for (let i = 0; i < lanes.length; i++)
    for (let j = 0; j < i; j++) {
      const a = lanes[i], b = lanes[j];
      const reach = (a.length + b.length) / 2 + busyNear;
      const x = a.x + (a.dx * a.length) / 2 - b.x - (b.dx * b.length) / 2;
      const z = a.z + (a.dz * a.length) / 2 - b.z - (b.dz * b.length) / 2;
      if (x * x + z * z > reach * reach || Math.abs(a.raise - b.raise) > 0.05) continue;
      const [t, u, d] = meeting(a, b);
      // The wide lanes in front of the station are drawn by hand on one open floor.
      if (d > (a.room > 1 && b.room > 1 ? busyNear : near)) continue;
      const [p, q] = at(a, t), [r, s] = at(b, u);
      if (apart.some(([x, z]) => Math.hypot((p + r) / 2 - x, (q + s) / 2 - z) < 0.1)) continue;
      links[i].push({ t, lane: j, u });
      links[j].push({ t: u, lane: i, u: t });
    }
  for (const list of links) list.sort((a, b) => a.t - b.t || a.lane - b.lane);
  return links;
}

// One walk away from the start of a lane, or from its end when way is -1.
function wander(lanes, links, home, way, random) {
  let lane = home, dir = way, t = way > 0 ? 0 : lanes[home].length, total = 0, out;
  const points = [[...at(lanes[home], t), lanes[home].piece]];
  const go = ([x, z], room) => {
    const [u, v] = points.at(-1), d = Math.hypot(x - u, z - v);
    if (d < 0.3) return;
    total += d;
    points.push([x, z, room]);
  };
  while (total < longest) {
    const l = lanes[lane], ways = [];
    for (const link of links[lane]) {
      const ahead = (link.t - t) * dir;
      if (ahead < 4) continue;
      const m = lanes[link.lane];
      for (const s of [1, -1]) {
        if ((s > 0 ? m.length - link.u : link.u) < least) continue;
        if ((l.dx * m.dx + l.dz * m.dz) * dir * s < sharpest) continue;
        ways.push({ ...link, s, ahead });
      }
    }
    ways.sort((a, b) => a.ahead - b.ahead);
    const end = dir > 0 ? l.length : 0;
    // Straight on past a corner now and then, but not into a dead end.
    let next = ways.at(-1);
    // Few leave a busy lane for a quiet one, so that each keeps its share of people.
    for (const way of ways) if (random() < 0.45 * Math.min(1, lanes[way.lane].density / l.density)) { next = way; break; }
    if (!next) {
      go(at(l, end), l.piece);
      return { points, total };
    }
    // Two lanes that all but touch share the point between them. A step from one
    // to the other would throw whoever walks at the edge across the pavement.
    const m = lanes[next.lane], [x, z] = at(l, next.t), [u, v] = at(m, next.u);
    const close = Math.hypot(u - x, v - z) < near, joint = [(x + u) / 2, (z + v) / 2];
    if (!close) go(at(l, next.t), l.piece);
    if (lane === home && out === undefined) out = next.t;
    if (next.lane === home && next.s === way && total > shortest && (out - next.u) * way > 4) {
      // Back on the first lane, before the place where it was left.
      points[0] = [...(close ? joint : at(m, next.u)), l.piece];
      return { points, closed: true };
    }
    go(close ? joint : at(m, next.u), l.piece);
    ({ lane, s: dir, u: t } = next);
  }
  go(at(lanes[lane], dir > 0 ? lanes[lane].length : 0), lanes[lane].piece);
  return { points, total };
}

// The points carry the room beside the piece that leads to them.
function route(points, closed) {
  const legs = [], ring = closed ? [...points, points[0]] : points;
  let total = 0, left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  for (let i = 1; i < ring.length; i++) {
    const [x, z] = ring[i - 1], [u, v, room] = ring[i], length = Math.hypot(u - x, v - z);
    if (length < 0.3) continue;
    const dx = (u - x) / length, dz = (v - z) / length, level = Math.round(room / storey);
    legs.push({ x, z, dx, dz, yaw: Math.atan2(dx, dz), length, at: total, room: room - storey * level, level });
    total += length;
    left = Math.min(left, x, u);
    right = Math.max(right, x, u);
    top = Math.min(top, z, v);
    bottom = Math.max(bottom, z, v);
  }
  return { legs, total, closed, x: (left + right) / 2, z: (top + bottom) / 2, reach: Math.hypot(right - left, bottom - top) / 2 };
}

// The points of the routes that begin on each lane. None where it stands alone.
function plan(lanes, seeds, apart) {
  if (lanes.length > reachable) return lanes.map(() => []);
  const links = join(lanes, apart);
  return lanes.map((lane, home) => {
    if (!links[home].length) return [];
    const random = stream(seeds[home]), rings = [], ends = {};
    for (let i = 0; i < tries && rings.length < variants; i++) {
      const way = i % 2 ? -1 : 1, found = wander(lanes, links, home, way, random);
      if (found.closed) rings.push(found);
      else if (!ends[way] || found.total > ends[way].total) ends[way] = found;
    }
    if (rings.length) return rings;
    // Out over the far end of the lane and back over the near one.
    const back = ends[-1].points, out = ends[1].points, first = back[1], last = out[1];
    // The home lane is in both. They were left somewhere on it at either side.
    if ((last[0] - first[0]) * lane.dx + (last[1] - first[1]) * lane.dz < 4)
      return [ends[1].total > ends[-1].total ? ends[1] : ends[-1]].filter(({ total }) => total > lane.length + 5);
    // Walked backwards, the room of a piece is kept by the point before.
    const points = back.slice(1).reverse().map(([x, z], i, list) => [x, z, i ? back[back.length - i][2] : 0]);
    points.push([last[0], last[1], lane.piece], ...out.slice(2));
    return points.length > 2 ? [{ points }] : [];
  });
}

// Worked out with the tile, away from the picture. For every lane, in their
// sorted order: how many routes, and for each whether it is a ring, how many
// points it has and those points as x, z and room.
// Where lanes pass over each other they are `apart`, and nobody changes over.
export function packStrolls(buffer, apart = []) {
  const lanes = sortedFootways(buffer).map(({ x, z, u, v, density, raise, level }) => {
    const length = Math.hypot(u - x, v - z);
    return { x, z, dx: (u - x) / length, dz: (v - z) / length, length, raise, density, room: footwayRoom(density), piece: footwayRoom(density) + storey * level };
  });
  const seeds = lanes.map((l) => laneSeed([l.x, l.z, l.dx, l.dz, l.length].map((n) => Math.round(n * 1000))));
  const packed = [];
  for (const routes of plan(lanes, seeds, apart)) {
    packed.push(routes.length);
    for (const { points, closed } of routes) packed.push(closed ? 1 : 0, points.length, ...points.flat());
  }
  return new Float32Array(packed);
}
// The routes in scene metres, by lane.
export const unpackStrolls = (packed, x, z) => [...strollsOf(packed, x, z)];
export function* strollsOf(packed, x, z) {
  for (let i = 0; i < packed.length; ) {
    const routes = [];
    for (let n = packed[i++]; n > 0; n--) {
      const closed = packed[i++] === 1, points = [];
      for (let k = packed[i++]; k > 0; k--, i += 3) points.push([packed[i] + x, packed[i + 1] + z, packed[i + 2]]);
      routes.push(route(points, closed));
    }
    yield routes;
  }
}
