// node bake-metro.js [folder with the Overpass extracts]: the rails of M1 and M2
// from end to end. Writes public/metro.bin and, from the extracts, the platforms
// in metro-stations.json. Without a folder it keeps the platforms it has.
//
// Where they run: the published shapes of the lines (HSL), smoothed, the bundled
// map between Kalasatama and Herttoniemi, and the rails of OpenStreetMap east of
// that. Platforms: OpenStreetMap.
// How deep they lie is an estimate, see `depths`.
import "./tools/in-turn.js";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { followRails, layHeights } from "./bake-rails.js";
import { project } from "./domain/grid.js";
import { packTracks, sampleStep, way } from "./domain/metro-line.js";
import { entries } from "./domain/metro-stations.js";
import { stations as openStations } from "./domain/surface-stations.js";
import { heightAt, loadTerrain } from "./terrain.js";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
globalThis.fetch = async (path) => new Response(readFileSync(new URL("./public" + path, import.meta.url)));
await loadTerrain();

// Between the portal at Kalasatama and Herttoniemi the bundled vector tiles hold
// both tracks. East of x 4870 the points come from the published shape again,
// which agrees with the map to about a metre where the two overlap.
const mapped = read("./metro-surface.json");
const patterns = Object.fromEntries(["M1", "M2"].map((line) => [line, read(`./public/routes/metro${line}.json`)]));
const pattern = (line, to, first) => patterns[line].find((p) => p.to === to && p.stops[0][2] === first);
const services = [
  { name: "east", to: "Vuosaari", shape: pattern("M1", "Vuosaari", "Kivenlahti"), surface: mapped.east },
  { name: "west", to: "Kivenlahti", shape: pattern("M1", "Kivenlahti", "Vuosaari"), surface: mapped.west },
  { name: "east", to: "Mellunmäki", shape: pattern("M2", "Mellunmäki", "Kivenlahti"), surface: mapped.east },
  { name: "west", to: "Kivenlahti", shape: pattern("M1", "Kivenlahti", "Mellunmäki"), surface: mapped.west },
];

// Platforms and rails round the stations from the extracts.
const folder = process.argv[2];
if (folder) {
  const elements = new Map(), stations = {}, rails = [];
  for (const file of readdirSync(folder).filter((name) => name.endsWith(".json")))
    for (const e of JSON.parse(readFileSync(join(folder, file))).elements) elements.set(e.type + e.id, e);
  const outline = (e, digits) => e.geometry.map(({ lat, lon }) => project(lat, lon).map((v) => Math.round(v * digits) / digits));
  for (const e of elements.values()) {
    const { railway, name, ref, tram, subway, service, tunnel, bridge } = e.tags ?? {};
    if (e.type !== "way" || !e.geometry) continue;
    if (railway === "subway" && !service) rails.push({ way: tunnel === "yes" ? "tunnel" : bridge ? "raised" : "ground", points: outline(e, 100) });
    if (railway !== "platform" || subway !== "yes" || tram || !name) continue;
    (stations[name] ??= []).push({ way: e.id, ref, points: outline(e, 10) });
  }
  const rows = (list) => list.map((p) => "    " + JSON.stringify(p)).join(",\n");
  writeFileSync("metro-stations.json", `{
  "source": "OpenStreetMap contributors, extracts of 25 December 2026, ODbL. Map metres (x, z). Platforms by station with the number of the way, the rails within 250 m of a station, and all of them east of Herttoniemi (railway=subway from 60.185, 25.015 to 60.250, 25.160).",
  "platforms": {
${Object.entries(stations).sort(([a], [b]) => a.localeCompare(b, "fi")).map(([name, list]) => `  ${JSON.stringify(name)}: [\n${rows(list)}\n  ]`).join(",\n")}
  },
  "rails": [
${rows(rails)}
  ]
}
`);
}
const { platforms, rails: surveyed } = read("./metro-stations.json");

