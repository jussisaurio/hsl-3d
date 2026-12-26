import { headroom, mouth, post as usual, slanted } from "../domain/deep-ways.js";
import { light, pack, planes, sheet } from "../indoor-sheets.js";
import { rails } from "../domain/metro-way.js";
import { finish, reveal, stairKit } from "../metro-way-meshes.js";

// The ways from the street to a deep platform as triangles, with the lamps that light them,
// from a plan of domain/deep-ways.js. The houses on the platform are only their inside here,
// the outside belongs to the hall (metro-hall-meshes.js).
const { floor, wall, ceiling, steel, stone, dark, edge, lamp, brown, column, tread } = finish;
const texel = { [lamp]: 1e9, [edge]: 0.5, [finish.rubber]: 0.6, [floor]: 0.4, [ceiling]: 0.5, [wall]: 0.4, [brown]: 0.3, [column]: 0.5, [dark]: 0.6, [steel]: 0.5 };
const round = ([x, y, z]) => [-x, y, -z];

export function deepWayMeshes({ platform, rooms, doors, shafts, stairs, signs: names }) {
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
  for (const { points, floor: y, high, open, doors: own = {}, leaves, shops, bare = [], shut, plain, dark: black, roof = "ceiling", ground = "floor", power: bright, skew } of rooms) {
    const side = black ? dark : plain ? column : wall;
    const top = y + high, flat = (h, id, list) => quad(...list.map(([u, w]) => [u, h, w]), id);
    if (!shut) flat(y, finish[ground], points.toReversed());
    // Under a well the ceiling is open. Such a room is a box, and its wells lie in one row.
    const lids = stairs.filter(({ lid, well: [a, b, n] }) => Math.abs(lid - top) < 0.01 && a < points[1][0] && b > points[0][0] && n > points[0][1] && n < points[3][1]).map(({ well }) => well), over = finish[roof];
    if (lids.length) {
      const [[a, n], , [b, s]] = points, { down } = planes(quad);
      let from = a;
      for (const [p, q, r, t] of lids) { down(from, p, n, s, top, over); down(p, Math.min(q, b), n, r, top, over); down(p, Math.min(q, b), t, s, top, over); from = Math.min(q, b); }
      if (b > from) down(from, b, n, s, top, over);
    } else flat(top, over, points);
    for (let i = 0; i < 4; i++) {
      if (bare.includes(i)) continue;
      const p = points[i], q = points[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), [a, b] = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], along = (u, w) => (u - p[0]) * a + (w - p[1]) * b, holes = [];
      for (const [side, n, s, h = high] of open) if (side === i) holes.push((slanted(points, i) ? [n, s].map((v) => (v - p[i % 2]) / [a, b][i % 2]) : side % 2 ? [along(p[0], n), along(p[0], s)] : [along(n, p[1]), along(s, p[1])]).sort((x, y) => x - y).concat(y + h));
      // The reveal of an opening, up to the wall that the next part brings with it.
      for (const [side, n, s, h, deep] of open) if (side === i && deep) {
        const [t0, t1, h1] = holes.find((hole) => Math.abs(hole[2] - y - h) < 1e-9), at = (t, d, v) => [p[0] + a * t + b * d, v, p[1] + b * t - a * d];
        quad(at(t0, 0, y), at(t1, 0, y), at(t1, deep, y), at(t0, deep, y), floor); quad(at(t0, deep, h1), at(t1, deep, h1), at(t1, 0, h1), at(t0, 0, h1), steel);
        quad(at(t0, 0, y), at(t0, deep, y), at(t0, deep, h1), at(t0, 0, h1), steel); quad(at(t1, deep, y), at(t1, 0, y), at(t1, 0, h1), at(t1, deep, h1), steel);
      }
      for (const door of doors.filter(({ name }) => [own[i]].flat().includes(name))) {
        const t = along(...door.at(0, door.thick)), { half, height, thick } = door, h = y + height, at = (s, deep, v) => { const [u, w] = door.at(s, deep); return [u, v, w]; };
        holes.push([t - half, t + half, h]);
        // The door goes through the wall of the house.
        const four = (corners, id) => { const n = along(...door.at(1, 0)) > along(...door.at(0, 0)) ? corners : corners.toReversed(); quad(...n, id); };
        four([at(-half, thick, y), at(half, thick, y), at(half, 0, y), at(-half, 0, y)], stone);
        four([at(-half, thick, h), at(half, thick, h), at(half, 0, h), at(-half, 0, h)].toReversed(), steel);
        four([at(-half, 0, y), at(-half, thick, y), at(-half, thick, h), at(-half, 0, h)].toReversed(), steel);
        four([at(half, 0, y), at(half, thick, y), at(half, thick, h), at(half, 0, h)], steel);
      }
      if (leaves && i === 2) for (const u of leaves) {
        const [s, t] = [along(u, p[1]) - 0.5, along(u, p[1]) + 0.5], h = y + 2.15, [n, m] = [u - 0.5, u + 0.5], w = p[1];
        holes.push([s, t, h]);
        planes(quad).north(n, u - 0.01, y, h, w + 0.12, steel); planes(quad).north(u + 0.01, m, y, h, w + 0.12, steel); planes(quad).north(u - 0.01, u + 0.01, y, h, w + 0.12, dark);
        planes(quad).east(w, w + 0.12, y, h, n, steel); planes(quad).west(w, w + 0.12, y, h, m, steel); planes(quad).down(n, m, w, w + 0.12, h, steel); up(n, m, w, w + 0.12, y, stone);
      }
      wallFrom(p, q, y, top, side, holes);
      // Shops that the map does not name have fronts that are shut and bare: panes in steel
      // frames, a hand's breadth before the wall.
      if (Array.isArray(shops) ? shops.includes(i) : shops && !(i % 2)) for (let s = 1.6; s + 5 < l; s += 5.6) {
        wallFrom([p[0] + a * s, p[1] + b * s], [p[0] + a * (s + 4.8), p[1] + b * (s + 4.8)], y + 0.12, y + 2.75, dark, [], -0.05);
        for (const [f, t, g, h] of [[0, 4.8, 0.02, 0.12], [0, 4.8, 2.75, 2.85], [-0.06, 0, 0.02, 2.85], [2.37, 2.43, 0.12, 2.75], [4.8, 4.86, 0.02, 2.85]]) wallFrom([p[0] + a * (s + f), p[1] + b * (s + f)], [p[0] + a * (s + t), p[1] + b * (s + t)], y + g, y + h, steel, [], -0.07);
      }
    }
    // Lamps in rows along the longer side.
    const us = points.map(([u]) => u), ws = points.map(([, w]) => w), [u0, u1, w0, w1] = [Math.max(us[0], us[3]), Math.min(us[1], us[2]), Math.max(ws[0], ws[1]), Math.min(ws[2], ws[3])];
    const rows = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n }, (_, i) => a + (b - a) * (i + 0.5) / n); }, power = bright ?? (high > 4 ? 1.7 : 1);
    // A slanted passage has one line of them along its middle, from the side `skew` to the opposite one.
    if (skew !== undefined) {
      const [p, q] = [skew, (skew + 2) % 4].map((i) => [0, 1].map((k) => (points[i][k] + points[(i + 1) % 4][k]) / 2)), l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], at = (t, o) => [p[0] + d[0] * t - d[1] * o, top - 0.02, p[1] + d[1] * t + d[0] * o];
      for (const t of rows(0, l, 3)) {
        quad(at(t - 1.2, -0.07), at(t + 1.2, -0.07), at(t + 1.2, 0.07), at(t - 1.2, 0.07), lamp);
        for (const s of [-0.8, 0, 0.8]) { const [u, , w] = at(t + s, 0); lamps.push([u, top - 0.08, w, 1.6 * power, 0, -1]); }
      }
    } else if (u1 - u0 > w1 - w0) for (const w of rows(w0, w1, 3.4)) for (const u of rows(u0, u1, 3.6)) tube(u - 1.2, u + 1.2, w - 0.07, w + 0.07, top - 0.02, power);
    else for (const u of rows(u0, u1, 3.4)) for (const w of rows(w0, w1, 3.6)) tube(u - 0.07, u + 0.07, w - 1.2, w + 1.2, top - 0.02, power);
  }
  // The gates to the buses: a door in a frame of concrete before a wall of dark glass.
  for (const { points, floor: y, gates = {} } of rooms) for (const [side, us] of Object.entries(gates)) {
    const k = +side ? -1 : 1, w = points[side][1], out = (d) => w + k * d, faces = planes(quad), front = k > 0 ? faces.south : faces.north;
    const slab = (a, b, d) => [a, b, Math.min(w, out(d)), Math.max(w, out(d))];
    for (const u of us) {
      front(u - 1, u - 0.62, y, y + 2.7, out(0.6), stone); front(u + 0.62, u + 1, y, y + 2.7, out(0.6), stone); front(u - 0.62, u + 0.62, y + 2.2, y + 2.7, out(0.6), stone);
      faces.west(...slab(0, 0, 0.6).slice(2), y, y + 2.7, u - 1, stone); faces.east(...slab(0, 0, 0.6).slice(2), y, y + 2.7, u + 1, stone);
      faces.east(...slab(0, 0, 0.6).slice(2), y, y + 2.2, u - 0.62, stone); faces.west(...slab(0, 0, 0.6).slice(2), y, y + 2.2, u + 0.62, stone);
      up(...slab(u - 1, u + 1, 0.6), y + 2.7, stone); faces.down(...slab(u - 0.62, u + 0.62, 0.6), y + 2.2, stone);
      // The band over the door, and the posts of its two leaves.
      front(u - 0.6, u + 0.6, y + 2.27, y + 2.6, out(0.61), dark);
      for (const [a, b] of [[-0.62, -0.56], [-0.03, 0.03], [0.56, 0.62]]) front(u + a, u + b, y, y + 2.2, out(0.03), steel);
    }
    // Steel posts and a rail between them.
    const [a, b] = [points[0][0], points[1][0]], edges = [a, ...us.flatMap((u) => [u - 1, u + 1]), b];
    for (let i = 0; i < edges.length; i += 2) {
      const [p, q] = [edges[i], edges[i + 1]];
      if (q - p < 0.4) continue;
      front(p + 0.05, q - 0.05, y + 0.92, y + 0.98, out(0.06), steel); front(p + 0.05, q - 0.05, y + 2.6, y + 2.7, out(0.05), steel);
      for (let n = Math.max(1, Math.round((q - p) / 2)), j = 1; j < n; j++) { const u = p + (q - p) * j / n; front(u - 0.03, u + 0.03, y, y + 3.35, out(0.03), steel); }
    }
  }
  for (const { floor: y, high, columns = [], dark: black } of rooms) for (const [u, w, post = usual] of columns) {
    const ring = (h, r) => Array.from({ length: 17 }, (_, i) => { const a = Math.PI * i / 8, n = [Math.cos(a), 0, Math.sin(a)]; return [[u + r * n[0], h, w + r * n[2]], n]; });
    solid.strip([ring(y + (black ? 0.9 : 0), post - 0.03), ring(y + high, post - 0.03)], post > usual ? stone : column);
    if (black) solid.strip([ring(y, post), ring(y + 0.92, post)], steel);
  }
  for (const [k, one] of [[1, kit], [-1, backKit]]) one.movingStairs([...shafts, ...stairs].filter((s) => s.k === k).map((s) => s.flight));
  for (const { k, flight: f, roof, lid, past, well: [a, b, n, s], block } of stairs) {
    const top = f.high + roof, { north, south, east, west, down } = planes(quad), low = k < 0 ? a : b;
    // The well: its walls stand on the ceiling below, the side to the upper room is open.
    south(a, b, lid, top, n, column); north(a, b, lid, top, s, column); down(a, b, n, s, top, finish.vault);
    (k > 0 ? east : west)(n, s, lid, top, k > 0 ? a : b, column);
    if (f.high > lid) (k > 0 ? west : east)(n, s, lid, f.high, low, column);
    // Behind the wall of the room below, the escalator goes on in a trough.
    if (past !== undefined) { up(past, b, n, s, lid - 1.2, dark); south(past, b, lid - 1.2, lid, n, column); north(past, b, lid - 1.2, lid, s, column); }
    else (k > 0 ? east : west)(block[2], block[3], f.low, lid, k > 0 ? block[1] : block[0], steel);
    for (const u of [0.25, 0.75].map((t) => a + (b - a) * t)) tube(u - 1.2, u + 1.2, (n + s) / 2 - 0.07, (n + s) / 2 + 0.07, top - 0.02, 2);
  }
  for (const { k, flight: f, front, inner, middle, spring, rise, dark: black, barrel, arched, flush, steel: bare } of shafts) {
    const side = k > 0 ? { ...solid, kit } : { ...back, kit: backKit }, foot = k * front + (inner || flush ? 0 : reveal), [north, south] = f.walls;
    if (black) { darkShaft(f, foot, side, k > 0 ? lamps : turnedLamps); continue; }
    // Enamelled walls and a plain vault, as in the other stations.
    if (arched) { rockShaft(f, foot, { north, south, middle: k * middle, spring, rise }, side, k > 0 ? lamps : turnedLamps); continue; }
    side.kit.vaultOver(f, { north, south, middle: k * middle, spring, rise }, [f.from, barrel ? undefined : headroom], [foot, mouth], barrel ? {} : { lids: true, before: 0, lines: bare ?? 1 });
    if (bare) f.glow = steel;
    planes(side.quad).up(foot, f.to, north, south, f.low, floor);
    if (!barrel) coverEnds(f, side.quad);
    if (barrel) barrelOver(f, { ...barrel, middle: k * middle, half: (south - north) / 2, spring, rise, wide: barrel.half }, side);
  }
  // The half tube with tiles that stands in the room over the top of the escalators. It goes
  // down with them, so its back sinks into the floor.
  function barrelOver(f, { middle, wide, high, half, spring, rise }, { strip, quad: four }) {
    const y = f.high, sunk = (u) => y - f.height(u), end = f.begin - high / Math.tan(Math.PI / 6), us = [f.from, ...Array.from({ length: 9 }, (_, i) => f.begin + (end + 0.05 - f.begin) * i / 8)];
    const parts = 20, rows = us.map((u) => {
      const low = Math.asin(sunk(u) / high), lean = u < f.begin ? Math.tan(Math.PI / 6) : 0;
      return Array.from({ length: parts + 1 }, (_, i) => {
        const a = low + (Math.PI - 2 * low) * i / parts, up = high * Math.sin(a), v = -wide * Math.cos(a), n = [-lean * up / high ** 2, up / high ** 2, v / wide ** 2], l = Math.hypot(...n);
        return [[u, y + Math.max(0, up - sunk(u)), middle + v], n.map((x) => x / l)];
      });
    });
    strip(rows, brown);
    // Light over it for the ceiling, which it would keep dark.
    for (let i = 1; i < 6; i += 2) for (const k of [-1, 1]) lamps.push([us[i], y + 4.35 - sunk(us[i]) / 2, middle + 1.6 * k, 0.9, 0, 1]);
    // The floor beside it.
    for (let i = 1; i < rows.length; i++) for (const k of [0, parts]) {
      const [[a], [b]] = [rows[i][k], rows[i - 1][k]], out = middle + (k ? wide : -wide), c = [[a[0], y, out], [b[0], y, out], [b[0], y, b[2]], [a[0], y, a[2]]];
      if (Math.abs(b[2] - out) + Math.abs(a[2] - out) > 1e-6) four(...(k ? c : [c[1], c[0], c[3], c[2]]), floor);
    }
    const [first, last] = [rows.at(-1)[0][0], rows.at(-1)[parts][0]], back = rooms.find(({ shut }) => shut).points[0][0];
    four([back, y, middle + wide], [first[0], y, middle + wide], [first[0], y, middle - wide], [back, y, middle - wide], floor);
    four([first[0], y, last[2]], [first[0] + 0.05, y, last[2]], [first[0] + 0.05, y, first[2]], [first[0], y, first[2]], floor);
    // The ring of concrete at its open end, between the vault inside and the tiles.
    // It has the corners of both, or a crack stays open between their chords.
    const tiles = rows[0].map(([[, o, w]]) => [w - middle, o - y]), vault = [[-half, 0], ...Array.from({ length: 15 }, (_, i) => { const q = Math.PI * i / 14; return [-half * Math.cos(q), spring + rise * Math.sin(q)]; }), [half, 0]];
    // Where the line from the middle of the floor towards v, o crosses a row of corners.
    const crossing = (line, [v, o]) => {
      for (let i = 1; i < line.length; i++) {
        const [[a, b], [c, d]] = [line[i - 1], line[i]], here = a * o - b * v, there = c * o - d * v;
        if (here * there > 0 || here === there) continue;
        const t = here / (here - there), at = [a + (c - a) * t, b + (d - b) * t];
        if (at[0] * v + at[1] * o > 0) return [f.from, y + at[1], middle + at[0]];
      }
    };
    const angle = ([v, o]) => Math.atan2(o, -v), ring = [...tiles, ...vault].sort((p, q) => angle(p) - angle(q)).filter((p, i, all) => !i || angle(p) - angle(all[i - 1]) > 1e-6).map((p) => [vault, tiles].map((line) => [crossing(line, p), [1, 0, 0]]));
    strip(ring.toReversed(), stone);
  }
  // The covers stand out into the hall, where one can look at them from the side.
  function coverEnds(f, four) {
    const [n, s] = f.walls, end = f.from + rails - 0.445, top = f.high + 0.9, { north, south } = planes(four);
    north(f.from, end, f.high, top, n, steel); south(f.from, end, f.high, top, s, steel);
  }
  // Bare rock with arches of steel, between which rows of lamps hang across.
  function rockShaft(f, foot, form, { quad: four, kit }, lamps) {
    const { north: n, south: s, middle, spring, rise } = form, half = (s - n) / 2 - 0.12, h = (u) => f.height(u), faces = planes(four);
    kit.vaultOver(f, form, [f.from, headroom], [foot, mouth], { walls: stone, over: stone, lines: false, before: 0 });
    faces.up(foot, f.to, n, s, platform, floor);
    coverEnds(f, four);
    const parts = 10, arch = Array.from({ length: parts + 1 }, (_, i) => { const q = Math.PI * i / parts; return [middle - half * Math.cos(q), spring + (rise - 0.12) * Math.sin(q)]; });
    for (let u = f.from - 1.6; u > foot + 0.6; u -= 3.2) {
      const y = h(u), points = [[n + 0.12, 0.5], ...arch, [s - 0.12, 0.5]].map(([w, o]) => [u, y + o, w]);
      for (let i = 1; i < points.length; i++) kit.bar(points[i - 1], points[i], 0.05, finish.beam);
      const v = u - 1.6, over = h(v) + spring + 0.62;
      if (v < foot + 0.4) continue;
      faces.down(v - 0.32, v + 0.32, n + 1.3, s - 1.3, over, finish.beam); faces.up(v - 0.32, v + 0.32, n + 1.3, s - 1.3, over + 0.08, finish.beam);
      faces.east(n + 1.3, s - 1.3, over, over + 0.08, v + 0.32, finish.beam); faces.west(n + 1.3, s - 1.3, over, over + 0.08, v - 0.32, finish.beam);
      for (const w of [-1.8, 0, 1.8]) {
        faces.down(v - 0.09, v + 0.09, middle + w - 0.75, middle + w + 0.75, over - 0.01, lamp);
        lamps.push([v, over - 0.08, middle + w, 1.9, 0, -1], [v, over + 0.2, middle + w, 0.7, 0, 1]);
      }
    }
  }
  // Black walls with a row of spots, and over them a pale ceiling in waves that hangs free
  // and catches their light.
  function darkShaft(f, foot, { strip, quad: four, kit }, lamps) {
    const [n, s] = f.walls, high = 3.05, over = high + 0.75, faces = planes(four), h = (u) => f.height(u);
    const path = [f.from, f.begin, f.end, foot];
    for (let i = 1; i < path.length; i++) {
      const [u, v] = [path[i - 1], path[i]];
      for (const [w, k] of [[n, 1], [s, -1]]) { const c = [[v, h(v) - 0.05, w], [u, h(u) - 0.05, w], [u, h(u) + over, w], [v, h(v) + over, w]]; four(...(k > 0 ? c : [c[1], c[0], c[3], c[2]]), dark); }
      four([v, h(v) + over, n], [u, h(u) + over, n], [u, h(u) + over, s], [v, h(v) + over, s], dark);
    }
    for (const [w, k] of [[n, 1], [s, -1]]) for (let u = f.from - 1.2; u > foot + 1; u -= 1.9) {
      const at = w + k * 0.3, y = h(u) + 1.95, head = [u, y + 0.1, at + k * 0.08];
      kit.bar([u, y - 0.12, w + k * 0.12], head, 0.055, steel);
      const [a, b] = [at + k * 0.03, at + k * 0.13], [p, q] = [Math.min(a, b), Math.max(a, b)];
      faces.up(u - 0.05, u + 0.05, p, q, y + 0.115, lamp);
      (k > 0 ? faces.south : faces.north)(u - 0.05, u + 0.05, y + 0.02, y + 0.115, k > 0 ? q : p, lamp);
      lamps.push([u, y + 0.2, at + k * 0.1, 2.1, 0, 1], [u - 0.95, h(u - 0.95) + 2.15, at + k * 0.1, 2.1, 0, 1], [u, y, at + k * 0.15, 0.8, 0, -1]);
    }
    const fine = [], wave = (u) => 0.22 * Math.sin((u - foot) * Math.PI / 5.5);
    for (let u = f.from; u > foot + 0.01; u -= 0.9) fine.push(u);
    fine.push(foot);
    const line = (u) => h(u) + high + wave(u), rows = fine.map((u) => { const slope = (line(u + 0.05) - line(u - 0.05)) / 0.1, l = Math.hypot(1, slope), m = [slope / l, -1 / l, 0]; return Array.from({ length: 5 }, (_, i) => [[u, line(u), n + 0.8 + (s - n - 1.6) * i / 4], m]); });
    for (let i = 0; i < rows.length - 1; i += 24) strip(rows.slice(i, i + 25).toReversed(), finish.vault);
    // Over the openings to the ticket hall and to the platform.
    faces.west(n, s, h(f.from) + headroom, h(f.from) + over, f.from - 0.01, dark);
    faces.east(n, s, platform + mouth, platform + over, foot + 0.01, dark);
    faces.up(foot, f.to, n, s, platform, floor);
  }
  lamps.push(...turnedLamps.map(([u, y, w, ...rest]) => [-u, y, -w, ...rest]));

  // The name of the station before whoever comes up, in its case.
  for (const { at: [u, z, y], way: k } of names) {
    const wide = 4.8;
    signs.push({ at: [u, y + 1.75, z], way: [0, k], size: [wide, 0.6], row: 0 });
    const [n, s] = [Math.min(z, z + k * wide) - 0.03, Math.max(z, z + k * wide) + 0.03];
    box(k > 0 ? u + 0.006 : u - 0.06, k > 0 ? u + 0.06 : u - 0.006, y + 1.72, y + 2.38, n, s, dark);
  }
  const ramp = (three) => solid.ids[three[0]] === tread, sized = light(solid), cut = (list) => list.map((t) => ({ ...t, chart: solid.charts[t.chart] }));
  return { ...sized, solid: pack(solid, ramp), lamps, signs, treads: [...cut(treads), ...cut(others).map((t) => ({ ...t, turned: true }))] };
}
