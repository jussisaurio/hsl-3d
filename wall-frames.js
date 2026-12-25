import { layoutWall, recordFloats, recordTexels, styles } from "./wall-layout.js";
import { houseColor, houseStyle, kindDress, paintsOf, quarterStyle, weathered } from "./wall-dress.js";
import { tileSize } from "./domain/grid.js";
import { uses } from "./building-kind.js";
import { outlook } from "./building-register.js";
import { plainWall } from "./domain/monuments.js";
import { coloursOf } from "./survey-paint.js";

// Split a surveyed building sheet into whole walls. Each wall gets one
// record that the facade shader lays its architecture out on.
const weld = 50;

export function hash(x, z) {
  const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

// Whether a height is at the foot of the houses there. The ground slopes, so
// the lowest survey point close by counts, unless a block around has only
// roofs: then all of them lie far above the lowest point of the next ones.
function footing(v) {
  const low = new Map(), key = (x, z) => x * 65536 + z, cell = (x) => Math.floor(x / 16);
  for (let i = 0; i < v.length; i += 5) {
    const at = key(cell(v[i]), cell(v[i + 2]));
    if (!(low.get(at) <= v[i + 1])) low.set(at, v[i + 1]);
  }
  return (x, y, z) => {
    if (y > low.get(key(cell(x), cell(z))) + 3) return false;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++)
      if (y > (low.get(key(cell(x) + a, cell(z) + b)) ?? Infinity) + 12) return false;
    return true;
  };
}

function triangles({ vertices: v, indices }, kindAt) {
  const count = indices.length / 3, spires = new Uint8Array(count), grounded = footing(v), lean = new Uint8Array(count);
  const normal = new Float32Array(count * 3), area = new Float32Array(count), steep = [];
  for (let i = 0; i < count; i++) {
    const a = indices[i * 3] * 5, b = indices[i * 3 + 1] * 5, c = indices[i * 3 + 2] * 5;
    const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2];
    const wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2];
    const x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx;
    const l = Math.hypot(x, y, z);
    area[i] = l / 2;
    if (l > 1e-7) normal.set([x / l, y / l, z / l], i * 3);
    else normal[i * 3 + 1] = 1;
    // A tall, thin triangle that leans fills a crack between two fronts, and
    // no roof this steep comes down to the pavement: the survey closed a
    // corner with it. Their own lean says nothing. They follow the wall they
    // touch, or stand as a plain piece of wall.
    const foot = Math.min(v[a + 1], v[b + 1], v[c + 1]), rise = Math.max(v[a + 1], v[b + 1], v[c + 1]) - foot;
    const longest = Math.max(Math.hypot(ux, uy, uz), Math.hypot(wx, wy, wz), Math.hypot(ux - wx, uy - wy, uz - wz));
    const tilt = Math.abs(y) / l, level = Math.hypot(x, z);
    // On a church a steep facet belongs to a spire, or closes a crack, however broad.
    const church = kindAt && y > 0.1 * l && tilt < 0.6 && rise > 0.5 &&
      kindAt((v[a] + v[b] + v[c]) / 3, (v[a + 2] + v[b + 2] + v[c + 2]) / 3)?.use === uses.church;
    if (church) steep.push(i);
    if (church && rise > 4 && tilt >= 0.15 && tilt < 0.4 || rise > 5 && tilt >= 0.15 && (tilt < 0.5 && l < 3 * longest || tilt < 0.6 && grounded(v[a], foot, v[a + 2]))) {
      lean[i] = 1;
      normal.set([x / level, 0, z / level], i * 3);
    }
  }
  if (steep.length) markSpires(steep, v, indices, normal, area, lean, spires);
  return { count, normal, area, lean, spires };
}

