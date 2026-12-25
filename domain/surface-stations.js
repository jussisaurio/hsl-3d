import { railHeight, trackPoint } from "./metro-line.js";

// The metro stations that are not halls in the rock. Outlines, stairs, lifts and
// entrances: OpenStreetMap, extracts of 25 December 2026. Local metres: `a` runs
// along the platform to the east, `w` to the right of that, heights over the sea.
// Heights follow the rails of metro-line.js, which are an estimate themselves.
export const edge = 1.65; // from the middle of the rails to the platform
export const rise = 1.05; // from the rails to the platform

export const stations = [{
  name: "Kulosaari", swedish: "Brändö",
  // From the west end of the platform along its middle line (ways 197541555, 197541556).
  origin: [3782.55, -1609], along: [3915.8, -1633.8], from: 0, to: 135.4,
  // The mapped roof over the platform and both tracks. Only its outline and its
  // colour (#b7b1a6) are known: it has to clear the trains, the rest is ours.
  roof: { from: -2.6, to: 94.6, left: -7.8, right: 9.3, over: 4.35, thick: 0.36 },
  // A room that stands on the platform, drawn with the houses of the map.
  rooms: [[95.6, 105.8, -1.75, 1.35]],
  // The hall between the tracks. Its lift is mapped at 8.8 m on the street
  // floor. Our ground is 10 m high at the door, so the floor lies there.
  hall: {
    from: -31.4, to: -1.9, left: -2.7, right: 2.75, street: 10.2, top: 16.3,
    door: [-1.3, 1.3], stair: { from: -17, to: -6, half: 0.52 },
    lift: { a: -15.4, w: 1.85, along: 2.2, across: 1.7 }, gallery: { left: 0.95, from: -14.3 },
  },
}];

// Turns a station into figures for one set of rails: where its edges are.
export function survey(station, tracks) {
  const [x0, z0] = station.origin, dx = station.along[0] - x0, dz = station.along[1] - z0, d = Math.hypot(dx, dz), ux = dx / d, uz = dz / d;
  const local = (x, z) => [(x - x0) * ux + (z - z0) * uz, (z - z0) * ux - (x - x0) * uz];
  const world = (a, w) => [x0 + a * ux - w * uz, z0 + a * uz + w * ux];
  // Both directions, each as [a, w, height] in the order of a.
  const point = [0, 0], reach = 90;
  const rails = tracks.slice(0, 2).map((track) => {
    const stop = track.stations.find(({ name }) => name === station.name), rows = [];
    for (let s = stop.from - reach; s <= stop.to + reach; s += 2) {
      trackPoint(track, s, point);
      rows.push([...local(...point), railHeight(track, s)]);
    }
    if (rows[0][0] > rows.at(-1)[0]) rows.reverse();
    const at = (a, k) => {
      let i = 1;
      while (i < rows.length - 1 && rows[i][0] < a) i++;
      const [p, q] = [rows[i - 1], rows[i]], t = Math.min(1, Math.max(0, (a - p[0]) / (q[0] - p[0])));
      return p[k] + (q[k] - p[k]) * t;
    };
    trackPoint(track, stop.s, point);
    return { side: (a) => at(a, 1), height: (a) => at(a, 2), stop: local(...point)[0] };
  }).sort((p, q) => p.side(40) - q.side(40));
  const [left, right] = rails;
  const level = (a) => (left.height(a) + right.height(a)) / 2 + rise;
  return { station, local, world, yaw: Math.atan2(-uz, ux), rails, level, left: (a) => left.side(a) + edge, right: (a) => right.side(a) - edge };
}

// Where a walker's middle may be: rectangles in local metres that overlap at every
// opening, with the floor and the highest free eye above it.
const shoulder = 0.36;
export function walkway(at) {
  const { station: { from, to, hall, rooms }, level } = at, areas = [];
  const add = (a, b, left, right, floor, ceiling = Infinity) => areas.push({ a, b, left, right, floor, ceiling });
  const free = (a, w) => w > at.left(a) + shoulder && w < at.right(a) - shoulder && !rooms.some(([p, q, l, r]) => a > p - shoulder && a < q + shoulder && w > l - shoulder && w < r + shoulder);
  areas.push({ a: (hall ? hall.to : from) + shoulder, b: to - shoulder, left: -9, right: 9, floor: level, ceiling: Infinity, free });
  if (hall) {
    const { street, top, stair, gallery, door } = hall, up = level(hall.to), under = top - 0.3;
    const { from: foot, to: head, half } = stair;
    add(hall.from - 1.5, hall.from + 1, door[0] + 0.25, door[1] - 0.25, () => street, street + 2.4);
    add(hall.from + shoulder, foot + 0.1, hall.left + shoulder, hall.right - shoulder, () => street, under);
    add(foot - 0.2, head + 0.2, -half + 0.2, half - 0.2, (a) => stepAt(stair, street, up, a), under);
    add(hall.to - 0.6, hall.to + 0.6, -1.15, 1.15, level);
    add(head - 0.1, hall.to - shoulder, hall.left + shoulder, hall.right - shoulder, () => up, under);
    add(gallery.from + shoulder, head + 0.6, gallery.left + shoulder, hall.right - shoulder, () => up, under);
  }
  const spots = [[from - 34, -10], [from - 34, 10], [to + 1, -10], [to + 1, 10]].map(([a, w]) => at.world(a, w));
  const box = [0, 1].flatMap((k) => [Math.min(...spots.map((p) => p[k])), Math.max(...spots.map((p) => p[k]))]);
  // Two floors lie over each other in the hall. An eye belongs to the floor that
  // it is as high above as a walker's.
  function find(x, z, eye) {
    const [a, w] = at.local(x, z);
    let best, floor = -Infinity;
    for (const area of areas) {
      if (a < area.a || a > area.b || w < area.left || w > area.right || area.free && !area.free(a, w)) continue;
      const y = area.floor(a);
      if (y > floor && eye - y > 0.9 && eye - y < 2.6) { floor = y; best = area; }
    }
    return best && { floor, ceiling: Math.min(best.ceiling - 0.2, floor + 2.3) };
  }
  return { box, areas, floor: (x, z, eye) => find(x, z, eye)?.floor ?? -Infinity, ceiling: (x, z, eye) => find(x, z, eye)?.ceiling ?? -Infinity };
}
// The slope of a stair with a level piece at both ends.
export const flat = 1.2;
export function stepAt({ from, to }, low, high, a) {
  return low + (high - low) * Math.max(0, Math.min(1, (a - from - flat) / (to - from - 2 * flat)));
}