function polyline(points) {
  const at = [0];
  for (let i = 1; i < points.length; i++) at.push(at[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return { points, at, length: at.at(-1) };
}
function along({ points, at, length }, s) {
  s = Math.min(length, Math.max(0, s));
  let lo = 0, hi = at.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; at[mid] <= s ? lo = mid : hi = mid; }
  const t = (s - at[lo]) / (at[hi] - at[lo] || 1);
  return [0, 1].map((k) => points[lo][k] + (points[hi][k] - points[lo][k]) * t);
}
export function nearest({ points, at }, x, z) {
  let best = { d: Infinity };
  for (let i = 1; i < points.length; i++) {
    const [a, b] = points[i - 1], l = at[i] - at[i - 1];
    if (!l) continue;
    const dx = (points[i][0] - a) / l, dz = (points[i][1] - b) / l, t = Math.max(0, Math.min(l, (x - a) * dx + (z - b) * dz));
    const u = x - a - t * dx, w = z - b - t * dz, d = Math.hypot(u, w);
    // `side` is positive to the right of the direction of travel.
    if (d < best.d) best = { d, s: at[i - 1] + t, side: w * dx - u * dz };
  }
  return best;
}
// Splices the mapped stretch into the shape and evens out the grid of the
// published coordinates, which are rounded to about a metre.
const last = 5393;
const ways = surveyed.map(({ points, way }) => {
  const x = points.map((p) => p[0]), z = points.map((p) => p[1]);
  return [polyline(points), [Math.min(...x) - 5, Math.max(...x) + 5, Math.min(...z) - 5, Math.max(...z) + 5], way];
});
// What the map says of a place on the line. Short gaps go on as before.
function wayOf([x, z]) {
  let best = { d: 8 };
  for (const [line, box, way] of ways) if (x > box[0] && x < box[1] && z > box[2] && z < box[3]) {
    const d = nearest(line, x, z).d;
    if (d < best.d) best = { d, way };
  }
  return way[best.way];
}
// From Herttoniemi to the end of the last platform along the mapped rails.
function eastern(points, terminus) {
  const rough = points.slice(points.findIndex(([x]) => x > last + 60)), [bx, bz] = rough.at(-1);
  // The shape ends at the pole, somewhere along the platform.
  const [ax, az] = rough.findLast(([x, z]) => Math.hypot(x - bx, z - bz) > 60), d = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / d, dz = (bz - az) / d;
  const rest = 6 + Math.max(...platforms[terminus].flatMap((p) => p.points.map(([x, z]) => (x - bx) * dx + (z - bz) * dz)));
  rough.push([bx + dx * rest, bz + dz * rest]);
  const guide = polyline(rough);
  return followRails(surveyed.filter((rail) => rail.points.some(([x]) => x > last)), rough, (p) => nearest(guide, ...p).d);
}
function lay({ name, to: goal, shape, surface }) {
  const line = polyline(shape.line.map(([lat, lon]) => project(lat, lon)).filter((p, i, all) => !i || Math.hypot(p[0] - all[i - 1][0], p[1] - all[i - 1][1]) > 0.5));
  const from = nearest(line, ...surface[0]).s, to = nearest(line, ...surface.at(-1)).s;
  const mappedEast = eastern(name === "east" ? line.points : line.points.toReversed(), name === "east" ? goal : shape.stops[0][2]);
  const points = name === "east"
    ? [...line.points.filter((_, i) => line.at[i] < from - 15), ...surface, ...mappedEast]
    : [...mappedEast.toReversed(), ...surface, ...line.points.filter((_, i) => line.at[i] > to + 15)];
  // The shape ends at the pole. At Kivenlahti the platform lies beyond it, and the
  // map has the rails going on.
  const end = name === "east" ? 0 : points.length - 1, next = name === "east" ? 6 : points.length - 7;
  const [x, z] = points[end], d = Math.hypot(x - points[next][0], z - points[next][1]), dx = (x - points[next][0]) / d, dz = (z - points[next][1]) / d;
  const beyond = surveyed.flatMap(({ points }) => points).map((p) => ({ p, on: (p[0] - x) * dx + (p[1] - z) * dz, off: Math.abs((p[1] - z) * dx - (p[0] - x) * dz) })).filter(({ on, off }) => on > 20 && on < 190 && off < 9).sort((a, b) => a.on - b.on).map(({ p }) => p);
  name === "east" ? points.unshift(...beyond.reverse()) : points.push(...beyond);
  // Both directions are sampled from Kivenlahti, where their two services agree.
  const back = name === "west", raw = polyline(back ? points.toReversed() : points), sigma = 15;
  // Round the stations the map knows the rails better than the shape does.
  const known = [], fine = [];
  for (let s = 0; s <= raw.length; s += 2) {
    // Of the mapped rails those that run the same way: at Hakaniemi the shape lies
    // up to 9 m beside them, and the other direction is not much further.
    const p = along(raw, s), next = along(raw, s + 2);
    let best = { d: 10 };
    if (p[0] < last && !surface.some(([x, z]) => Math.hypot(x - p[0], z - p[1]) < 60))
      for (const [line, box] of ways) if (p[0] > box[0] && p[0] < box[1] && p[1] > box[2] && p[1] < box[3]) {
        const q = nearest(line, ...p);
        if (q.d >= best.d) continue;
        const [a, b] = [along(line, q.s - 1), along(line, q.s + 1)], same = (b[0] - a[0]) * (next[0] - p[0]) + (b[1] - a[1]) * (next[1] - p[1]);
        if (back ? same < 0 : same > 0) best = { ...q, line };
      }
    known.push(best.line ? along(best.line, best.s) : p);
  }
  for (let s = 0; s <= raw.length; s += 2) {
    let x = 0, z = 0, sum = 0;
    // The window shrinks towards the ends, so that the line keeps its length.
    const i = s / 2, reach = Math.min(20, i, known.length - 1 - i);
    for (let k = -reach; k <= reach; k++) {
      const w = Math.exp(-2 * k * k / sigma ** 2), p = known[i + k];
      x += p[0] * w; z += p[1] * w; sum += w;
    }
    fine.push([x / sum, z / sum]);
  }
  const smooth = polyline(fine), out = [];
  for (let i = 0; i <= Math.floor(smooth.length / sampleStep); i++) out.push(along(smooth, i * sampleStep));
  return back ? out.reverse() : out;
}

// The two services of a direction share their rails up to Itäkeskus.
const lines = services.map(lay);
for (const [a, b, back] of [[0, 2, false], [1, 3, true]]) {
  const p = lines[a], q = back ? lines[b].toReversed() : lines[b], r = back ? p.toReversed() : p;
  const ref = polyline(r);
  let shared = 0;
  while (shared < q.length && nearest(ref, ...q[shared]).d < 0.6) shared++;
  // The way back starts at the far end, so its samples are laid from the junction.
  const joint = nearest(ref, ...q[shared - 1]).s, cut = Math.floor(joint / sampleStep);
  const rest = polyline([r[cut], ...q.slice(shared + 2)]), tail = [];
  for (let s = sampleStep; s <= rest.length; s += sampleStep) tail.push(along(rest, s));
  const whole = [...r.slice(0, cut + 1), ...tail];
  lines[b] = back ? whole.toReversed() : whole;
}
const rails = lines.map(polyline);

// Height of the platform over the sea in metres. `known`: published figures
// (Finnish Wikipedia, Kaupunkiliikenne), some of them given there as metres
// under the street and turned into heights with our terrain. All others are
// estimates of ours: 25 m under the street, the middle of the known ones.
const depths = {
  "Finnoo": { under: 34.5, known: "rise of the escalators" },
  "Urheilupuisto": { under: 27, known: "depth, without a source there" },
  "Koivusaari": { level: -32.5, known: "rise of the escalators" },
  "Lauttasaari": { level: -25, known: "from the mapped length of its escalators" },
  "Ruoholahti": { level: -21.9, known: "26 m under the street" },
  "Kamppi": { level: -15, known: "under the sea" },
  "Rautatientori": { level: -22, known: "under the sea" },
  "Hakaniemi": { level: -21, known: "under the sea, without a source there" },
  "Sörnäinen": { level: -3, known: "under the sea" },
  // On the map one floor under the street, the metres are our estimate. At Puotila from the
  // mapped length of its escalator, see domain/puotila-way.js.
  "Itäkeskus": { level: 2 },
  "Puotila": { level: 1.9 },
  ...Object.fromEntries(Object.values(entries).map(({ name, level }) => [name, { level }])),
};
export const usual = 25;
// Rails lie this far under the edge of a platform.
export const edge = 1.05;
// Rock over the rails, and the steepest slope, in metres for each metre. Both
// are assumptions of ours.
const cover = 13, underSea = -21, steepest = 0.04;
// East of Herttoniemi the rails lie this far over our ground, and on bridges this
// far over the street and over the sea. All three are assumptions of ours.
const bed = 0.5, overStreet = 4, overSea = 6;
// Houses of our city that stand on the rails where the map has no tunnel: the
// direction, the middle in map metres and a radius. One rides through them as
// through the covered stations.
const houses = [{ track: 0, x: 11196, z: -3642, r: 32 }, { track: 3, x: 7970, z: -6851, r: 6 }];
// At the ends of the line the station house lies under the rails, its roof this far over our ground.
const roofs = {};
// Measured at some stations in the open air, see tools/bake-station-ground.py: rails in metres
// over the sea at a place on the map, from the bed of the scan or from the platform.
const overBed = 0.18;
const surveys = Object.values(read("./domain/station-ground.json").stations).map(({ origin: [x0, z0], along: [ux, uz], platform, bed }) => ({ x, z, on }) => {
  const a = (x - x0) * ux + (z - z0) * uz, w = (z - z0) * ux - (x - x0) * uz, i = bed.findIndex(([at]) => at > a);
  if (Math.abs(w) > 30) return;
  if (on && a > -20 && a < 190) return platform - edge;
  if (i < 1) return;
  const [[p, h], [q, k]] = [bed[i - 1], bed[i]];
  return h + (k - h) * (a - p) / (q - p) + overBed;
});
const measured = (x, z, on) => surveys.map((ask) => ask({ x, z, on })).find((h) => h !== undefined);
// Height of the rails where they run above ground, by map x: out of the rock,
// through the Kalasatama canopy at platform level, over the strait, then with
// the terrain. An estimate as well.
const open = mapped.profile;
function railHeight(x) {
  let i = 1;
  while (i < open.length - 1 && open[i][0] < x) i++;
  const [a, h] = open[i - 1], [b, k] = open[i], t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return h + (k - h) * t * t * (3 - 2 * t);
}

const names = [...new Set(services.flatMap(({ shape }) => shape.stops.map(([, , name]) => name)))];
const stations = names.map((name) => ({ name, sides: [] }));
// The place near s where a line crosses a map x.
function passes(rail, x, s) {
  for (let d = 0; d < 60; d += 0.5) for (const at of [s - d, s + d]) if (Math.abs(along(rail, at)[0] - x) < 0.6) return at;
  return s;
}
const stops = rails.map((rail, k) => services[k].shape.stops.map(([lat, lon, name]) => {
  const near = nearest(rail, ...project(lat, lon)).s, own = (platforms[name] ?? []).map((p) => {
    const spots = p.points.map(([x, z]) => nearest(rail, x, z)), s = spots.map((q) => q.s), o = spots.map((q) => q.side);
    const mean = o.reduce((a, b) => a + b, 0) / o.length;
    return { ...p, from: Math.min(...s), to: Math.max(...s), near: Math.min(...o.map(Math.abs)), far: Math.max(...o.map(Math.abs)), side: Math.sign(mean), mean };
  }).sort((a, b) => Math.abs(a.mean) - Math.abs(b.mean))[0];
  // At the end of the line the shape stops at the pole, inside the platform.
  const middle = own ? (own.from + own.to) / 2 : near;
  // A train stands in the middle, unless reports say otherwise, but all of it beside the platform.
  const halt = mapped.halts[name], at = halt === undefined ? middle : passes(rail, halt, middle), room = own && Math.min(40, (own.to - own.from) / 2);
  return { name, s: Math.min(rail.length - 45, Math.max(45, own && own.to - own.from > 60 ? Math.max(own.from + room, Math.min(own.to - room, at)) : near)), pole: near, side: own?.side ?? -1, from: own?.from ?? near - 40, to: own?.to ?? near + 40, near: own?.near, far: own?.far, platform: own?.ref };
}));

const portal = mapped.portal, within = (list, x) => list.some(([a, b]) => x > a && x < b);
const built = new Set(openStations.map(({ name }) => name)), aroundStation = 180;
const laid = [];
const tracks = rails.map((rail, k) => {
  const n = Math.floor(rail.length / sampleStep) + 1, spots = Array.from({ length: n }, (_, i) => along(rail, i * sampleStep));
  const x = spots.map((p) => p[0]), z = spots.map((p) => p[1]);
  const kind = [];
  spots.forEach((p, i) => kind.push(p[0] < portal ? way.tunnel : p[0] <= last ? within(mapped.covered, p[0]) ? way.tunnel : within(mapped.spans, p[0]) ? way.raised : way.ground : wayOf(p) ?? kind[i - 1]));
  // The map calls three stations a tunnel where a street or a house covers them, for
  // 140 to 200 m. Our ground lies at the height of the rails there, not above them.
  for (let i = 0; i < n; i++) if (x[i] > last && kind[i] === way.tunnel) {
    let end = i;
    while (kind[end + 1] === way.tunnel) end++;
    if ((end - i) * sampleStep < 420 && end < n - 1) kind.fill(way.cover, i, end + 1);
    i = end;
  }
  for (const house of houses) if (house.track === k) spots.forEach(([u, w], i) => { if (Math.hypot(u - house.x, w - house.z) < house.r) kind[i] = way.cover; });
  // Where the station itself is built one sees its own roof, not the walls of a tunnel.
  for (const stop of stops[k]) if (built.has(stop.name)) for (let i = 0; i < n; i++) if (kind[i] === way.cover && Math.abs(i * sampleStep - stop.s) < aroundStation) kind[i] = way.ground;
  // The portal is a box of 64 m where no hill covers it. It would stand on the street
  // under which the rails go down at Itäkeskus, so it begins that much earlier.
  const flat = [];
  for (let i = 1; i < n - 1; i++) for (const inwards of [1, -1])
    if (x[i] > last && kind[i] === way.tunnel && kind[i - inwards] !== way.tunnel && heightAt(x[i + 6 * inwards], z[i + 6 * inwards]) - heightAt(x[i], z[i]) < 2) flat.push([i, inwards]);
  for (const [i, inwards] of flat) for (let k = 1; k <= 8; k++) kind[i - inwards * k] = way.tunnel;
  if (kind[0] === undefined) kind.fill(kind.find((k) => k !== undefined), 0, kind.findIndex((k) => k !== undefined));
  // Metres to the nearest mouth of the tunnel, where the rock gets thin.
  const mouths = kind.flatMap((k, i) => i && (k === way.tunnel) !== (kind[i - 1] === way.tunnel) ? [i] : []);
  const deep = (i) => Math.min(...mouths.map((m) => Math.abs(m - i))) * sampleStep;
  // The highest that the rails may lie, then no steeper than a train can climb.
  const most = spots.map(([u, w], i) => {
    if (u >= portal && u <= last) return railHeight(u);
    let ground = Infinity;
    for (const [a, b] of [[0, 0], [25, 0], [-25, 0], [0, 25], [0, -25]]) ground = Math.min(ground, heightAt(u + a, w + b));
    return ground < 0.8 ? underSea : Math.max(underSea, ground - cover * Math.min(1, deep(i) / 260));
  });
  const fixed = new Map();
  for (const stop of stops[k]) {
    const [u, w] = along(rail, stop.s);
    if (kind[Math.round(stop.s / sampleStep)] !== way.tunnel || u >= portal && u <= last) continue;
    const d = depths[stop.name], here = Math.round(stop.s / sampleStep);
    let level = (d?.level ?? heightAt(u, w) - (d?.under ?? usual)) - edge;
    // Where we only guess, not higher than the rock nearby allows.
    if (!d) level = Math.min(level, ...most.slice(Math.max(0, here - 25), here + 26));
    stop.level = level;
    for (let i = Math.floor((Math.min(stop.from, stop.s - 40) - 10) / sampleStep); i <= Math.ceil((Math.max(stop.to, stop.s + 40) + 10) / sampleStep); i++) if (i >= 0 && i < n) fixed.set(i, level);
  }
  for (let i = 0; i < n; i++) if (x[i] >= portal && x[i] <= last) fixed.set(i, railHeight(x[i]));
  // East of that every stretch in the open by itself.
  const outside = (i) => x[i] > last && kind[i] !== way.tunnel;
  for (let i = 0; i < n; i++) {
    if (!outside(i)) continue;
    let end = i;
    while (end + 1 < n && outside(end + 1)) end++;
    const least = [], high = (j) => {
      // A bridge of a few metres over a path is as low as its banks.
      let a = j, b = j;
      while (kind[a - 1] === way.raised) a--;
      while (kind[b + 1] === way.raised) b++;
      return kind[j] === way.raised && (b - a) * sampleStep > 40;
    };
    for (let j = i; j <= end; j++) {
      // The higher ground of the two directions counts.
      const pair = nearest(rails[k ^ 1], x[j], z[j]), ground = Math.max(heightAt(x[j], z[j]), pair.d < 20 ? heightAt(...along(rails[k ^ 1], pair.s)) : -Infinity);
      const beside = stops[k].some(({ from, to }) => j * sampleStep > from - sampleStep && j * sampleStep < to + sampleStep);
      least.push(measured(x[j], z[j], beside) ?? (high(j) ? Math.max(overSea, ground + overStreet) : ground + bed));
    }
    for (const { name, from, to } of stops[k]) if (roofs[name])
      for (let j = Math.max(i, Math.floor(from / sampleStep) - 1); j <= Math.min(end, Math.ceil(to / sampleStep) + 1); j++) least[j - i] += roofs[name] - bed + 0.1;
    // Goes on from the profile at Herttoniemi.
    for (const [at, beside] of [[0, i - 1], [least.length - 1, end + 1]]) if (x[beside] <= last && x[beside] >= portal) least[at] = Math.max(least[at], railHeight(x[beside]));
    const platforms = stops[k].map(({ from, to, s }) => [Math.floor(Math.min(from, s - 45) / sampleStep) - i, Math.ceil(Math.max(to, s + 45) / sampleStep) - i])
      .filter(([a, b]) => b > 0 && a < least.length).map(([a, b]) => [Math.max(0, a), Math.min(least.length - 1, b)]);
    // Both directions of a line lie at one height, that of the way east.
    const beside = k % 2 && laid[k - 1];
    const heights = layHeights(least, 0.035 * sampleStep, platforms).map((h, j) => {
      const other = beside && nearest(rails[k - 1], x[i + j], z[i + j]), there = other && Math.min(beside.y.length - 2, Math.floor(other.s / sampleStep)), t = other && other.s / sampleStep - there;
      return !beside || other.d >= 20 ? h : beside.kind[there] !== way.tunnel ? beside.y[there] * (1 - t) + beside.y[there + 1] * t : undefined;
    });
    // A mouth may lie a little further on than that of the other direction.
    const first = heights.find((h) => h !== undefined);
    for (let j = 0, h = first; j < heights.length; j++) fixed.set(i + j, h = heights[j] ?? h);
    i = end;
  }
  // Straight from station to station, lower where the ground is.
  const keys = [...fixed.keys()].sort((a, b) => a - b), y = new Float64Array(n);
  for (let i = 0, j = 0; i < n; i++) {
    while (j < keys.length && keys[j] < i) j++;
    if (fixed.has(i)) { y[i] = fixed.get(i); continue; }
    const a = keys[j - 1], b = keys[j];
    const t = a === undefined ? 1 : b === undefined ? 0 : (i - a) / (b - a);
    y[i] = Math.min(most[i], (fixed.get(a) ?? 0) * (1 - t) + (fixed.get(b) ?? 0) * t);
  }
  const run = steepest * sampleStep;
  for (let i = 1; i < n; i++) if (!fixed.has(i)) y[i] = Math.min(y[i], y[i - 1] + run);
  for (let i = n - 2; i >= 0; i--) if (!fixed.has(i)) y[i] = Math.min(y[i], y[i + 1] + run);
  // Dips that a fixed place cuts off are filled from its side.
  for (let i = 1; i < n; i++) if (!fixed.has(i)) y[i] = Math.max(y[i], y[i - 1] - run);
  for (let i = n - 2; i >= 0; i--) if (!fixed.has(i)) y[i] = Math.max(y[i], y[i + 1] - run);
  // Round off the bends. Platforms stay level.
  let round = y;
  for (let pass = 0; pass < 3; pass++) round = round.map((v, i) => {
    if (fixed.has(i)) return v;
    let reach = 0, sum = 0;
    while (reach < 9 && i - reach > 0 && i + reach < n - 1 && !fixed.has(i - reach) && !fixed.has(i + reach)) reach++;
    for (let j = -reach; j <= reach; j++) sum += round[i + j];
    return sum / (2 * reach + 1);
  });
  return laid[k] = { name: services[k].name, to: services[k].to, x, z, y: [...round], kind, stops: stops[k] };
});
const bytes = packTracks(tracks);
writeFileSync("public/metro.bin", bytes);
for (const t of tracks) {
  let steep = 0;
  for (let i = 1; i < t.y.length; i++) { const g = Math.abs(t.y[i] - t.y[i - 1]) / sampleStep; steep = Math.max(steep, g); }
  console.log(`${t.name} to ${t.to}: ${(t.x.length * sampleStep / 1000).toFixed(1)} km, lowest ${Math.min(...t.y).toFixed(1)} m, steepest ${(steep * 100).toFixed(1)} %`);
}
for (const s of tracks[0].stops) console.log(s.name.padEnd(20), "s", s.s.toFixed(0), "level", s.level?.toFixed(1) ?? "open", "platform", (s.to - s.from).toFixed(0), "m,", s.side < 0 ? "left" : "right", s.near?.toFixed(1), s.far?.toFixed(1));
console.log(bytes.length, "bytes", existsSync("public/metro.bin"));