// The facets of a spire hang together and look to every side, so that their
// horizontal directions cancel: to at most 0.22 of their area on the surveyed
// churches, where what closes a crack keeps 0.42 or more. The edge of a tile
// cuts a spire in two, and then only the directions along the cut count.
function markSpires(steep, v, indices, normal, area, lean, spires) {
  const parent = new Map(steep.map((i) => [i, i])), corners = new Map(), groups = new Map();
  const find = (i) => { while (parent.get(i) !== i) i = parent.get(i); return i; };
  const cut = (x) => Math.abs(x - Math.round(x / tileSize) * tileSize) < 0.05;
  for (const i of steep) for (let k = 0; k < 3; k++) {
    const o = indices[i * 3 + k] * 5, key = Math.round(v[o] * 4) + "," + Math.round(v[o + 1] * 4) + "," + Math.round(v[o + 2] * 4);
    if (corners.has(key)) parent.set(find(i), find(corners.get(key))); else corners.set(key, i);
  }
  for (const i of steep) {
    const root = find(i), x = normal[i * 3], z = normal[i * 3 + 2], w = area[i] / Math.hypot(x, z);
    if (!groups.has(root)) groups.set(root, { x: 0, z: 0, wide: 0, deep: 0, all: 0, facets: [], cutX: false, cutZ: false });
    const g = groups.get(root);
    g.x += x * w; g.z += z * w; g.wide += Math.abs(x) * w; g.deep += Math.abs(z) * w; g.all += area[i];
    g.facets.push(i);
    for (let k = 0; k < 3; k++) { const o = indices[i * 3 + k] * 5; g.cutX ||= cut(v[o]); g.cutZ ||= cut(v[o + 2]); }
  }
  for (const g of groups.values()) {
    const left = Math.hypot(g.cutX ? 0 : g.x, g.cutZ ? 0 : g.z), seen = Math.hypot(g.cutX ? 0 : g.wide, g.cutZ ? 0 : g.deep);
    if (g.facets.length > 3 && seen > 0.3 * g.all && left < 0.3 * g.all) for (const i of g.facets) { spires[i] = 1; lean[i] = 0; }
  }
}

// Numbers the places where corners meet, to a fiftieth of a metre.
function places({ vertices: v, indices }) {
  const points = new Map(), point = new Int32Array(indices.length);
  for (let i = 0; i < indices.length; i++) {
    const o = indices[i] * 5;
    const key = Math.round(v[o] * weld) + "," + Math.round(v[o + 1] * weld) + "," + Math.round(v[o + 2] * weld);
    let id = points.get(key);
    if (id === undefined) points.set(key, (id = points.size));
    point[i] = id;
  }
  return { point, count: points.size, edge(i, k) {
    const a = point[i * 3 + k], b = point[i * 3 + ((k + 1) % 3)];
    return a < b ? a * points.size + b : b * points.size + a;
  } };
}

// A corner of a house has its foot under its eaves. Where the survey cuts a
// corner, both can stand up to a few metres apart, joined by tall triangles
// that lean. Each of them passed for a front, with windows at a slant. Move
// such a foot under its eaves, for all that meets there, so nothing opens.
const cornerReach = 2.6, cornerRise = 5;
export function plumbCorners(mesh) {
  const { vertices: v, indices } = mesh, { point, count } = places(mesh), at = new Int32Array(count);
  for (let i = 0; i < indices.length; i++) at[point[i]] = indices[i] * 5;
  const plumb = new Uint8Array(count), pairs = [];
  for (let i = 0; i < indices.length; i += 3) {
    const corners = [0, 1, 2].map((k) => at[point[i + k]]), [a, b, c] = corners;
    const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2], wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2];
    const y = Math.abs(uz * wx - ux * wz), slope = y / Math.hypot(uy * wz - uz * wy, y, ux * wy - uy * wx);
    if (!(slope < 0.5)) continue;
    for (let k = 0; k < 3; k++) {
      let low = point[i + k], high = point[i + (k + 1) % 3];
      if (v[at[low] + 1] > v[at[high] + 1]) [low, high] = [high, low];
      const p = at[low], q = at[high], rise = v[q + 1] - v[p + 1], apart = Math.hypot(v[q] - v[p], v[q + 2] - v[p + 2]);
      if (apart < 0.35 && rise > 2.5) plumb[low] = plumb[high] = 1;
      else if (slope > 0.04 && rise > cornerRise && apart < cornerReach) pairs.push([apart, low, high]);
    }
  }
  const moved = new Map();
  for (const [, low, high] of pairs.sort((a, b) => a[0] - b[0])) if (!plumb[low] && !plumb[high]) {
    plumb[low] = plumb[high] = 1;
    moved.set(low, at[high]);
  }
  if (!moved.size) return mesh;
  const vertices = Float32Array.from(v), shifted = new Set();
  for (let i = 0; i < indices.length; i++) {
    const to = moved.get(point[i]);
    if (to === undefined) continue;
    vertices[indices[i] * 5] = v[to];
    vertices[indices[i] * 5 + 2] = v[to + 2];
    shifted.add(indices[i]);
  }
  return { ...mesh, vertices, shifted };
}

