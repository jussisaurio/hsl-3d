import { hash } from "./wall-frames.js";
import { uses } from "./building-kind.js";
import { roofKit } from "./roof-kit.js";
import { coloursOf } from "./survey-paint.js";
import { edges, kinds, roofCells, roofNear, roofRow, roofTexels } from "./roof-kinds.js";

// Split the upward faces of a surveyed sheet into roof planes. Each plane
// gets a record that the roof shader lays its covering out on, in metres
// along the eaves (u) and down the slope (v):
//  0: origin x, origin z, eaves direction x, z
//  1: width, length down the slope, cosine of the pitch (negative when the
//     slope falls to the left of the eaves), kind + seed
//  2: colour, first edge * 32 + edge count
// Edges follow the records: u and v of both ends, with the edge type in
// the thousands of the first number. A plane of more than one cell then has a
// number for each cell, four to a texel, with a bit for each edge near it.
const weld = 50, maxEdges = 24;

function weldPoints({ vertices: v, indices }, count) {
  let x0 = Infinity, y0 = Infinity, z0 = Infinity;
  for (let i = 0; i < v.length; i += 5) {
    x0 = Math.min(x0, v[i]); y0 = Math.min(y0, v[i + 1]); z0 = Math.min(z0, v[i + 2]);
  }
  const ids = new Map(), byVertex = new Int32Array(v.length / 5);
  for (let i = 0, o = 0; o < v.length; i++, o += 5) {
    const key = (Math.round((v[o] - x0) * weld) * 65536 + Math.round((v[o + 2] - z0) * weld)) * 16384 +
      Math.round((v[o + 1] - y0) * weld);
    let id = ids.get(key);
    if (id === undefined) ids.set(key, (id = ids.size));
    byVertex[i] = id;
  }
  const point = new Int32Array(count * 3);
  for (let i = 0; i < point.length; i++) point[i] = byVertex[indices[i]];
  // Triangles that share an edge form a linked list.
  const head = new Map(), next = new Int32Array(count * 3).fill(-1);
  const across = (i) => {
    const t = (i / 3) | 0, a = point[i], b = point[t * 3 + ((i + 1) % 3)];
    return a < b ? a * ids.size + b : b * ids.size + a;
  };
  for (let i = 0; i < point.length; i++) {
    const key = across(i), first = head.get(key);
    if (first !== undefined) next[i] = first;
    head.set(key, i);
  }
  return { point, next, first: (i) => head.get(across(i)) };
}

export function segmentRoofs(mesh) {
  const { vertices: v, indices, wall, spires } = mesh, count = indices.length / 3;
  const normal = new Float32Array(count * 3), area = new Float32Array(count);
  const roofs = [];
  for (let i = 0; i < count; i++) {
    const a = indices[i * 3] * 5, b = indices[i * 3 + 1] * 5, c = indices[i * 3 + 2] * 5;
    const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2];
    const wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2];
    const x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx, l = Math.hypot(x, y, z);
    if (l < 1e-6) continue;
    area[i] = l / 2;
    normal.set([x / l, y / l, z / l], i * 3);
    if (wall[indices[i * 3]] < 0 && (y / l > 0.14 || spires?.[i])) roofs.push(i);
  }
  const links = weldPoints(mesh, count), { next } = links;
  const owner = new Int32Array(count).fill(-1), planes = [];
  roofs.sort((a, b) => area[b] - area[a]);
  for (const seed of roofs) {
    if (owner[seed] >= 0) continue;
    const id = planes.length, members = [seed];
    const nx = normal[seed * 3], ny = normal[seed * 3 + 1], nz = normal[seed * 3 + 2];
    owner[seed] = id;
    let total = 0;
    for (let m = 0; m < members.length; m++) {
      const i = members[m];
      total += area[i];
      for (let k = i * 3; k < i * 3 + 3; k++)
        for (let j = links.first(k); j >= 0; j = next[j]) {
          const t = (j / 3) | 0;
          if (owner[t] < 0 && area[t] && wall[indices[t * 3]] < 0 &&
              normal[t * 3] * nx + normal[t * 3 + 1] * ny + normal[t * 3 + 2] * nz > 0.9965) {
            owner[t] = id;
            members.push(t);
          }
        }
    }
    planes.push({ id, members, nx, ny, nz, area: total });
  }
  for (const plane of planes) outline(plane, mesh, owner, planes, links);
  return { owner, planes };
}

