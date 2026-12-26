// Lay out kerbside parking on streets with room for it. The rows are
// illustrative, like the traffic: positions follow from the mapped street
// and never enter a lane, a track, a crossing, a stop or a junction.
import "./tools/in-turn.js";
import { trafficRoutes } from "./tools/traffic-files.js";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { bundledKeys } from "./domain/map-source.js";
import { localTile, project, tileSize } from "./domain/grid.js";
import { roadWidths } from "./domain/street-strips.js";
import { parseRouteFile } from "./domain/route-assets.js";
import { makeCars } from "./simulation/traffic-routes.js";
import { bay, clearances, rackFrame, rackRoom } from "./domain/parking.js";
import { carDesigns } from "./domain/road-car.js";

const json = async (path) => JSON.parse(await readFile(path));
const cellSize = 40;
const cells = () => {
  const map = new Map(), key = (a, b) => a + "," + b;
  return {
    add(item, x0, z0, x1, z1) {
      for (let a = Math.floor(Math.min(x0, x1) / cellSize); a <= Math.floor(Math.max(x0, x1) / cellSize); a++)
        for (let b = Math.floor(Math.min(z0, z1) / cellSize); b <= Math.floor(Math.max(z0, z1) / cellSize); b++) {
          const k = key(a, b);
          if (!map.has(k)) map.set(k, []);
          map.get(k).push(item);
        }
    },
    *near(x, z) {
      const a = Math.floor(x / cellSize), b = Math.floor(z / cellSize);
      for (let i = a - 1; i <= a + 1; i++)
        for (let j = b - 1; j <= b + 1; j++) yield* map.get(key(i, j)) ?? [];
    },
  };
};
function segments(points, extra, into) {
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1], [u, v] = points[i];
    const d = Math.hypot(u - x, v - z);
    if (d < 0.1) continue;
    into.add({ x, z, dx: (u - x) / d, dz: (v - z) / d, d, ...extra }, x, z, u, v);
  }
}
function distance(s, x, z) {
  const t = Math.max(0, Math.min(s.d, (x - s.x) * s.dx + (z - s.z) * s.dz));
  return Math.hypot(x - s.x - t * s.dx, z - s.z - t * s.dz);
}
const roads = cells(), tracks = cells(), lines = cells(), lanes = cells(), spots = cells(), houses = cells(), taken = cells();
const ways = [], stands = [];
for (const id of bundledKeys()) {
  const [tx, tz] = localTile(id), left = tx * tileSize, top = tz * tileSize;
  const { layers } = new VectorTile(new PbfReader(await readFile(`public/tiles/${id}.pbf`)));
  const read = (feature) => {
    const k = tileSize / feature.extent;
    return feature.loadGeometry().map((ring) => ring.map((p) => [left + p.x * k, top + p.y * k]));
  };
  for (let i = 0; i < layers.transportation?.length; i++) {
    const f = layers.transportation.feature(i), p = f.properties;
    if (f.type !== 2 || p.brunnel === "tunnel") continue;
    const rail = p.class === "rail" || p.class === "transit", half = roadWidths[p.class] / 2;
    if (!rail && !half) continue;
    for (const path of read(f)) {
      segments(path, { half }, rail ? tracks : roads);
      if (rail || p.brunnel || p.layer || p.ramp || p.access || p.surface === "unpaved" || half < 3.5 || half > 5) continue;
      ways.push({ path, half, oneway: p.oneway ?? 0, left, top });
    }
  }
  // Mapped taxi stands, which taxis share out among the kerbs around them.
  for (let i = 0; i < layers.poi?.length; i++) {
    const f = layers.poi.feature(i);
    if (f.properties.subclass !== "taxi") continue;
    const [[[x, z]]] = read(f);
    if (x >= left && z >= top && x < left + tileSize && z < top + tileSize) stands.push([x, z]);
  }
  for (let i = 0; i < layers.building?.length; i++)
    for (const ring of read(layers.building.feature(i))) {
      const xs = ring.map(([x]) => x), zs = ring.map(([, z]) => z);
      houses.add(ring, Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs));
    }
}
for (const name of await readdir("public/routes"))
  if (["bus", "tram"].includes(parseRouteFile(name)?.mode))
    for (const { line, stops } of await json("public/routes/" + name)) {
      segments(line.map(([a, b]) => project(a, b)), {}, lines);
      for (const [a, b] of stops) {
        const [x, z] = project(a, b);
        spots.add({ x, z, reach: clearances.stop }, x, z, x, z);
      }
    }