const tallRoof = 8;
// Where the survey cuts the corner of a house, the eaves run straight on and
// the foot comes to a point. That piece leans, so it passed for a roof and hung
// down the front as a slate blade. No roof ends in a point between two walls.
function closeCorners({ vertices: v, indices }, { count, normal, area, lean, spires }, edge) {
  const upright = (i) => area[i] > 0 && !spires[i] && Math.abs(normal[i * 3 + 1]) < 0.15;
  const height = (i, k) => v[indices[i * 3 + (k % 3)] * 5 + 1], open = [], walls = new Set();
  for (let i = 0; i < count; i++) {
    if (upright(i)) { for (let k = 0; k < 3; k++) walls.add(edge(i, k)); continue; }
    if (spires[i] || !area[i] || Math.abs(normal[i * 3 + 1]) > 0.76) continue;
    const tip = [0, 1, 2].reduce((a, k) => (height(i, k) < height(i, a) ? k : a), 0);
    const low = height(i, tip), next = height(i, tip + 1) - low, last = height(i, tip + 2) - low;
    // Between two walls a flatter piece can be a small roof, unless it falls
    // through several floors.
    if (Math.max(next, last) < tallRoof && Math.abs(normal[i * 3 + 1]) > 0.6) continue;
    if (Math.max(next, last) > 0.5 && Math.min(next, last) > 0.35 * Math.max(next, last)) open.push([i, edge(i, tip), edge(i, (tip + 2) % 3)]);
  }
  // Two pieces can close one corner, and the second one touches the first.
  for (let found = true; found;) {
    found = false;
    for (const [i, a, b] of open) if (!lean[i] && walls.has(a) && walls.has(b)) {
      const x = normal[i * 3], z = normal[i * 3 + 2], level = Math.hypot(x, z);
      normal.set([x / level, 0, z / level], i * 3);
      lean[i] = 1;
      for (let k = 0; k < 3; k++) walls.add(edge(i, k));
      found = true;
    }
  }
}

// Flood fill across shared edges, always comparing with the first normal,
// so a curved front becomes facets instead of one distorted plane.
export function segmentWalls(mesh, kindAt) {
  const { vertices: v, indices } = mesh;
  const faces = triangles(mesh, kindAt), { count, normal, area, lean, spires } = faces, { edge } = places(mesh);
  closeCorners(mesh, faces, edge);
  const edges = new Map(), upright = (i) => area[i] > 0 && !spires[i] && Math.abs(normal[i * 3 + 1]) < 0.15;
  for (let i = 0; i < count; i++) if (upright(i)) for (let k = 0; k < 3; k++) {
    const key = edge(i, k), list = edges.get(key);
    if (list) list.push(i); else edges.set(key, [i]);
  }
  const owner = new Int32Array(count).fill(-1), walls = [];
  const order = Array.from({ length: count }, (_, i) => i).filter(upright).sort((a, b) => lean[a] - lean[b] || area[b] - area[a]);
  for (const first of order) {
    if (owner[first] >= 0) continue;
    const id = walls.length, members = [first];
    const nx = normal[first * 3], nz = normal[first * 3 + 2], l = Math.hypot(nx, nz);
    const tx = -nz / l, tz = nx / l;
    owner[first] = id;
    const wall = { members, tx, tz, u0: Infinity, u1: -Infinity, y0: Infinity, y1: -Infinity, area: 0, lean: lean[first] === 1 };
    for (let m = 0; m < members.length; m++) {
      const i = members[m];
      wall.area += area[i];
      for (let k = 0; k < 3; k++) {
        const o = indices[i * 3 + k] * 5, u = v[o] * tx + v[o + 2] * tz;
        wall.u0 = Math.min(wall.u0, u); wall.u1 = Math.max(wall.u1, u);
        wall.y0 = Math.min(wall.y0, v[o + 1]); wall.y1 = Math.max(wall.y1, v[o + 1]);
        for (const j of edges.get(edge(i, k)))
          if (owner[j] < 0 && normal[j * 3] * nx + normal[j * 3 + 2] * nz > 0.985) {
            owner[j] = id;
            members.push(j);
          }
      }
    }
    const o = indices[first * 3] * 5, w = v[o] * nx / l + v[o + 2] * nz / l;
    // Start corner on the wall plane.
    wall.x = wall.u0 * tx + (w * nx) / l;
    wall.z = wall.u0 * tz + (w * nz) / l;
    walls.push(wall);
  }
  return { ...joinFronts(owner, walls), spires };
}