// Classify every boundary edge by what lies on its other side, then join
// the collinear runs a triangulated outline consists of.
function outline(plane, { vertices: v, indices, wall }, owner, planes, { point, next, first }) {
  const runs = [], starts = new Map();
  for (const i of plane.members) for (let k = 0; k < 3; k++) {
    const at = i * 3 + k, a = indices[at] * 5, b = indices[i * 3 + ((k + 1) % 3)] * 5;
    let type = 0, inner = false;
    const rise = v[b + 1] - v[a + 1], span = Math.hypot(v[b] - v[a], v[b + 2] - v[a + 2]);
    for (let j = first(at); j >= 0; j = next[j]) {
      const t = (j / 3) | 0;
      if (t === i) continue;
      if (owner[t] === plane.id) { inner = true; break; }
      const far = indices[t * 3 + ((j + 2) % 3)] * 5;
      if (owner[t] >= 0) {
        const other = planes[owner[t]];
        (plane.next ??= new Set()).add(owner[t]);
        const bend = other.nx * plane.nx + other.ny * plane.ny + other.nz * plane.nz;
        const above = (v[far] - v[a]) * plane.nx + (v[far + 1] - v[a + 1]) * plane.ny + (v[far + 2] - v[a + 2]) * plane.nz;
        if (bend > 0.975) (plane.bends ??= new Set()).add(owner[t]);
        type = bend > 0.975 ? -1 : above > 0 ? edges.valley : edges.ridge;
        if (type === edges.ridge && Math.abs(rise) < span * 0.1) {
          plane.ridges ??= new Map();
          plane.ridges.set(owner[t], (plane.ridges.get(owner[t]) ?? 0) + span);
        }
      } else if (!type && wall[indices[t * 3]] >= 0)
        type = v[far + 1] - (v[a + 1] + v[b + 1]) / 2 > 0.05 ? edges.wall : 0;
    }
    if (inner || type < 0) continue;
    if (!type) type = edges.verge;
    const run = { a, b, type, span, rise, from: point[at], to: point[i * 3 + ((k + 1) % 3)] };
    runs.push(run);
    starts.set(run.from, starts.has(run.from) ? null : run);
  }
  const turned = (p, q) => {
    const x = v[p.b] - v[p.a], y = v[p.b + 1] - v[p.a + 1], z = v[p.b + 2] - v[p.a + 2];
    const r = v[q.b] - v[q.a], s = v[q.b + 1] - v[q.a + 1], t = v[q.b + 2] - v[q.a + 2];
    return x * r + y * s + z * t < 0.9995 * Math.hypot(x, y, z) * Math.hypot(r, s, t);
  };
  for (const run of runs) {
    if (run.dead) continue;
    for (let after = starts.get(run.to); after && after !== run && !after.dead && after.type === run.type &&
         !turned(run, after); after = starts.get(run.to)) {
      after.dead = true;
      run.b = after.b;
      run.to = after.to;
    }
  }
  frame(plane, v, indices, runs.filter((run) => !run.dead));
}

