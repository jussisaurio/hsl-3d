// Furnish the pavements from the mapped streets. Every position is worked out
// from data the city already uses: carriageways, tracks, crossings, roofs,
// lamps, trees, walking lanes, stops and islands. Street names are the mapped
// Finnish and Swedish ones, and bins, bicycle racks and bollards stand where
// the map has them. The few benches, tables, cabinets and columns are illustrative.
import { readFileSync as read, readdirSync, writeFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "./buildings.js";
import { tileProps } from "./tile-props.js";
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
import { entryDistance, forecourtRoutes } from "./domain/station-entrances.js";
import { kiosk } from "./domain/survey-landmarks.js";
import { walkingProfile } from "./domain/street.js";
import { kit, footprints, passage, packKit } from "./domain/street-kit.js";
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
  [100, 285, 172, 343], // the station's platform hall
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
    // Members in the 48 m block around a point.
    count(x, z) {
      let n = 0;
      const a = Math.floor(x / 16), b = Math.floor(z / 16);
      for (let i = a - 1; i <= a + 1; i++)
        for (let j = b - 1; j <= b + 1; j++) n += map.get(id(i, j))?.length ?? 0;
      return n;
    },
  };
}
// Remember each ring's extent. Most questions are about points far outside.
function bounded(ring) {
  const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]);
  ring.box = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
  return ring;
}
const toSegment = (x, z, { x: a, z: b, dx, dz, d }) => {
  const t = Math.max(0, Math.min(d, (x - a) * dx + (z - b) * dz));
  return Math.hypot(x - a - t * dx, z - b - t * dz);
};
function lines(layer, accept, buried = false) {
  const out = [];
  for (let i = 0; i < (layer?.length ?? 0); i++) {
    const f = layer.feature(i), p = f.properties;
    if (f.type !== 2 || (p.brunnel && !buried) || !accept(p)) continue;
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
  const props = tileProps(key);
  const [col, row] = localTile(key), ox = col * size, oz = row * size;
  const flat = sampleTile(0, 0, () => 0);
  let mask;
  try { mask = read(`public/city/${key}.mask`); } catch { /* outside the survey */ }
  const { heights } = extrude(layers.building, key, flat, mask, canopies[key], props.finishes, props.ridges, props.roofs, { x: 0, z: 0, tops: props.heights });
  const tracks = key === stationTile ? stationTracks(layers.transportation, size) : null;
  const { road, occupied, curb } = roads(layers.transportation, props.lamps, key, tracks);
  const register = treeCounts[key] && new DataView(new Uint8Array(read(`public/trees/${key}.bin`)).buffer);
  const trees = plantTrees(register, props.grove, heights, undefined, occupied, props.yards);
  const wires = catenaryData(road, flat, heights, curb);
  const streets = lines(layers.transportation, (p) => roadWidths[p.class]);
  const service = lines(layers.transportation, (p) => p.class === "service", true);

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
  // Half the width the walkers of a lane spread over, and their shoulders.
  const lane = (x, z, u, v, density) => {
    const d = Math.hypot(u - x, v - z);
    if (d) lanes.push({ x, z, dx: (u - x) / d, dz: (v - z) / d, d,
      room: (density > 2 ? 1.27 : 0.43) + walkingProfile.radius + 0.04 });
  };
  forEachFootway(footways(layers.transportation, key, heights), lane);
  if (key === stationTile)
    for (const { via } of forecourtRoutes)
      for (let i = 1; i < via.length; i++) lane(...via[i - 1], ...via[i], 3);
  // Parks hold paths and gravel too. Lawns and beds inside them do not.
  const parks = [], lawns = [], beds = [];
  for (let i = 0; i < (layers.landcover?.length ?? 0); i++) {
    const f = layers.landcover.feature(i), k = size / f.extent;
    const { subclass } = f.properties;
    (subclass === "park" ? parks : subclass === "flowerbed" ? beds : lawns)
      .push(f.loadGeometry().map((ring) => bounded(ring.map((p) => [p.x * k, p.y * k]))));
  }
  const water = [];
  for (let i = 0; i < (layers.water?.length ?? 0); i++) {
    const f = layers.water.feature(i), k = size / f.extent;
    for (const ring of f.loadGeometry()) water.push(bounded(ring.map((p) => [p.x * k, p.y * k])));
  }
  const inside = (ring, x, z) => {
    if (ring.box && (x < ring.box[0] || z < ring.box[1] || x > ring.box[2] || z > ring.box[3])) return false;
    let odd = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++)
      if (ring[i][1] > z !== ring[j][1] > z &&
          x < ((ring[j][0] - ring[i][0]) * (z - ring[i][1])) / (ring[j][1] - ring[i][1]) + ring[i][0])
        odd = !odd;
    return odd;
  };
  const wet = (x, z) => water.reduce((odd, ring) => odd !== inside(ring, x, z), false);
  const within = (areas, x, z) => areas.some((rings) =>
    x > rings[0].box[0] && z > rings[0].box[1] && x < rings[0].box[2] && z < rings[0].box[3] &&
    rings.reduce((odd, ring) => odd !== inside(ring, x, z), false));
  const roof = (x, z) => x < 0 || z < 0 || x >= size || z >= size || heights[roofCell(x, z)] > 0;

  // What a seat can belong to: a kerb, wall, tree row, waterside, lawn or a
  // path through a park. A walking line over open asphalt is not an edge.
  // Returns the direction a sitter there would look.
  function edge(x, z, reach = 3.6) {
    const lawn = within(lawns, x, z), away = (a, b) => roof(a, b) ||
      // A service lane over a yard or quay has no kerb.
      (occupied(a, b, 0.1) && !service.some((s) => toSegment(a, b, s) < s.half + 0.4));
    const toward = (a, b) => wet(a, b) || within(lawns, a, b) !== lawn;
    // Average the directions that hit, so the seat lines up with the edge.
    const scan = (d, test) => {
      let u = 0, v = 0;
      for (let i = 0; i < 24; i++) {
        const c = Math.cos((i * Math.PI) / 12), s = Math.sin((i * Math.PI) / 12);
        if (test(x + d * c, z + d * s)) { u += c; v += s; }
      }
      const k = Math.hypot(u, v);
      return k > 0.5 && [u / k, v / k];
    };
    for (let d = 0.6; d <= reach; d += 0.6) {
      const wall = scan(d, away);
      if (wall) {
        let [u, v] = scan(d + 1.2, away) || wall;
        // Then square it to the street, if there is one in that direction.
        for (const s of streets) {
          const k = u * s.dz - v * s.dx;
          if (Math.abs(k) > 0.92 && toSegment(x, z, s) < s.half + reach + 1) { u = Math.sign(k) * s.dz; v = -Math.sign(k) * s.dx; break; }
        }
        return [-u, -v];
      }
      const view = scan(d, toward);
      if (view) return scan(d + 1.2, toward) || view;
    }
    const row = [];
    for (let i = 0; i < trees.length; i += 5) {
      const d = Math.hypot(trees[i] - x, trees[i + 1] - z);
      if (d < 14) row.push([d, trees[i], trees[i + 1]]);
    }
    row.sort((a, b) => a[0] - b[0]);
    if (row.length > 1 && row[0][0] < reach + 0.4) {
      // Parallel to the row, looking away from it.
      const [[, a, b], [, u, v]] = row, d = Math.hypot(u - a, v - b) || 1;
      const nx = (v - b) / d, nz = (a - u) / d, side = Math.sign((x - a) * nx + (z - b) * nz) || 1;
      return [side * nx, side * nz];
    }
    if (!within(parks, x, z)) return null;
    for (const lane of lanes) {
      if (toSegment(x, z, lane) > reach) continue;
      const side = Math.sign((x - lane.x) * lane.dz - (z - lane.z) * lane.dx) || 1;
      return [-side * lane.dz, side * lane.dx];
    }
    return null;
  }

  const placed = [];
  const taken = buckets();
  // How far a piece reaches across a walker passing in direction (dx, dz).
  const breadth = (kind, c, s, { dx, dz }) => footprints[kind][0] * Math.abs(dx * s - dz * c) +
    footprints[kind][1] * Math.abs(dx * c + dz * s);
  const blocks = (x, z) => taken.near(x, z, 0.9) && placed.some((p) => {
    const u = x - p.x, v = z - p.z, c = Math.cos(p.yaw), s = Math.sin(p.yaw);
    return Math.abs(u * c + v * s) < footprints[p.kind][0] && Math.abs(v * c - u * s) < footprints[p.kind][1];
  });
  // Test the footprint outline, then the clear passage behind it.
  function fits(kind, x, z, c, s, clear = 1.9) {
    if (kind !== kit.nameplate) clear = Math.max(clear, passage);
    if (x < 3 || z < 3 || x > size - 3 || z > size - 3) return false;
    const [hx, hz] = footprints[kind], r = reach[kind];
    if (standing.near(x, z, r + 0.35) || quiet.near(x, z, r) || taken.near(x, z, r + 0.3)) return false;
    const wx = x + ox, wz = z + oz;
    if (entryDistance(wx, wz) < r + 1.8 || Math.hypot(wx - kiosk.x, wz - kiosk.z) < r + 11) return false;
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
    // Neighbours in front and behind leave the same width as a wall does.
    for (const side of [-1, 1])
      for (let d = 0.3; d < passage; d += 0.4)
        for (const a of [-hx, 0, hx])
          if (blocks(x + a * c - side * (hz + d) * s, z + a * s + side * (hz + d) * c)) return false;
    if (kind !== kit.nameplate && zebra.some(([u, v]) => Math.hypot(u - x, v - z) < 6.5)) return false;
    if (within(beds, x, z)) return false;
    if ([kit.terrace, kit.rack, kit.cabinet, kit.column].includes(kind) && within(lawns, x, z)) return false;
    if (lanes.some((lane) => {
      // Past the end of a lane its walkers turn, so allow for any direction.
      const t = (x - lane.x) * lane.dx + (z - lane.z) * lane.dz;
      const width = t < 0 || t > lane.d ? r : breadth(kind, c, s, lane);
      return toSegment(x, z, lane) < width + lane.room;
    })) return false;
    return true;
  }
  function put(kind, x, z, yaw, variant = 0) {
    placed.push({ x, z, yaw, kind, variant });
    taken.add(x, z, reach[kind]);
  }
  // Keep a set together or leave the space empty.
  function group(x, z, c, s, rows, clear) {
    // Bounds the drawing work around any one camera.
    if (taken.count(x, z) > 30) return false;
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

  // Bins, bicycle racks and bollards stand where the map has them. The point is
  // often a metre off, so take the nearest spot that leaves the pavement free.
  const mapped = { waste_basket: kit.bin, bicycle_parking: kit.rack, bollard: kit.bollard };
  const eateries = [];
  for (let i = 0; i < (layers.poi?.length ?? 0); i++) {
    const f = layers.poi.feature(i), k = size / f.extent, { subclass } = f.properties;
    const [[{ x: px, y: py }]] = f.loadGeometry(), x = px * k, z = py * k;
    if (x < 0 || z < 0 || x >= size || z >= size) continue;
    if (["cafe", "restaurant", "bar", "pub", "biergarten"].includes(subclass)) eateries.push([x, z]);
    const kind = mapped[subclass];
    if (kind === undefined) continue;
    const look = Math.floor(hash(x, z, 9) * 16), [nx, nz] = kind !== kit.bollard && edge(x, z) || [0, 1];
    spots: for (let d = 0; d <= 3; d += 0.5)
      for (let n = d ? 12 : 1, j = 0; j < n; j++) {
        const u = x + d * Math.cos((2 * Math.PI * j) / n), v = z + d * Math.sin((2 * Math.PI * j) / n);
        if (group(u, v, nz, -nx, [[kind, 0, 0, 0, look]], kind === kit.bollard ? 1.2 : passage)) break spots;
      }
  }

  // Tables only outside a mapped cafe, restaurant or bar, along its wall. That
  // this one serves outdoors is illustrative. Tubs mark the ends of the terrace.
  for (const [x, z] of eateries) {
    if (Math.hypot(x + ox - 420, z + oz - 640) > 1900 || hash(x, z, 6) > 0.4) continue;
    const look = Math.floor(hash(x, z, 3) * 16);
    const tables = [[kit.terrace, -1.4, 0, 0, look], [kit.terrace, 1.4, 0, 0, look]];
    const tubs = [-3.2, 3.2].map((u) => [kit.planter, u, 0, Math.PI / 2, look]);
    spots: for (const set of [[...tables, ...tubs], tables])
      for (let d = 2; d <= 14; d += 1.5)
        for (let j = 0; j < 16; j++) {
          const u = x + d * Math.cos((Math.PI * j) / 8), v = z + d * Math.sin((Math.PI * j) / 8);
          // The way along the wall stays free.
          if (roof(u, v) || occupied(u, v, 1) || !fits(kit.terrace, u, v, 1, 0, passage)) continue;
          const facing = edge(u, v, 5.4);
          if (facing && [3.6, 4.4, 5.2].some((far) => roof(u - far * facing[0], v - far * facing[1])) && group(u, v, facing[1], -facing[0], set, 2.2)) break spots;
        }
  }

  // The map has no benches. A few stand alone where people do sit: beside
  // promenades and park paths, and on quays with the water in front.
  const benches = buckets();
  const seat = (x, z, c, sn, gap) => {
    if (benches.near(x, z, Math.min(gap, 16)) || (gap > 16 && benches.count(x, z))) return false;
    if (!group(x, z, c, sn, [[kit.bench, 0, 0, 0, Math.floor(hash(x, z, 4) * 16)]], passage)) return false;
    benches.add(x, z);
    return true;
  };
  const paths = lines(layers.transportation, (p) =>
    p.class === "path" && ["pedestrian", "footway"].includes(p.subclass));
  for (const s of paths) {
    if (s.d < 14) continue;
    const wide = s.p.subclass === "pedestrian";
    for (let t = 7; t < s.d - 5; t += wide ? 17 : 31) {
      const first = hash(s.x, s.z, Math.round(t)) < 0.5 ? -1 : 1;
      sides: for (const side of [first, -first]) {
        const nx = -s.dz * side, nz = s.dx * side;
        const at = (d) => [s.x + t * s.dx + d * nx, s.z + t * s.dz + d * nz];
        const grass = (d) => within(lawns, ...at(d));
        // Beside the lawn, not in the middle of a wide promenade.
        let rim = wide ? 2.6 : 2.05;
        if (wide && !grass(rim)) for (let d = rim; d <= 9; d += 0.3) if (grass(d + 0.9)) { rim = d; break; }
        for (const back of wide ? [0, 0.6, 1.2, 1.8] : [0]) {
          const [x, z] = at(rim - back);
          if (rim - back < 2 || zebra.some(([u, v]) => Math.hypot(u - x, v - z) < 9) || !edge(x, z)) continue;
          // Outside parks a path leads past front doors and garages.
          if (!within(parks, x, z)) continue;
          // The seat looks back at the path.
          if (seat(x, z, -nz, nx, wide ? 16 : 30)) break sides;
        }
        if (!wide) break;
      }
    }
  }
  for (let j = 6; j < size - 6; j += 4)
    for (let i = 6; i < size - 6; i += 4) {
      if (Math.hypot(i + ox - 420, j + oz - 640) > 1900 || roof(i, j) || wet(i, j) || occupied(i, j, 0.5)) continue;
      if (![0, 1, 2, 3, 4, 5, 6, 7].some((a) => wet(i + 5 * Math.cos((a * Math.PI) / 4), j + 5 * Math.sin((a * Math.PI) / 4)))) continue;
      const facing = edge(i, j, 4.2);
      if (!facing || !wet(i + 5 * facing[0], j + 5 * facing[1])) continue;
      if (lanes.some((lane) => toSegment(i, j, lane) < 14)) seat(i, j, facing[1], -facing[0], 30);
    }

  // A switch cabinet or a notice column beside the kerb, now and then.
  const columns = buckets();
  for (const s of streets) {
    if (s.half < 3.5) continue;
    for (const side of [-1, 1]) {
      const nx = -s.dz * side, nz = s.dx * side;
      for (let t = 4 + 5 * hash(s.x, s.z, side); t < s.d - 3; t += 7.5) {
        const x = s.x + t * s.dx + s.half * nx, z = s.z + t * s.dz + s.half * nz;
        const dice = hash(x, z, side), look = Math.floor(hash(x, z, side + 9) * 16);
        if (taken.near(x, z, 3.5)) continue;
        if (dice < 0.02) group(x, z, nz, -nx, [[kit.cabinet, 0, 0.62, 0, look]], 1.6);
        else if (dice > 0.98 && !columns.count(x, z) && Math.hypot(x + ox - 420, z + oz - 640) < 1900 &&
          group(x, z, nz, -nx, [[kit.column, 0, 1.35, 0, look]], 2.6)) columns.add(x, z);
      }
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
    Object.fromEntries(Object.entries(kit).filter(([, i]) => total[i]).map(([k, i]) => [k, total[i]])));
}