// The survey also cuts fronts where a corner of one triangle meets the middle
// of an edge, which the fill above cannot cross. Join walls that share a plane
// and stand on or in one another. Houses side by side only touch, and stay two.
function joinFronts(owner, walls) {
  const planes = new Map(), parent = walls.map((_, i) => i);
  const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  const depth = (w) => w.x * w.tz - w.z * w.tx;
  for (const [i, w] of walls.entries()) {
    const d = depth(w), slot = Math.round(d * 2);
    for (let k = slot - 1; k <= slot + 1; k++)
      for (const j of planes.get(k) ?? []) {
        const o = walls[find(j)];
        if (o.tx * w.tx + o.tz * w.tz < 0.9995 || Math.abs((w.x - o.x) * w.tz - (w.z - o.z) * w.tx) > 0.2) continue;
        const from = w.x * o.tx + w.z * o.tz, to = from + w.u1 - w.u0;
        const wide = Math.min(to, o.u1) - Math.max(from, o.u0);
        const tall = Math.min(w.y1, o.y1) - Math.max(w.y0, o.y0);
        if (wide < 1 || tall < -0.05 || find(i) === find(j)) continue;
        // The larger wall came first and keeps its plane.
        parent[i] = find(j);
        const shift = o.u0;
        o.u0 = Math.min(o.u0, from); o.u1 = Math.max(o.u1, to);
        o.y0 = Math.min(o.y0, w.y0); o.y1 = Math.max(o.y1, w.y1);
        o.x += (o.u0 - shift) * o.tx; o.z += (o.u0 - shift) * o.tz;
        o.area += w.area;
        for (const m of w.members) o.members.push(m);
        break;
      }
    if (parent[i] === i) planes.set(slot, [...(planes.get(slot) ?? []), i]);
  }
  const place = new Map(), kept = walls.filter((_, i) => parent[i] === i && place.set(i, place.size));
  for (let t = 0; t < owner.length; t++) if (owner[t] >= 0) owner[t] = place.get(find(owner[t]));
  return { owner, walls: kept };
}

export function wallLook(wall, { vertices: v, indices }, image) {
  const samples = [];
  if (image) for (const i of wall.members) {
    const a = indices[i * 3] * 5, b = indices[i * 3 + 1] * 5, c = indices[i * 3 + 2] * 5;
    if (v[a + 3] < -0.4) continue;
    for (const [r, s] of [[.33, .33], [.6, .2], [.2, .6], [.2, .2], [.45, .45], [.1, .45], [.45, .1]]) {
      const q = 1 - r - s;
      const x = Math.min(image.width - 1, Math.max(0, (v[a + 3] * q + v[b + 3] * r + v[c + 3] * s) * image.width | 0));
      const y = Math.min(image.height - 1, Math.max(0, (v[a + 4] * q + v[b + 4] * r + v[c + 4] * s) * image.height | 0));
      const o = (y * image.width + x) * 4;
      samples.push([image.data[o] / 255, image.data[o + 1] / 255, image.data[o + 2] / 255]);
    }
    if (samples.length > 400) break;
  }
  if (samples.length < 4) return null;
  const luma = (c) => c[0] * 0.26 + c[1] * 0.65 + c[2] * 0.09;
  samples.sort((a, b) => luma(a) - luma(b));
  const at = (p) => samples[Math.min(samples.length - 1, (samples.length * p) | 0)];
  // The brighter half is wall. Glass and shade are the darker end.
  const upper = samples.slice(samples.length * 0.55 | 0, Math.max(1, samples.length * 0.92 | 0) + 1);
  return lookOf([0, 1, 2].map((k) => upper.reduce((s, c) => s + c[k], 0) / upper.length));
}
function lookOf(mean) {
  const level = mean[0] * 0.26 + mean[1] * 0.65 + mean[2] * 0.09;
  // Shaded walls photograph blue. Only a bright blue one is glass.
  const blue = level > 0.34 ? (mean[2] - mean[0]) / level : 0;
  return { mean, level, blue };
}