function frame(plane, v, indices, runs) {
  const { nx, ny, nz, members } = plane, flat = Math.hypot(nx, nz);
  plane.flat = ny > 0.988;
  let tx = 1, tz = 0, longest = 0;
  if (!plane.flat) { tx = -nz / flat; tz = nx / flat; }
  // The mapped outline is straighter than a slope fitted to one triangle.
  const start = [tx, tz];
  for (const { a, b } of runs) {
    const x = v[b] - v[a], z = v[b + 2] - v[a + 2], l = Math.hypot(x, z);
    if (l <= longest || l < 1 || Math.abs(v[b + 1] - v[a + 1]) > l * 0.12) continue;
    const c = (x * start[0] + z * start[1]) / l;
    if (!plane.flat && Math.abs(c) < 0.996) continue;
    longest = l;
    const sign = plane.flat || c > 0 ? 1 : -1;
    tx = (x / l) * sign; tz = (z / l) * sign;
  }
  // Down the slope, or across a flat roof.
  let dx = -tz, dz = tx;
  if (dx * nx + dz * nz < 0) { dx = -dx; dz = -dz; }
  const cos = Math.max(0.15, ny);
  let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const i of members) for (let k = 0; k < 3; k++) {
    const o = indices[i * 3 + k] * 5, u = v[o] * tx + v[o + 2] * tz, w = (v[o] * dx + v[o + 2] * dz) / cos;
    u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, w); v1 = Math.max(v1, w);
    y0 = Math.min(y0, v[o + 1]); y1 = Math.max(y1, v[o + 1]);
  }
  Object.assign(plane, { tx, tz, dx, dz, cos, width: u1 - u0, length: v1 - v0, y0, y1,
    x: u0 * tx + v0 * cos * dx, z: u0 * tz + v0 * cos * dz });
  const local = (o) => [v[o] * tx + v[o + 2] * tz - u0, (v[o] * dx + v[o + 2] * dz) / cos - v0];
  plane.edges = runs.map(({ a, b, type }) => {
    const p = local(a), q = local(b), l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    // Gutters hang along the low horizontal side.
    if (type === edges.verge && !plane.flat && Math.abs(q[1] - p[1]) < 0.1 * l && p[1] + q[1] > plane.length)
      type = edges.eave;
    return { p, q, type, length: l };
  }).filter((edge) => edge.length > 0.25).sort((a, b) => b.length - a.length).slice(0, maxEdges);
}

// Colours a covering may take when no photograph shows the roof: charcoal
// steel and felt, the middle of what the aerial photographs of Helsinki hold.
const unseen = [[0.215, 0.222, 0.235], [0.26, 0.267, 0.28], [0.30, 0.305, 0.315]];
const patina = [0.31, 0.42, 0.395], pale = [0.355, 0.465, 0.445];
const luma = (c) => c[0] * 0.26 + c[1] * 0.65 + c[2] * 0.09;

// Mean of the photographed covering, without the darkest shadows and
// brightest skylights. The survey photographs lean green beside the city's
// orthophotos of the same roofs, which the last factors take out.
function survey({ members, area }, { vertices: v, indices }, image) {
  const samples = [], each = Math.max(1, Math.min(24, Math.round((area * 0.6) / members.length)));
  for (const i of members) {
    const a = indices[i * 3] * 5, b = indices[i * 3 + 1] * 5, c = indices[i * 3 + 2] * 5;
    if (v[a + 3] < -0.4 || (v[a + 3] === v[b + 3] && v[a + 3] === v[c + 3])) continue;
    for (let k = 0; k < each; k++) {
      let r = (0.5 + (k + 1) * 0.7549) % 1, s = (0.5 + (k + 1) * 0.5698) % 1;
      if (r + s > 1) { r = 1 - r; s = 1 - s; }
      const q = 1 - r - s;
      const x = Math.min(image.width - 1, Math.max(0, (v[a + 3] * q + v[b + 3] * r + v[c + 3] * s) * image.width | 0));
      const y = Math.min(image.height - 1, Math.max(0, (v[a + 4] * q + v[b + 4] * r + v[c + 4] * s) * image.height | 0));
      const o = (y * image.width + x) * 4;
      samples.push([image.data[o] / 255, image.data[o + 1] / 255, image.data[o + 2] / 255]);
    }
    if (samples.length > 240) break;
  }
  if (!samples.length) return;
  samples.sort((a, b) => luma(a) - luma(b));
  const kept = samples.slice(samples.length * 0.3 | 0, Math.max(1, samples.length * 0.88 | 0) + 1);
  const mean = [0, 1, 2].map((k) => kept.reduce((sum, c) => sum + c[k], 0) / kept.length);
  return [mean[0] * 1.02, mean[1] * (0.96 + 0.03 * mean[1]), mean[2]];
}

// Paint family of one photographed slope.
function toneOf(mean) {
  const level = Math.max(0.06, luma(mean)), warm = (mean[0] - mean[2]) / level;
  const leaf = (2 * mean[1] - mean[0] - mean[2]) / level, rust = (mean[0] - mean[1]) / level;
  if (rust > 0.16 || warm > 0.42) return "red";
  if (leaf > 0.045) return warm > 0.14 ? "moss" : level > 0.34 || leaf > 0.12 ? "copper" : "green";
  if (level > 0.56) return "light";
  if (warm > 0.15) return "brown";
  return level > 0.27 ? "grey" : "black";
}

