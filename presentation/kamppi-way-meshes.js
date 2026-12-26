import { doors, east, front, levels, rooms, shaft, west } from "../domain/kamppi-way.js";
import { light, pack, planes, sheet } from "../indoor-sheets.js";
import { finish, stairKit } from "../metro-way-meshes.js";

// The two ways from the street to the platform of Kamppi as triangles, in the metres of
// domain/kamppi-way.js, with the lamps that light them. The houses on the platform are only
// their inside here, the outside belongs to the hall (metro-hall-meshes.js).
const { floor, wall, ceiling, steel, stone, dark, edge, lamp, rock, column, tread } = finish;
const texel = { [lamp]: 1e9, [edge]: 0.5, [finish.rubber]: 0.6, [floor]: 0.4, [ceiling]: 0.5, [wall]: 0.4, [rock]: 0.45, [dark]: 0.6, [steel]: 0.5 };
const round = ([x, y, z]) => [-x, y, -z];
const { platform } = levels;

export function kamppiMeshes() {
  const solid = sheet(texel, 0.35), lamps = [], signs = [], treads = [], others = [], turnedLamps = [], { quad } = solid;
  const kit = stairKit(solid, treads, lamps), { tube } = kit, { up, box } = planes(quad);
  // What rises towards smaller u is laid turned half round, with its own steps.
  const back = { charts: solid.charts, quad: (a, b, c, d, id) => quad(round(a), round(b), round(c), round(d), id), strip: (rows, id) => solid.strip(rows.map((row) => row.map(([p, n]) => [round(p), round(n)])), id) };
  const backKit = stairKit(back, others, turnedLamps);

  // A wall between two corners that shows its face to the right of the way from p to q.
  // Holes go [from, to, top] in metres along it and start at the floor.
  function wallFrom(p, q, y0, y1, id, holes = [], deep = 0) {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), [a, b] = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], at = (t, y) => [p[0] + a * t + b * deep, y, p[1] + b * t - a * deep];
    const piece = (s, t, low, top) => { if (t > s + 0.005 && top > low + 0.005) quad(at(s, low), at(t, low), at(t, top), at(s, top), id); };
    let from = 0;
    for (const [s, t, top] of [...holes].sort((x, y) => x[0] - y[0])) { piece(from, s, y0, y1); piece(s, t, top, y1); from = t; }
    piece(from, l, y0, y1);
  }
  for (const { name, points, floor: y, high, open, doors: own = {}, leaves } of rooms) {
    const top = y + high, flat = (h, id, list) => quad(...list.map(([u, w]) => [u, h, w]), id);
    flat(y, floor, points.toReversed()); flat(top, ceiling, points);
    for (let i = 0; i < 4; i++) {
      const p = points[i], q = points[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), [a, b] = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], along = (u, w) => (u - p[0]) * a + (w - p[1]) * b, holes = [];
      for (const [side, n, s, h = high] of open) if (side === i) holes.push([along(p[0], n), along(p[0], s)].sort((x, y) => x - y).concat(y + h));
      const door = own[i] && doors.find((one) => one.name === own[i]);
      if (door) {
        const t = along(...door.at(0, door.thick)), { half, height, thick } = door, h = y + height, at = (s, deep, v) => { const [u, w] = door.at(s, deep); return [u, v, w]; };
        holes.push([t - half, t + half, h]);
        // The door goes through the wall of the house.
        const four = (corners, id) => { const n = along(...door.at(1, 0)) > along(...door.at(0, 0)) ? corners : corners.toReversed(); quad(...n, id); };
        four([at(-half, thick, y), at(half, thick, y), at(half, 0, y), at(-half, 0, y)].toReversed(), stone);
        four([at(-half, thick, h), at(half, thick, h), at(half, 0, h), at(-half, 0, h)], steel);
        four([at(-half, 0, y), at(-half, thick, y), at(-half, thick, h), at(-half, 0, h)].toReversed(), steel);
        four([at(half, 0, y), at(half, thick, y), at(half, thick, h), at(half, 0, h)], steel);
      }
      if (leaves && i === 2) for (const u of leaves) {
        const [s, t] = [along(u, p[1]) - 0.5, along(u, p[1]) + 0.5], h = y + 2.15, [n, m] = [u - 0.5, u + 0.5], w = p[1];
        holes.push([s, t, h]);
        planes(quad).north(n, u - 0.01, y, h, w + 0.12, steel); planes(quad).north(u + 0.01, m, y, h, w + 0.12, steel); planes(quad).north(u - 0.01, u + 0.01, y, h, w + 0.12, dark);
        planes(quad).east(w, w + 0.12, y, h, n, steel); planes(quad).west(w, w + 0.12, y, h, m, steel); planes(quad).down(n, m, w, w + 0.12, h, steel); up(n, m, w, w + 0.12, y, stone);
      }
      wallFrom(p, q, y, top, wall, holes);
      // The ground floor of the centre is lined with shops. Their fronts are shut and bare:
      // panes in steel frames, set a hand's breadth before the wall.
      if (name === "gate" && !(i % 2)) for (let s = 1.6; s + 5 < l; s += 5.6) {
        wallFrom([p[0] + a * s, p[1] + b * s], [p[0] + a * (s + 4.8), p[1] + b * (s + 4.8)], y + 0.12, y + 2.75, dark, [], -0.05);
        for (const [f, t, g, h] of [[0, 4.8, 0.02, 0.12], [0, 4.8, 2.75, 2.85], [-0.06, 0, 0.02, 2.85], [2.37, 2.43, 0.12, 2.75], [4.8, 4.86, 0.02, 2.85]]) wallFrom([p[0] + a * (s + f), p[1] + b * (s + f)], [p[0] + a * (s + t), p[1] + b * (s + t)], y + g, y + h, steel, [], -0.07);
      }
    }
    // Lamps in rows along the longer side.
    const us = points.map(([u]) => u), ws = points.map(([, w]) => w), [u0, u1, w0, w1] = [Math.max(us[0], us[3]), Math.min(us[1], us[2]), Math.max(ws[0], ws[1]), Math.min(ws[2], ws[3])];
    const rows = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n }, (_, i) => a + (b - a) * (i + 0.5) / n); }, power = high > 4 ? 1.7 : 1;
    if (u1 - u0 > w1 - w0) for (const w of rows(w0, w1, 3.4)) for (const u of rows(u0, u1, 3.6)) tube(u - 1.2, u + 1.2, w - 0.07, w + 0.07, top - 0.02, power);
    else for (const u of rows(u0, u1, 3.4)) for (const w of rows(w0, w1, 3.6)) tube(u - 0.07, u + 0.07, w - 1.2, w + 1.2, top - 0.02, power);
  }
  // Four columns in the round hall, where the map draws the way round in a ring.
  for (const u of [90.6, 100.9]) for (const w of [10.6, 20.9]) {
    const y = levels.east, ring = (h) => Array.from({ length: 17 }, (_, i) => { const a = -Math.PI * i / 8, n = [Math.cos(a), 0, Math.sin(a)]; return [[u + 0.4 * n[0], h, w + 0.4 * n[2]], n]; });
    solid.strip([ring(y), ring(y + 5.4)], column);
  }

  kit.movingStairs([east]); backKit.movingStairs([west]);
  // The eastern shaft: enamelled walls and a plain vault, as in the other stations.
  kit.vaultOver(east, shaft, [east.from, 3.44], [front.east, front.height]);
  up(front.east, east.to, shaft.north, shaft.south, platform, floor);
  westernShaft();
  // Bare rock beside the escalators, and over them a pale ceiling in waves that hangs free
  // of it. It is lit from below by lines of lamps on both sides.
  function westernShaft() {
    const f = west, [n, s] = f.walls, foot = -front.west, high = 3.05, { strip, quad: four } = back, faces = planes(four);
    const path = [f.from, f.begin, f.end, foot], h = (u) => f.height(u), us = [];
    for (let i = 1; i < path.length; i++) { const parts = Math.max(1, Math.round((path[i - 1] - path[i]) / 1.4)); for (let k = i > 1 ? 1 : 0; k <= parts; k++) us.push(path[i - 1] + (path[i] - path[i - 1]) * k / parts); }
    const lump = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
    // The rock keeps behind the plane of the wall, and its first half metre is a base.
    for (const [w, k] of [[n, 1], [s, -1]]) {
      const out = (i, j) => w - k * (j < 1 || i < 1 || i > us.length - 2 ? 0 : 0.05 + 0.32 * lump(i + (k > 0 ? 0 : 91), j)), ys = [0.5, 1.2, 1.9, 2.6, high + 0.25];
      const rows = us.map((u, i) => ys.map((y, j) => [[u, h(u) + y, out(i, j)], undefined]));
      rows.forEach((row, i) => row.forEach((one, j) => {
        const [a, b, c, d] = [rows[Math.max(0, i - 1)][j][0], rows[Math.min(us.length - 1, i + 1)][j][0], row[Math.max(0, j - 1)][0], row[Math.min(4, j + 1)][0]];
        const p = b.map((v, m) => v - a[m]), q = d.map((v, m) => v - c[m]), v = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...v) * (Math.sign(v[2]) === k ? 1 : -1);
        one[1] = v.map((x) => x / l);
      }));
      // In pieces, so that each gets its own share of the light map.
      for (let i = 0; i < rows.length - 1; i += 12) { const some = rows.slice(i, i + 13); strip(k > 0 ? some.toReversed() : some, rock); }
      for (let i = 1; i < path.length; i++) { const [u, v] = [path[i - 1], path[i]], c = [[v, h(v) - 0.05, w], [u, h(u) - 0.05, w], [u, h(u) + 0.5, w], [v, h(v) + 0.5, w]]; four(...(k > 0 ? c : [c[1], c[0], c[3], c[2]]), stone); }
      // The line of lamps, and the light that it throws up.
      for (let u = f.from - 1; u > foot + 1.6; u -= 1.9) {
        const at = w + k * 0.42, y = h(u) + high - 0.5, z = h(u - 1.5) + high - 0.5;
        four([u - 1.5, z, at - 0.09], [u - 1.5, z, at + 0.09], [u, y, at + 0.09], [u, y, at - 0.09], lamp);
        four([u - 1.5, z - 0.08, at - 0.09], [u, y - 0.08, at - 0.09], [u, y - 0.08, at + 0.09], [u - 1.5, z - 0.08, at + 0.09], steel);
        const side = k > 0 ? at + 0.09 : at - 0.09, c = [[u - 1.5, z - 0.08, side], [u, y - 0.08, side], [u, y, side], [u - 1.5, z, side]];
        four(...(k > 0 ? c : [c[1], c[0], c[3], c[2]]), steel);
        for (const t of [0.25, 0.75]) turnedLamps.push([u - 1.5 * t, y + (z - y) * t + 0.05, at, 1.5, 0, 1], [u - 1.5 * t, y + (z - y) * t - 0.12, at, 0.35, 0, -1]);
      }
    }
    // The waves run across, one every four metres. The ceiling ends within the rock.
    const fine = [], wave = (u) => 0.16 * Math.sin((u - foot) * Math.PI / 2);
    for (let u = f.from; u > foot + 0.01; u -= 0.6) fine.push(u);
    fine.push(foot);
    const over = (u) => h(u) + high + wave(u), rows = fine.map((u) => { const slope = (over(u + 0.05) - over(u - 0.05)) / 0.1, l = Math.hypot(1, slope), m = [slope / l, -1 / l, 0]; return Array.from({ length: 5 }, (_, i) => [[u, over(u), n - 0.4 + (s - n + 0.8) * i / 4], m]); });
    for (let i = 0; i < rows.length - 1; i += 24) strip(rows.slice(i, i + 25).toReversed(), finish.vault);
    // Above the ceiling nobody sees: a face closes it towards the ticket hall and the platform.
    faces.west(n, s, h(f.from) + high - 0.2, h(f.from) + 3.44, f.from - 0.01, wall);
    faces.east(n, s, platform + front.height, platform + high + 0.3, foot + 0.01, wall);
    faces.up(foot, f.to, n, s, platform, floor);
  }
  lamps.push(...turnedLamps.map(([u, y, w, ...rest]) => [-u, y, -w, ...rest]));

  // The name of the station before whoever comes up, in its case.
  for (const [u, w, y] of [[87.92, -11.6, levels.east], [-123.92, -6.8, levels.west]]) {
    const k = u > 0 ? 1 : -1, wide = 4.8, z = k > 0 ? w : w;
    signs.push({ at: [u, y + 1.75, z], way: [0, k], size: [wide, 0.6], row: 0 });
    const [n, s] = [Math.min(z, z + k * wide) - 0.03, Math.max(z, z + k * wide) + 0.03];
    box(k > 0 ? u + 0.006 : u - 0.06, k > 0 ? u + 0.06 : u - 0.006, y + 1.72, y + 2.38, n, s, dark);
  }
  const ramp = (three) => solid.ids[three[0]] === tread, sized = light(solid), cut = (list) => list.map((t) => ({ ...t, chart: solid.charts[t.chart] }));
  return { ...sized, solid: pack(solid, ramp), lamps, signs, treads: [...cut(treads), ...cut(others).map((t) => ({ ...t, turned: true }))] };
}