// The register names the kind of house, and bake-house-paint.js has chosen its
// paint. For a wall without a mapped house the photograph chooses here.
function dress(wall, look, seed, house) {
  if (house?.kind?.one) return kindDress(house.kind);
  const width = wall.u1 - wall.u0, height = wall.y1 - wall.y0;
  const mean = look?.mean, level = Math.max(0.05, look?.level ?? 0.5);
  const warmth = mean ? (mean[0] - mean[2]) / level : 0.3;
  const pick = hash(seed * 57, 3);
  let style;
  if (house?.finish) {
    const old = quarterStyle(wall.x, wall.z, pick) <= styles.stucco;
    style = houseStyle(house.finish, wall.x, wall.z, height, pick, look && { glazed: look.blue > (old ? 0.21 : 0.13) });
    return { color: houseColor(house.finish, seed), style };
  }
  style = quarterStyle(wall.x, wall.z, pick);
  const old = style <= styles.stucco;
  // Sheds and pavilions carry no street architecture.
  if (height < 7.5) style = width < 15 && !old ? styles.timber : styles.stucco;
  else if (mean && warmth > 0.52 && level < 0.52) style = styles.brick;
  // Shade photographs blue. Old quarters have little curtain wall to find.
  else if (look?.blue > (old ? 0.21 : 0.13) && height > 9) style = width > 12 ? styles.glass : styles.ribbon;
  else if (!old && look?.blue > 0.075 && height > 9 && width > 16) style = styles.ribbon;
  else if (old && height > 32) style = styles.panel;
  return { color: weathered(pickPaint(paintsOf(style), look, level, seed), seed), style };
}

function pickPaint(set, look, level, seed) {
  if (!look) return set[(seed * set.length) | 0];
  // Nearest hue at equal brightness, with a little chance between ties.
  // A wall photographed in shade says little about its paint. Lean on the
  // seed there and on the photograph in sunlight.
  const { mean, blue } = look, trust = mean[2] > mean[0] - 0.02 && !blue ? 0.12 : 1;
  let best = Infinity, color;
  for (const [i, paint] of set.entries()) {
    const l = paint[0] * 0.26 + paint[1] * 0.65 + paint[2] * 0.09;
    let d = 0.22 * trust * Math.abs(l - Math.min(0.82, level * 1.25)) + 0.17 * hash(seed * 91, i);
    for (let k = 0; k < 3; k++) d += Math.abs(paint[k] / l - mean[k] / level - [0.07, 0, -0.14][k]) * 0.3 * trust;
    if (d < best) { best = d; color = paint; }
  }
  return color;
}

// Walls on one mapped footprint belong to one house. A church or a hall is
// several footprints of different height. Elsewhere corners join
// them. Give those a single paint and style.
// Compare the eaves where the walls meet, so a gable joins its long sides.
function households(walls, { vertices: v, indices }, houses) {
  const corners = new Map(), parent = walls.map((_, i) => i);
  const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  const first = new Map();
  for (const [i, house] of houses.entries())
    if (house) {
      const key = house.kind?.one ? house.kind : house.id;
      if (first.has(key)) parent[i] = first.get(key); else first.set(key, i);
    }
  for (const [i, w] of walls.entries()) {
    if (houses[i]) continue;
    const ends = [-Infinity, -Infinity];
    for (const m of w.members) for (let k = 0; k < 3; k++) {
      const o = indices[m * 3 + k] * 5, u = v[o] * w.tx + v[o + 2] * w.tz;
      if (u < w.u0 + 0.3) ends[0] = Math.max(ends[0], v[o + 1]);
      if (u > w.u1 - 0.3) ends[1] = Math.max(ends[1], v[o + 1]);
    }
    for (const [end, u] of [0, w.u1 - w.u0].entries()) {
      const key = Math.round((w.x + w.tx * u) * 2) + "," + Math.round((w.z + w.tz * u) * 2), list = corners.get(key) ?? [];
      for (const [j, top] of list) if (Math.abs(top - ends[end]) < 1.2) parent[find(i)] = find(j);
      list.push([i, ends[end]]);
      corners.set(key, list);
    }
  }
  return walls.map((_, i) => find(i));
}