// The covering keeps the photographed colour. Its exposure is evened out,
// haze is taken off the painted colours, and the blue that shaded metal
// borrows from the sky is mostly left out.
function paintOf(mean, tone) {
  const level = luma(mean), even = 0.045 + 0.66 * Math.min(0.8, level);
  const strength = tone === "copper" || tone === "green" ? 1.7 : tone === "red" ? 1.15 : mean[2] > mean[0] ? 0.4 : 0.85;
  const paint = mean.map((c, k) => even * [0.965, 1, 1.065][k] * Math.max(0.35, 1 + strength * (c / Math.max(0.02, level) - 1)));
  // Verdigris is one salt everywhere. Only how far it has come differs.
  return tone === "copper" ? paint.map((c, k) => (c + patina[k]) / 2) : paint;
}

// Low roofs closed in by the walls of their own block. Many of them are
// glazed courtyards.
function enclosed({ edges: sides, area }) {
  if (area < 70 || area > 1100) return false;
  let walled = 0, total = 0;
  for (const { type, length } of sides) {
    total += length;
    if (type === edges.wall) walled += length;
  }
  return walled > 0.62 * total;
}

// What lies on a roof of this tone. The photographs tell green, red and
// planted roofs apart. Between felt and gravel, or tile and painted steel,
// the seed decides.
function cover(tone, flat, pitch, area, seed, sheltered, atrium) {
  const deal = seed * 3.17 % 1;
  if (atrium && tone !== "red" && tone !== "moss" && tone !== "light" && seed * 5.3 % 1 < 0.5) return kinds.glass;
  if (flat) {
    if (sheltered && area > 9 && area < 90 && (tone === "brown" || tone === "red" || (tone === "grey" && seed < 0.16))) return kinds.deck;
    if (tone === "moss" && area > 40) return kinds.sedum;
    if ((tone === "copper" || tone === "green") && area > 25) return kinds.copper;
    return tone !== "black" && area > 60 && deal < 0.36 ? kinds.gravel : kinds.felt;
  }
  if (tone === "copper") return kinds.copper;
  return tone === "red" && pitch > 0.42 && seed * 3.7 % 1 < 0.45 ? kinds.tile : kinds.steel;
}

// Listed copper, whatever the exposure of its photograph: the slopes of
// Central Station and the long, almost flat roof across Kaivokatu.
function verdigris({ x, z, tx, tz, width, flat, area }) {
  x += (tx * width) / 2;
  z += (tz * width) / 2;
  const across = z - 459.96 + (x - 110) * 0.0476;
  if (x > 109 && x < 195 && across > -1 && across < 11) return area > 100;
  const u = 0.9985 * (x - 140.5) - 0.054 * (z - 395.5), w = 0.054 * (x - 140.5) + 0.9985 * (z - 395.5);
  return !flat && Math.abs(u) < 64 && w < 8 && w > -66;
}

