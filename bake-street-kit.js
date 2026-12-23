// Furnish the pavements from the mapped streets. Every position is worked out
// from data the city already uses: carriageways, tracks, crossings, roofs,
// lamps, trees, walking lanes, stops and islands. Street names are the mapped
// Finnish and Swedish ones. What stands where is illustrative.
import { readFileSync as read, readdirSync, writeFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "./buildings.js";
import { roads } from "./road-strips.js";
import { footways } from "./footways.js";
import { plantTrees } from "./tree-register.js";
import { catenaryData } from "./catenary.worker.js";
import { signalTiles } from "./signal-sites.js";
import { stationTracks } from "./station.js";
import { roofCell } from "./domain/roof-grid.js";
import { stationTile, localTile, tileKey, tileSize as size } from "./domain/grid.js";
import { roadWidths } from "./domain/street-strips.js";
import { forEachFootway } from "./domain/footway.js";
import { kit, footprints, packKit } from "./domain/street-kit.js";
import { sampleTile } from "./surface.js";

const json = (path) => JSON.parse(read("public/" + path));
const crossings = json("crossings.json"),
  canopies = json("canopies.json"),
  stops = json("stops.json"),
  islands = json("islands.json"),
  treeCounts = json("trees/index.json");
const reach = footprints.map(([a, b]) => Math.hypot(a, b));

// Squares with their own handmade furniture, in world metres.
const reserved = [
  [55, 300, 235, 416], // Rautatientori forecourt, kiosk and escalators
  [735, 680, 935, 805], // Kauppatori stalls
];
const hash = (x, z, n = 0) => {
  const s = Math.sin(x * 12.9898 + z * 78.233 + n * 37.719) * 43758.5453;
  return s - Math.floor(s);
};

// A point set in 16 m cells.
function buckets() {
  const map = new Map();
  const id = (i, j) => i + 256 * j;
  return {
    add(x, z, r = 0) {
      const k = id(Math.floor(x / 16), Math.floor(z / 16));
      if (!map.has(k)) map.set(k, []);
      map.get(k).push([x, z, r]);
    },
    near(x, z, gap) {
      const a = Math.floor(x / 16), b = Math.floor(z / 16);
      for (let i = a - 1; i <= a + 1; i++)
        for (let j = b - 1; j <= b + 1; j++)
          for (const [u, v, r] of map.get(id(i, j)) ?? [])
            if (Math.hypot(u - x, v - z) < gap + r) return true;
      return false;
    },
  };
}
const toSegment = (x, z, { x: a, z: b, dx, dz, d }) => {
  const t = Math.max(0, Math.min(d, (x - a) * dx + (z - b) * dz));
  return Math.hypot(x - a - t * dx, z - b - t * dz);
};
function lines(layer, accept) {
  const out = [];
  for (let i = 0; i < (layer?.length ?? 0); i++) {
    const f = layer.feature(i), p = f.properties;
    if (f.type !== 2 || p.brunnel || !accept(p)) continue;
    const k = size / f.extent;
    for (const ring of f.loadGeometry())
      for (let j = 1; j < ring.length; j++) {
        const x = ring[j - 1].x * k, z = ring[j - 1].y * k;
        const u = ring[j].x * k - x, v = ring[j].y * k - z, d = Math.hypot(u, v);
        if (d > 0.1) out.push({ x, z, dx: u / d, dz: v / d, d, p, half: roadWidths[p.class] / 2 });
      }
  }
  return out;
}

const names = [], nameIds = new Map();
function nameId(fi, sv) {
  const text = fi + "|" + (sv && sv !== fi ? sv : "");
  if (!nameIds.has(text)) {
    nameIds.set(text, names.length);
    names.push(text);
  }
  return nameIds.get(text);
}

export function furnish(key) {
  const layers = new VectorTile(new PbfReader(read(`public/tiles/${key}.pbf`))).layers;
  const props = json(`props/${key}.json`);
  const [col, row] = localTile(key), ox = col * size, oz = row * size;
  const flat = sampleTile(0, 0, () => 0);
  let mask;
  try { mask = read(`public/city/${key}.mask`); } catch { /* outside the survey */ }
  const { heights } = extrude(layers.building, key, flat, mask, canopies[key], props.finishes, props.ridges);
  const tracks = key === stationTile ? stationTracks(layers.transportation, size) : null;
  const { road, occupied, curb } = roads(layers.transportation, props.lamps, key, tracks);
  const register = treeCounts[key] && new DataView(new Uint8Array(read(`public/trees/${key}.bin`)).buffer);
  const trees = plantTrees(register, props.grove, heights, undefined, occupied, props.yards);
  const wires = catenaryData(road, flat, heights, curb);
  const streets = lines(layers.transportation, (p) => roadWidths[p.class]);

  // Everything already standing, with the room it needs around it.
  const standing = buckets(), quiet = buckets(), zebra = crossings[key] ?? [];
  for (let i = 0; i < curb.length; i += 3) standing.add(curb[i], curb[i + 1], 0.35);
  for (let i = 0; i < trees.length; i += 5) standing.add(trees[i], trees[i + 1], 0.55);
  for (let i = 0; i < wires.length; i += 8)
    if (wires[i + 7] === 1) standing.add(wires[i], wires[i + 2], 0.4);
  for (const { x, z } of signalTiles.get(key) ?? []) standing.add(x - ox, z - oz, 1.6);
  for (const [x, z, , , , , , sx, sz] of stops) {
    if (Math.abs(x - ox - size / 2) > size || Math.abs(z - oz - size / 2) > size) continue;
    quiet.add(x - ox, z - oz, 5);
    if (sx != null) quiet.add(sx - ox, sz - oz, 6);
  }
  const lanes = [];
  forEachFootway(footways(layers.transportation, key, heights), (x, z, u, v) => {
    const d = Math.hypot(u - x, v - z);
    lanes.push({ x, z, dx: (u - x) / d, dz: (v - z) / d, d });
  });
  const water = [];
  for (let i = 0; i < (layers.water?.length ?? 0); i++) {
    const f = layers.water.feature(i), k = size / f.extent;
    for (const ring of f.loadGeometry()) water.push(ring.map((p) => [p.x * k, p.y * k]));
  }
  const inside = (ring, x, z) => {
    let odd = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++)
      if (ring[i][1] > z !== ring[j][1] > z &&
          x < ((ring[j][0] - ring[i][0]) * (z - ring[i][1])) / (ring[j][1] - ring[i][1]) + ring[i][0])
        odd = !odd;
    return odd;
  };
  const wet = (x, z) => water.reduce((odd, ring) => odd !== inside(ring, x, z), false);
  const roof = (x, z) => x < 0 || z < 0 || x >= size || z >= size || heights[roofCell(x, z)] > 0;

  const placed = [];
  const taken = buckets();
  // Test the footprint outline, then the clear passage behind it.
  function fits(kind, x, z, c, s, clear = 1.9) {
    if (x < 3 || z < 3 || x > size - 3 || z > size - 3) return false;
    const [hx, hz] = footprints[kind], r = reach[kind];
    if (standing.near(x, z, r + 0.35) || quiet.near(x, z, r) || taken.near(x, z, r + 0.3)) return false;
    const wx = x + ox, wz = z + oz;
    if (reserved.some(([a, b, u, v]) => wx > a && wx < u && wz > b && wz < v)) return false;
    if (islands.some((ring) => Math.abs(ring[0][0] - wx) < 200 && Math.abs(ring[0][1] - wz) < 200 &&
        [-r, 0, r].some((a) => [-r, 0, r].some((b) => inside(ring, wx + a, wz + b))))) return false;
    for (const a of [-1, 0, 1])
      for (const b of [-1, 0, 1]) {
        const u = x + a * hx * c - b * hz * s, v = z + a * hx * s + b * hz * c;
        if (occupied(u, v, 0.22) || roof(u, v) || wet(u, v)) return false;
        const p = x + a * hx * c - b * (hz + clear) * s, q = z + a * hx * s + b * (hz + clear) * c;
        if (roof(p, q)) return false;
      }
    if (lanes.some((lane) => toSegment(x, z, lane) < Math.min(r, hz + 0.25) + 0.62)) return false;
    return true;
  }
  function put(kind, x, z, yaw, variant = 0) {
    placed.push({ x, z, yaw, kind, variant });
    taken.add(x, z, reach[kind]);
  }
  // Keep a set together or leave the space empty.
  function group(x, z, c, s, rows, clear) {
    const world = rows.map(([kind, u, v, turn = 0, variant = 0]) =>
      [kind, x + u * c - v * s, z + u * s + v * c, turn, variant]);
    for (const [kind, u, v, turn] of world) {
      const a = Math.atan2(s, c) + turn;
      if (!fits(kind, u, v, Math.cos(a), Math.sin(a), clear)) return false;
    }
    for (const [kind, u, v, turn, variant] of world) put(kind, u, v, Math.atan2(s, c) + turn, variant);
    return true;
  }

  // Name posts first, on the corners of mapped junctions.
  const named = lines(layers.transportation_name, (p) => p["name:fi"] || p.name);
  const corners = buckets();
  for (let i = 0; i < named.length; i++)
    for (let j = i + 1; j < named.length; j++) {
      const a = named[i], b = named[j];
      const fa = a.p["name:fi"] || a.p.name, fb = b.p["name:fi"] || b.p.name;
      if (fa === fb || !a.half || !b.half || a.half < 3 || b.half < 3) continue;
      const cross = a.dx * b.dz - a.dz * b.dx;
      if (Math.abs(cross) < 0.5) continue;
      const t = ((b.x - a.x) * b.dz - (b.z - a.z) * b.dx) / cross,
        q = ((b.x - a.x) * a.dz - (b.z - a.z) * a.dx) / cross;
      if (t < -4 || t > a.d + 4 || q < -4 || q > b.d + 4) continue;
      const x = a.x + t * a.dx, z = a.z + t * a.dz;
      if (corners.near(x, z, 20)) continue;
      let count = 0;
      for (const [m, n] of [[1, 1], [-1, -1], [1, -1], [-1, 1]]) {
        // Stand clear of both kerbs, whatever the angle between the roads.
        const da = b.half + 1.15, db = a.half + 1.15;
        const k = 1 / Math.abs(cross);
        const u = x + (m * da * k) * a.dx + (n * db * k) * b.dx,
          v = z + (m * da * k) * a.dz + (n * db * k) * b.dz;
        if (!fits(kit.nameplate, u, v, 1, 0, 0.3)) continue;
        const text = (s) => nameId(s.p["name:fi"] || s.p.name, s.p["name:sv"]);
        // Each blade lies along the street it names.
        put(kit.nameplate, u, v, Math.atan2(a.dz, a.dx), text(a));
        placed.push({ x: u, z: v, yaw: Math.atan2(b.dz, b.dx), kind: kit.nameplate, variant: text(b) | 0x8000 });
        if (++count === (Math.hypot(x + ox - 420, z + oz - 640) < 1500 ? 2 : 1)) break;
      }
      if (count) corners.add(x, z);
    }

  // Then the kerb line of each street, in one rhythm of slots.
  for (const s of streets) {
    if (s.half < 3.5) continue;
    const centre = Math.hypot(s.x + ox - 420, s.z + oz - 640);
    for (const side of [-1, 1]) {
      const nx = -s.dz * side, nz = s.dx * side;
      const c = nz, sn = -nx;
      const taste = hash(Math.round((s.dx * s.z - s.dz * s.x) / 40), side, 5);
      for (let t = 4 + 5 * hash(s.x, s.z, side); t < s.d - 3; t += 7.5) {
        const cx = s.x + t * s.dx, cz = s.z + t * s.dz;
        const at = (d) => [cx + (s.half + d) * nx, cz + (s.half + d) * nz];
        const dice = hash(cx, cz, side), look = Math.floor(hash(cx, cz, side + 9) * 16);
        if (zebra.some(([x, z]) => {
          const along = (x - cx) * s.dx + (z - cz) * s.dz;
          return Math.abs(along) < 6.5 && Math.hypot(x - cx, z - cz) < s.half + 7;
        })) continue;
        const [px, pz] = at(1);
        if (streets.some((o) => Math.abs(o.dx * s.dz - o.dz * s.dx) > 0.35 && toSegment(px, pz, o) < o.half + 5)) continue;
        let room = 0;
        for (; room < 14; room += 0.5) {
          const [x, z] = at(0.6 + room);
          if (roof(x, z) || wet(x, z) || occupied(x, z, 0.1)) break;
        }
        // Walls within reach mean a city street. Elsewhere stay sparse.
        const built = [6, 9, 12, 15].some((d) => roof(...at(d)));
        if (dice > (built ? (centre < 1900 ? 0.8 : 0.4) : 0.1)) continue;
        const pick = (dice * 97.3) % 1;
        const [x, z] = at(0);
        const plan = (rows, clear) => group(x, z, c, sn, rows, clear);
        if (built && room > 6.4 && centre < 1900 && pick < 0.5 &&
            plan([[kit.terrace, 0, 3.1, 0, look], [kit.terrace, 2.95, 3.1, 0, look], [kit.planter, -2.35, 3.1, Math.PI / 2, look]], 2.2)) continue;
        if (room > 4.6 && pick > 0.92 && plan([[kit.column, 0, 1.35, 0, look]])) continue;
        if (room > 3.3 && pick < 0.3 + 0.25 * taste &&
            plan([[kit.rack, -1.2, 1.25, 0, look], [kit.rack, 1.2, 1.25, 0, look ^ 5]], 1.6)) continue;
        if (room > 3 && pick < 0.62 &&
            plan([[kit.bench, 0, 0.95, 0, look], [kit.bin, 1.5, 0.85, 0, look], [kit.planter, -2.05, 0.9, 0, look]], 1.6)) continue;
        if (room > 2.6 && pick < 0.75 && plan([[kit.planter, -1, 0.8, 0, look], [kit.planter, 1, 0.8, 0, look ^ 5]], 1.5)) continue;
        if (room > 2.4 && pick < 0.86 && plan([[kit.cabinet, 0, 0.62, 0, look]], 1.6)) continue;
        if (room > 2 && pick < 0.95 &&
            plan([-2.4, -0.8, 0.8, 2.4].map((u) => [kit.bollard, u, 0.45]), 1.2)) continue;
        if (room > 1.8) plan([[kit.bin, 0, 0.6, 0, look]], 1.2);
      }
    }
  }
  // Seats facing the wider promenades and park paths.
  const paths = lines(layers.transportation, (p) =>
    p.class === "path" && ["pedestrian", "footway"].includes(p.subclass));
  for (const s of paths) {
    if (s.d < 14) continue;
    const wide = s.p.subclass === "pedestrian";
    for (let t = 7; t < s.d - 5; t += wide ? 13 : 24) {
      const side = hash(s.x, s.z, Math.round(t)) < 0.5 ? -1 : 1;
      const nx = -s.dz * side, nz = s.dx * side, d = wide ? 2.6 : 2.05;
      // The seat looks back at the path.
      const c = -nz, sn = nx, look = Math.floor(hash(s.x + t, s.z, 3) * 16);
      const x = s.x + t * s.dx + d * nx, z = s.z + t * s.dz + d * nz;
      if (zebra.some(([u, v]) => Math.hypot(u - x, v - z) < 9)) continue;
      // Pavement cafes on the pedestrian streets and the Esplanadi.
      if (wide && Math.hypot(x + ox - 420, z + oz - 740) < 1300 && hash(x, z, 6) < 0.4 &&
          group(s.x + t * s.dx + 3.1 * nx, s.z + t * s.dz + 3.1 * nz, c, sn, [[kit.terrace, -1.5, 0, 0, look], [kit.terrace, 1.5, 0, 0, look]], 0.6)) continue;
      if (hash(x, z, 1) < (Math.hypot(x + ox - 420, z + oz - 640) < 1900 ? 0.6 : 0.17))
        group(x, z, c, sn, [[kit.bench, 0, 0, 0, look], ...(look % 3 ? [[kit.bin, 1.5, -0.05, 0, look]] : [])], 0.5);
    }
  }
  return placed;
}

if (process.argv[1]?.endsWith("bake-street-kit.js")) {
  const tiles = [];
  const total = new Array(footprints.length).fill(0);
  for (const file of readdirSync("public/tiles").sort()) {
    const key = file.slice(0, -4);
    const rows = furnish(key);
    for (const { kind } of rows) total[kind]++;
    if (rows.length) tiles.push([key, rows]);
  }
  const bytes = packKit(names, tiles);
  writeFileSync("public/street-kit.bin", bytes);
  console.log("Street kit", tiles.length, "tiles", bytes.length, "bytes", names.length, "names",
    Object.fromEntries(Object.entries(kit).map(([k, i]) => [k, total[i]])));
}
