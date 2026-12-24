// Furnish the pavements from the mapped streets. Every position is worked out
// from data the city already uses: carriageways, tracks, crossings, roofs,
// lamps, trees, walking lanes, stops and islands. Street names are the mapped
// Finnish and Swedish ones. What stands where is illustrative.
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

  // Then the kerb line of each street, in one rhythm of slots.
  for (const s of streets) {
    if (s.half < 3.5) continue;
    const centre = Math.hypot(s.x + ox - 420, s.z + oz - 640);
    const busy = centre < 1000;
    for (const side of [-1, 1]) {
      const nx = -s.dz * side, nz = s.dx * side;
      const c = nz, sn = -nx;
      const taste = hash(Math.round((s.dx * s.z - s.dz * s.x) / 40), side, 5);
      for (let t = 4 + 5 * hash(s.x, s.z, side); t < s.d - 3; t += busy ? 5.2 : 7.5) {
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
        if (dice > (built ? (busy ? 0.97 : centre < 1900 ? 0.8 : 0.4) : 0.1)) continue;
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
      if (zebra.some(([u, v]) => Math.hypot(u - x, v - z) < 9) || !edge(x, z)) continue;
      // Pavement cafes on the pedestrian streets and the Esplanadi.
      if (wide && Math.hypot(x + ox - 420, z + oz - 740) < 1300 && hash(x, z, 6) < 0.4 &&
          group(s.x + t * s.dx + 3.1 * nx, s.z + t * s.dz + 3.1 * nz, c, sn, [[kit.terrace, -1.5, 0, 0, look], [kit.terrace, 1.5, 0, 0, look]], 0.6)) continue;
      if (hash(x, z, 1) < (Math.hypot(x + ox - 420, z + oz - 640) < 1900 ? 0.6 : 0.17))
        group(x, z, c, sn, [[kit.bench, 0, 0, 0, look], ...(look % 3 ? [[kit.bin, 1.5, -0.05, 0, look]] : [])], 0.5);
    }
  }
  // Squares, quays and forecourts in the centre: seats, planters and racks
  // along their edges. The open middle stays open.
  const groups = buckets();
  // Courtyards are seen by nobody. Every direction meets a wall there.
  const enclosed = (x, z) => {
    for (let a = 0; a < 12; a++) {
      const u = Math.cos((a * Math.PI) / 6), v = Math.sin((a * Math.PI) / 6);
      let d = 4;
      while (d < 44 && !roof(x + d * u, z + d * v)) d += 2;
      if (d >= 44) return false;
    }
    return true;
  };
  for (let j = 6; j < size - 6; j += 4)
    for (let i = 6; i < size - 6; i += 4) {
      const x = i + 2.6 * (hash(i, j, 11) - 0.5), z = j + 2.6 * (hash(i, j, 12) - 0.5);
      if (Math.hypot(x + ox - 420, z + oz - 640) > 1000 || hash(i, j, 13) > 0.8) continue;
      if (roof(x, z) || wet(x, z) || occupied(x, z, 0.5) || groups.near(x, z, 9) || within(lawns, x, z)) continue;
      if (zebra.some(([u, v]) => Math.hypot(u - x, v - z) < 10)) continue;
      const look = Math.floor(hash(i, j, 14) * 16), pick = hash(i, j, 15);
      // Nobody sits on a strip between two carriageways.
      const strip = [0, 1, 2, 3].some((a) => {
        const u = Math.cos((a * Math.PI) / 4), v = Math.sin((a * Math.PI) / 4);
        const meets = (k) => [3, 4.5, 6].some((d) => occupied(x + k * d * u, z + k * d * v, 0.3));
        return meets(1) && meets(-1);
      });
      if (strip) continue;
      const facing = !enclosed(x, z) && edge(x, z, 4.2);
      if (!facing) continue;
      // Yards and quays nobody walks across stay clear.
      const park = within(parks, x, z), reachable = park ? 9 : 14;
      if (!lanes.some((lane) => toSegment(x, z, lane) < reachable)) continue;
      const wall = [0, 1, 2, 3, 4, 5, 6, 7].some((a) =>
        roof(x + 7 * Math.cos((a * Math.PI) / 4), z + 7 * Math.sin((a * Math.PI) / 4)));
      // The sitter looks along +Z.
      const c = facing[1], sn = -facing[0];
      const sets = [
        [[kit.bench, 0, 0, 0, look], [kit.bin, 1.5, 0, 0, look], [kit.planter, -2.05, 0, 0, look]],
        [[kit.rack, -2.45, 0, 0, look], [kit.rack, 0, 0, 0, look ^ 5], [kit.rack, 2.45, 0, 0, look ^ 3]],
        [[kit.terrace, -1.4, 0, 0, look], [kit.terrace, 1.4, 0, 0, look], [kit.planter, 3.2, 0, Math.PI / 2, look], [kit.planter, -3.2, 0, Math.PI / 2, look]],
        [[kit.bench, -1.6, 0, 0, look], [kit.bench, 1.6, 0, 0, look], [kit.planter, 0, 0, Math.PI / 2, look]],
        [[kit.planter, -0.95, 0, 0, look], [kit.planter, 0.95, 0, 0, look]],
      ];
      const first = park ? (pick < 0.5 ? 0 : 3) : pick < 0.25 ? 0 : pick < 0.45 ? 1 : pick < 0.65 ? (wall ? 2 : 3) : pick < 0.85 ? 3 : 4;
      if (group(x, z, c, sn, sets[first], passage) || group(x, z, c, sn, sets[0], passage)) groups.add(x, z);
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