export function dressRoofs(planes, mesh, image, houseAt) {
  // A church or a hall has one covering on its slopes and one on its flat roofs.
  const parts = new Map();
  if (houseAt) for (const plane of planes) {
    const kind = houseAt(...middle(plane))?.kind;
    if (!kind?.one) continue;
    plane.use = kind.use;
    if (!parts.has(kind)) parts.set(kind, {});
    plane.with = parts.get(kind)[plane.flat ? "flat" : "slope"] ??= plane.id;
  }
  const parent = planes.map((_, i) => i);
  const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  const colours = coloursOf(image, "roofs", planes.map(({ members }) => members[0]), (i) => survey(planes[i], mesh, image));
  for (const [i, plane] of planes.entries()) {
    plane.mean = colours[i];
    plane.tone = plane.mean && toneOf(plane.mean);
  }
  // Two sides of one ridge share a covering, whichever of them is in
  // shade. Along the street only the coloured families tell houses apart.
  const painted = new Set(["red", "green", "copper", "moss"]), family = (p) => (painted.has(p.tone) ? p.tone : "plain");
  for (const plane of planes) for (const j of plane.next ?? []) {
    const other = planes[j];
    const ridge = plane.ridges?.get(j) ?? 0;
    // A vault is one roof, however its facets tilt.
    if (plane.bends?.has(j)) parent[find(plane.id)] = find(j);
    else if (plane.flat === other.flat && (Math.min(plane.area, other.area) < 9 ||
        ridge > 0.55 * Math.max(plane.width, other.width) ||
        (!plane.tone === !other.tone && family(plane) === family(other)))) parent[find(plane.id)] = find(j);
  }
  for (const plane of planes) if (plane.with !== undefined) parent[find(plane.id)] = find(plane.with);
  const houses = new Map();
  for (const plane of planes) {
    const id = find(plane.id);
    let house = houses.get(id);
    if (!house) houses.set(id, (house = { votes: {}, area: 0, lead: plane, sum: [0, 0, 0], seen: 0, beside: new Set() }));
    house.area += plane.area;
    if (plane.area > house.lead.area) house.lead = plane;
    house.listed ||= verdigris(plane);
    // A slope in the sun shows its paint. One in shade shows the sky.
    if (plane.tone) {
      const weight = plane.area * (0.08 + luma(plane.mean) ** 2);
      house.votes[plane.tone] = (house.votes[plane.tone] ?? 0) + weight;
      for (let k = 0; k < 3; k++) house.sum[k] += weight * plane.mean[k];
      house.seen += weight;
    }
    for (const j of plane.next ?? []) house.beside.add(find(j));
  }
  for (const house of houses.values()) {
    const { lead, area } = house, seed = house.seed = hash(lead.x, lead.z);
    // A roof without a photograph takes after the one it leans on.
    let from = house;
    if (!house.seen) for (const id of house.beside) if (houses.get(id).seen > (from.seen || 0)) from = houses.get(id);
    let tone = Object.keys(from.votes).sort((a, b) => from.votes[b] - from.votes[a])[0];
    if (from !== house && tone !== "grey" && tone !== "black") tone = undefined;
    house.kind = house.listed ? kinds.copper : lead.use === uses.glasshouse ? kinds.glass : cover(tone, lead.flat, Math.acos(Math.min(1, lead.ny)), area, seed,
      lead.use === undefined && lead.edges.some((e) => e.type === edges.wall), lead.use === undefined && enclosed(lead));
    const tint = 0.93 + 0.14 * (seed * 13.7 % 1);
    // Black glass on a greenhouse: nobody leaves a light on among the plants.
    house.color = (house.kind === kinds.glass ? (lead.use === uses.glasshouse ? [0, 0, 0] : [0.30, 0.34, 0.35]) :
      house.listed ? pale :
      tone ? paintOf(from.sum.map((c) => c / from.seen), tone) : unseen[seed * 7.13 % 1 * 3 | 0]).map((c) => c * tint);
  }
  for (const plane of planes) {
    const { seed, kind, color } = houses.get(find(plane.id));
    Object.assign(plane, { seed, kind, color, house: find(plane.id) });
  }
}

// How far from an edge its metal, its shade or its shadow still shows. The
// shader stops at pixels of 1.1 m, which adds half of that to thin lines.
const reach = { [edges.eave]: 2.2, [edges.verge]: 0.8, [edges.ridge]: 0.8, [edges.valley]: 2.4, [edges.wall]: 3.4 }, parapet = 3.8;