// The map draws a church smaller than the survey, or leaves the part beyond the
// edge of the tile out. Walls without a house that touch it are its own.
function adopt(walls, { vertices: v, indices }, houses) {
  const open = [], owners = new Map(), key = (o) => Math.round(v[o] * 4) + "," + Math.round(v[o + 1] * 4) + "," + Math.round(v[o + 2] * 4);
  const corners = (w) => w.members.flatMap((m) => [0, 1, 2].map((k) => key(indices[m * 3 + k] * 5)));
  for (const [i, w] of walls.entries())
    if (!houses[i]) open.push(i);
    else if (houses[i].kind?.one) for (const c of corners(w)) owners.set(c, houses[i]);
  for (let grown = owners.size > 0; grown;) {
    grown = false;
    for (const i of open) {
      const at = houses[i] ? [] : corners(walls[i]), touched = at.find((c) => owners.has(c));
      if (!touched) continue;
      houses[i] = owners.get(touched);
      for (const c of at) owners.set(c, houses[i]);
      grown = true;
    }
  }
}

// How high a wall is at its lower end, for a window must not reach through the
// slope of a gable.
function eavesOf(w, { vertices: v, indices }) {
  const ends = [w.y0, w.y0], reach = Math.min(1, (w.u1 - w.u0) * 0.25);
  for (const m of w.members) for (let k = 0; k < 3; k++) {
    const o = indices[m * 3 + k] * 5, u = v[o] * w.tx + v[o + 2] * w.tz;
    if (u < w.u0 + reach) ends[0] = Math.max(ends[0], v[o + 1]);
    if (u > w.u1 - reach) ends[1] = Math.max(ends[1], v[o + 1]);
  }
  return Math.min(...ends);
}

// The mapped house behind a wall. Survey and map differ by up to a metre.
export function houseBehind(w, find) {
  const wide = w.u1 - w.u0;
  for (const deep of [1.2, 0.3, 3, -0.8])
    for (const t of [0.5, 0.25, 0.75]) {
      const house = find(w.x + w.tx * wide * t - w.tz * deep, w.z + w.tz * wide * t + w.tx * deep);
      if (house) return house;
    }
}

// `find` gives the mapped house at a place in the scene, if there is one.
export function wallFrames(sheet, image, find) {
  const mesh = plumbCorners(sheet);
  const { owner, walls, spires } = segmentWalls(mesh, find && ((x, z) => find(x, z)?.kind));
  const houses = walls.map((w) => find && houseBehind(w, find));
  adopt(walls, mesh, houses);
  const home = households(walls, mesh, houses), leaders = new Map();
  for (const [i, wall] of walls.entries()) {
    const best = leaders.get(home[i]);
    if (!best || wall.area > walls[best].area) leaders.set(home[i], i);
  }
  const dressed = new Map(), fronts = [...leaders.values()];
  const colours = coloursOf(image, "walls", fronts.map((i) => walls[i].members[0]), (n) => wallLook(walls[fronts[n]], mesh, image)?.mean);
  for (const [n, [house, i]] of [...leaders].entries()) {
    const w = walls[i];
    const seed = houses[i]?.kind?.one ? houses[i].kind.tone : hash(w.x, w.z);
    dressed.set(house, { ...dress(w, colours[n] ? lookOf(colours[n]) : null, hash(w.x, w.z), houses[i]), seed });
  }
  const height = Math.max(1, Math.ceil(walls.length / 256));
  const records = new Float32Array(256 * recordFloats * height);
  for (const [i, w] of walls.entries()) {
    const { color, style, seed } = dressed.get(home[i]);
    const width = w.u1 - w.u0, tall = w.y1 - w.y0;
    const plain = plainWall(w.x, w.z, tall);
    const own = plain || !houses[i]?.kind?.one && (tall < 2.6 || w.lean) ? styles.blank : style;
    records.set([w.x, w.z, w.y0, seed, w.tx, w.tz, width, tall, ...(plain ?? color), own],
      i * recordFloats);
  }
  const whole = Uint8Array.from(walls, (w) => w.area > 0.93 * (w.u1 - w.u0) * (w.y1 - w.y0));
  const split = splitVertices(mesh, owner);
  // A wall that was turned upright faces along its own plane.
  if (mesh.shifted) {
    const turned = new Set(), stride = split.normals.length / split.wall.length;
    for (const [i, w] of walls.entries()) if (w.members.some((m) => [0, 1, 2].some((k) => mesh.shifted.has(mesh.indices[m * 3 + k])))) turned.add(i);
    for (const [i, id] of split.wall.entries()) if (turned.has(id)) split.normals.set([Math.round(walls[id].tz * 127), 0, Math.round(-walls[id].tx * 127)], i * stride);
  }
  return { ...split, records, recordRows: height, whole, spires,
    kinds: houses.map((house) => house?.kind), eaves: Float32Array.from(walls, (w, i) => !houses[i]?.kind?.one ? 0 : w.lean ? -1 : eavesOf(w, mesh) - w.y0) };
}