for (const [x, z] of await json("public/stops.json")) spots.add({ x, z, reach: clearances.stop }, x, z, x, z);
for (const [key, points] of Object.entries(await json("public/crossings.json"))) {
  const [tx, tz] = localTile(key);
  for (const [a, b] of points) {
    const x = tx * tileSize + a, z = tz * tileSize + b;
    spots.add({ x, z, reach: clearances.crossing }, x, z, x, z);
  }
}
const drawn = new Set();
for (const { samples } of makeCars(trafficRoutes())) {
  if (drawn.has(samples)) continue;
  drawn.add(samples);
  const points = [];
  for (let i = 0; i < samples.length; i += 5) points.push([samples[i], samples[i + 1]]);
  segments(points, {}, lanes);
}
function within(ring, x, z) {
  let odd = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i], [c, d] = ring[j];
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) odd = !odd;
  }
  return odd;
}
// Painted by hand around the station, with its own lane layout.
const forecourt = (x, z) => x > -40 && x < 380 && z > 270 && z < 530;

// Rows are stored in whole decimetres and milliradians.
const rounding = 0.02;

function open(car, rank = false) {
  const { x, z, dx, dz } = car;
  if (!rank && forecourt(x, z)) return false;
  const points = [-2.5, 0, 2.5].map((t) => [x + dx * t, z + dz * t]);
  for (const { reach, ...p } of spots.near(x, z)) if (Math.hypot(p.x - x, p.z - z) < reach) return false;
  const clear = (index, reach) => {
    for (const s of index.near(x, z)) if (points.some(([a, b]) => distance(s, a, b) < reach)) return false;
    return true;
  };
  if (!clear(tracks, clearances.track) || !clear(lines, clearances.route) || !clear(lanes, clearances.lane + rounding)) return false;
  for (const s of roads.near(x, z)) {
    const parallel = Math.abs(s.dx * dz - s.dz * dx) < 0.3;
    const reach = parallel ? s.half - 1.25 : s.half + clearances.junction;
    if (points.some(([a, b]) => distance(s, a, b) < reach)) return false;
  }
  let frontage = false;
  for (const ring of houses.near(x, z)) {
    for (const t of [-2.6, 0, 2.6]) for (const s of [-1.1, 1.1])
      if (within(ring, x + dx * t - dz * s, z + dz * t + dx * s)) return false;
    frontage ||= ring.some(([a, b]) => Math.hypot(a - x, b - z) < 34);
  }
  // Leave roads through parks and yards empty.
  if (!frontage && !rank) return false;
  for (const o of taken.near(x, z)) {
    const u = o.x - x, v = o.z - z;
    if (Math.abs(u * dx + v * dz) < apart && Math.abs(v * dx - u * dz) < aside) return false;
  }
  return true;
}
// Neighbours in one row stand a bay apart. Where two rows meet, a rack of
// bicycles may be the neighbour, and it needs clear road up to the bumper.
const apart = Math.max(5.3, rackFrame.halfLength + rackRoom + 0.25 + Math.max(...carDesigns.map((c) => c.half)));
const aside = rackFrame.halfDepth + rackRoom + 1.1;
const rows = [];
let cars = 0, ranks = 0;
// Up to six taxis wait nose to tail on the nearest free kerb of a stand.
for (const [sx, sz] of stands.sort((a, b) => a[0] - b[0] || a[1] - b[1])) {
  let best;
  for (const s of roads.near(sx, sz)) {
    if (s.half < 2 || s.half > 6) continue;
    for (const side of [1, -1]) for (let t = 0; t + bay.pitch * 2 < s.d; t += 1) {
      const out = side * (s.half - bay.inset), run = [];
      for (let u = t; u + 2.5 < s.d && run.length < 6; u += bay.pitch) {
        // Right-hand traffic: the row faces along its own side.
        const car = { x: s.x + s.dx * u - s.dz * out, z: s.z + s.dz * u + s.dx * out, dx: s.dx * side, dz: s.dz * side };
        if (!open(car, true)) break;
        run.push(car);
      }
      const away = run.length ? Math.hypot(run[0].x - sx, run[0].z - sz) : Infinity;
      if (run.length > 1 && away < 38 && (!best || run.length * 6 - away > best.score)) best = { run, s, side, score: run.length * 6 - away };
    }
  }
  if (!best) continue;
  const { run, s, side } = best;
  ranks++;
  cars += run.length;
  for (const car of run) taken.add(car, car.x, car.z, car.x, car.z);
  rows.push([Math.round(run[0].x * 10), Math.round(run[0].z * 10), Math.round(Math.atan2(s.dz, s.dx) * 1000), run.length, side < 0 ? 1 : 0, 1]);
}
for (const { path, half, oneway, left, top } of ways) {
  const length = [0];
  for (let i = 1; i < path.length; i++)
    length.push(length[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  const total = length.at(-1);
  const point = (t) => {
    let i = 1;
    while (i < path.length - 1 && length[i] < t) i++;
    const f = (t - length[i - 1]) / (length[i] - length[i - 1] || 1);
    return [0, 1].map((k) => path[i - 1][k] + (path[i][k] - path[i - 1][k]) * f);
  };
  for (const side of [1, -1]) {
    // Narrow streets park on one side more often than on both.
    const [a, b] = path[0], pick = Math.abs(Math.sin(a * 12.9898 + b * 78.233)) * 43758.5453 % 1;
    if (half < 4 && side < 0 && pick < 0.45) continue;
    let row;
    for (let t = 3; t < total - 3; ) {
      const [x0, z0] = point(t - 2.4), [x1, z1] = point(t + 2.4), d = Math.hypot(x1 - x0, z1 - z0);
      const ux = (x1 - x0) / d, uz = (z1 - z0) / d, [cx, cz] = point(t);
      // Tiles overlap at their borders. Each street belongs to one of them.
      const offset = side * (half - bay.inset);
      const x = cx - uz * offset, z = cz + ux * offset;
      const forward = oneway ? Math.sign(oneway) : side;
      const car = { x, z, dx: ux * forward, dz: uz * forward };
      if (cx < left || cz < top || cx >= left + tileSize || cz >= top + tileSize || d < 4.6 || !open(car)) {
        row = undefined;
        t += 1;
        continue;
      }
      taken.add(car, x, z, x, z);
      cars++;
      const angle = Math.atan2(uz, ux);
      const n = row?.[3];
      if (row && Math.hypot(row.x + row.ux * bay.pitch * n - x, row.z + row.uz * bay.pitch * n - z) < 0.12) row[3]++;
      else {
        row = [Math.round(x * 10), Math.round(z * 10), Math.round(angle * 1000), 1, forward < 0 ? 1 : 0];
        Object.assign(row, { x, z, ux, uz });
        rows.push(row);
      }
      t += bay.pitch;
    }
  }
}
rows.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
const packed = rows.map(([x, z, angle, count, reverse, rank]) => [x, z, angle, reverse ? -count : count, ...(rank ? [1] : [])]);
await writeFile("public/parking.json", JSON.stringify(packed));
console.log("Bays", rows.length, "spaces", cars, "taxi ranks", ranks, "of", stands.length);