// Whether a segment comes closer to a box than r, in a square way. Beyond a corner
// of the box it can be further, so a few edges count that are only nearly close enough.
function beside(ax, ay, dx, dy, x0, y0, x1, y1, r) {
  let from = 0, to = 1;
  if (Math.abs(dx) < 1e-9) { if (ax < x0 - r || ax > x1 + r) return false; }
  else {
    const s = (x0 - r - ax) / dx, t = (x1 + r - ax) / dx;
    from = Math.max(from, Math.min(s, t));
    to = Math.min(to, Math.max(s, t));
  }
  if (Math.abs(dy) < 1e-9) { if (ay < y0 - r || ay > y1 + r) return false; }
  else {
    const s = (y0 - r - ay) / dy, t = (y1 + r - ay) / dy;
    from = Math.max(from, Math.min(s, t));
    to = Math.min(to, Math.max(s, t));
  }
  return from <= to;
}
const steps = [0, 0.4, 0.8, 1.2, 1.7, 2.2, 2.4, 3, 3.4, 3.8];
// This runs for every cell of every roof with every edge. Most edges are out of
// reach, so that is asked first, and only the few that are left make a list.
export function nearEdges({ width, length, flat, edges: sides }) {
  const across = roofCells(width), down = roofCells(length), w = width / across, h = length / down;
  if (across * down < 2 && sides.length <= roofNear) return [];
  const cells = new Array(across * down), far = sides.map(({ type }) => flat && type === edges.verge ? parapet : reach[type]);
  for (let k = 0; k < cells.length; k++) {
    const x = (k % across) * w, y = Math.floor(k / across) * h, near = [];
    for (let i = 0; i < sides.length; i++) {
      const { p, q } = sides[i], dx = q[0] - p[0], dy = q[1] - p[1];
      if (!beside(p[0], p[1], dx, dy, x, y, x + w, y + h, far[i])) continue;
      const away = steps.find((r) => beside(p[0], p[1], dx, dy, x, y, x + w, y + h, r));
      near.push({ i, away: away / far[i] });
    }
    if (near.length > roofNear) near.sort((a, b) => a.away - b.away).length = roofNear;
    cells[k] = near.reduce((bits, { i }) => bits + 2 ** i, 0);
  }
  return cells;
}

// Records and edges of every plane, as rows of a float texture.
function pack(planes) {
  let at = planes.length * roofTexels;
  const cells = planes.map(nearEdges);
  const total = at + planes.reduce((sum, p, i) => sum + p.edges.length + Math.ceil(cells[i].length / 4), 0);
  // The sheets of a tile are joined at a multiple of the record size.
  const rows = Math.ceil((total + roofTexels) / roofRow), texels = new Float32Array(rows * roofRow * 4);
  for (const [i, p] of planes.entries()) {
    texels.set([p.x, p.z, p.tx, p.tz, p.width, p.length, p.dz * p.tx - p.dx * p.tz < 0 ? -p.cos : p.cos, p.kind + 0.98 * p.seed,
      ...p.color, at * 32 + p.edges.length], i * roofTexels * 4);
    for (const { p: a, q: b, type } of p.edges)
      texels.set([type * 1000 + Math.max(0, a[0]), a[1], Math.max(0, b[0]), b[1]], at++ * 4);
    texels.set(cells[i], at * 4);
    at += Math.ceil(cells[i].length / 4);
  }
  return { roofs: texels, roofUsed: total, planes: planes.length };
}

// Vertices carry the number of their plane below -1, next to the wall
// numbers above it. Corners shared by two planes are split.
function number({ vertices, normals, indices, wall }, owner) {
  const used = wall.length, extra = [], copies = new Map(), ids = Array.from(wall);
  const taken = new Uint8Array(used), size = normals.length / used;
  for (let i = 0; i < indices.length; i++) {
    const id = owner[(i / 3) | 0];
    if (id < 0) continue;
    const at = indices[i];
    if (!taken[at]) { taken[at] = 1; ids[at] = -2 - id; }
    else if (ids[at] !== -2 - id) {
      const key = at * 65536 + id;
      let copy = copies.get(key);
      if (copy === undefined) {
        copies.set(key, (copy = used + extra.length));
        extra.push(at);
        ids.push(-2 - id);
      }
      indices[i] = copy;
    }
  }
  if (!extra.length) return { wall: Float32Array.from(ids) };
  const v = new Float32Array(ids.length * 5), n = new normals.constructor(ids.length * size);
  v.set(vertices);
  n.set(normals);
  for (const [i, at] of extra.entries()) {
    v.set(vertices.subarray(at * 5, at * 5 + 5), (used + i) * 5);
    n.set(normals.subarray(at * size, at * size + size), (used + i) * size);
  }
  return { vertices: v, normals: n, wall: Float32Array.from(ids) };
}

const middle = ({ x, z, tx, tz, dx, dz, width, length, cos }) =>
  [x + (width * tx + length * cos * dx) / 2, z + (width * tz + length * cos * dz) / 2];

export function roofFrames(mesh, image, houseAt) {
  const { owner, planes } = segmentRoofs(mesh);
  dressRoofs(planes, mesh, image, houseAt);
  const kit = roofKit(planes, mesh);
  // Splitting corners renumbers the triangles in place.
  return { ...number(mesh, owner), ...pack(planes), kit };
}