// The Palace hotel has its own ribbon glass in front of this wall. Balconies
// of the wall would reach through it.
const behindPalace = (x, z) => Math.abs(x - 743.07 - (z - 1004.25) * 0.06035) < 1.5 && z > 961 && z < 1046;

// Foundations reach below the street. Storeys start at the pavement, and
// penthouses keep their height above it.
// `facing` tells what lies in front of a wall, see wallOutlook.
export function groundWalls({ records, whole, kinds, eaves }, heightAt, facing) {
  for (let i = 0; i < whole.length; i++) {
    const o = i * recordFloats, width = records[o + 6];
    const x = records[o] + records[o + 4] * width * 0.5, z = records[o + 1] + records[o + 5] * width * 0.5;
    const above = heightAt(x, z) - records[o + 2];
    const rise = Math.max(0, Math.min(records[o + 7] - 2.4, above));
    records[o + 2] += rise;
    records[o + 7] -= rise;
    const seen = facing?.(records[o], records[o + 1], records[o + 4], records[o + 5], width, records[o + 2] + records[o + 7]) ?? outlook.street;
    layoutWall(records, o, Math.max(0, -above), whole[i] === 1, seen, kinds?.[i], eaves && (eaves[i] > 0 ? Math.max(0.01, eaves[i] - rise) : eaves[i]));
    if (behindPalace(x, z) && records[o + 23] % 2048 >= 512) records[o + 23] -= records[o + 23] % 2048;
  }
}

// Vertices on a shared corner belong to one wall each.
function splitVertices({ vertices, normals, indices }, owner) {
  const used = vertices.length / 5, wall = Array.from({ length: used }, () => -2);
  const extra = [], copies = new Map(), next = new Uint32Array(indices);
  for (let i = 0; i < indices.length; i++) {
    const id = owner[(i / 3) | 0], at = indices[i];
    if (wall[at] === -2) wall[at] = id;
    else if (wall[at] !== id) {
      const key = at * 65536 + id + 1;
      let copy = copies.get(key);
      if (copy === undefined) {
        copy = used + extra.length;
        extra.push(at);
        wall.push(id);
        copies.set(key, copy);
      }
      next[i] = copy;
    }
  }
  const v = new Float32Array((used + extra.length) * 5), stride = normals.length / used;
  const n = new normals.constructor((used + extra.length) * stride);
  v.set(vertices);
  n.set(normals);
  for (const [i, at] of extra.entries()) {
    v.set(vertices.subarray(at * 5, at * 5 + 5), (used + i) * 5);
    n.set(normals.subarray(at * stride, at * stride + stride), (used + i) * stride);
  }
  // Most sheets fit 16-bit indices. 65535 is reserved for primitive restart.
  const packed = wall.length <= 65535 ? Uint16Array.from(next) : next;
  return { vertices: v, normals: n, indices: packed, wall: Float32Array.from(wall) };
}
