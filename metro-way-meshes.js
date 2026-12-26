import { columns, cut, deck, doorways, flights, gallery, hall, house, levels, lobbies, long, lowShop, mouths, necks, passage, rails, shaft, ringDoors, shaftEnd, short, stair, underHall } from "./domain/metro-way.js";
import { light, pack, planes, sheet } from "./indoor-sheets.js";

// The way down to the metro as triangles, in the local metres of
// domain/metro-way.js, with the lamps that light it. No two surfaces lie in one
// place, or they flicker: tests/metro-way.test.js looks for that.
export const finish = { floor: 0, wall: 1, ceiling: 2, beam: 3, lamp: 4, steel: 5, rubber: 6, stone: 7, glass: 8, column: 9, brown: 10, ribbed: 11, vault: 12, dark: 13, edge: 14, tread: 15, rock: 16, guard: 17, tiled: 18, tiles: 19, folded: 20 };
const { guard: guardFinish, floor, wall, ceiling, beam, lamp, steel, rubber, stone, glass, column, brown, ribbed, vault, dark, edge, tread } = finish;
const texel = { [lamp]: 1e9, [glass]: 1e9, [edge]: 0.5, [rubber]: 0.6, [ribbed]: 0.35, [brown]: 0.3 };

// So deep is the frame that a hall draws round an opening in its wall. A way begins behind it.
export const reveal = 0.16;
// Walls, lamps and rails, escalators with all that belongs to them, for any flight() of domain/metro-way.js, and
// the shaft of long ones. `f.walls` are the walls beside a flight, else it stands free.
// `glow` is the finish between the handrails.
export function stairKit(solid, treads, lamps, glow = dark) {
  const { quad, strip } = solid, { up, east, west, box } = planes(quad);
  // A wall in either direction, `faces` along the axis it looks at. Holes go
  // [from, to, top] and start at the floor.
  function wallOf(kind, a, b, y0, y1, at, id, holes = []) {
    let from = a;
    for (const [p, q, top] of [...holes].sort((x, y) => x[0] - y[0])) {
      if (p > from) kind(from, p, y0, y1, at, id);
      if (top < y1) kind(p, q, top, y1, at, id);
      from = q;
    }
    if (b > from) kind(from, b, y0, y1, at, id);
  }
  // A tube along u or w, close under the ceiling, and its light.
  function tube(u0, u1, w0, w1, y, power = 1) {
    box(u0, u1, y - 0.07, y, w0, w1, lamp);
    const alongU = u1 - u0 > w1 - w0, length = Math.max(u1 - u0, w1 - w0), n = Math.max(1, Math.round(length / 0.7));
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; lamps.push([alongU ? u0 + (u1 - u0) * t : (u0 + u1) / 2, y - 0.1, alongU ? (w0 + w1) / 2 : w0 + (w1 - w0) * t, power * length / n, 0, -1]); }
  }
  // A thin bar from one point to another.
  function bar(a, b, r, id) {
    const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d), t = d.map((v) => v / l), side = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [t[2], 0, -t[0]], k = Math.hypot(...side), s = side.map((v) => v / k), h = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]];
    const ring = (p) => Array.from({ length: 7 }, (_, i) => { const q = -Math.PI * i / 3, n = s.map((v, j) => v * Math.cos(q) + h[j] * Math.sin(q)); return [p.map((v, j) => v + n[j] * r), n]; });
    strip([ring(a), ring(b)], id);
  }
  // Where the covers of each lane end, and the outer ones of a flight.
  function covers(f) { return f.lanes.map(({ w, way }) => [w - f.half - (way ? 0.19 : 0), w + f.half + (way ? 0.19 : 0)]); }
  function sides(f) { const all = covers(f); return [all[0][0], all.at(-1)[1]]; }
  // Handrails turn down round a half circle at both ends.
  const bend = 0.445;
  // Escalators. What runs along with the steps follows this line.
  const line = (f, over = rails - bend) => [f.from + over, f.begin, f.end, f.to - over].map((u) => [u, f.height(u)]);
  // One face along the flight between two edges [w, over the steps].
  const along = (path, [w0, y0], [w1, y1], id) => { for (let i = 1; i < path.length; i++) { const [[u, y], [v, z]] = [path[i - 1], path[i]]; quad([v, z + y0, w0], [u, y + y0, w0], [u, y + y1, w1], [v, z + y1, w1], id); } };
  function movingStairs(flights) {
  for (const f of flights) {
    const path = line(f), n = 60, last = path.at(-1);
    for (const lane of f.lanes) {
      const { w, way } = lane;
      if (way) {
        // The light on the steps is baked on a ramp, which is not drawn itself.
        const chart = solid.charts.length;
        strip(Array.from({ length: n + 1 }, (_, i) => { const u = f.from + (f.to - f.from) * i / n; return [[[u, f.height(u), w - f.half], [0.5, 0.866, 0].map((v, k) => (k ? v : -v))], [[u, f.height(u), w + f.half], [-0.5, 0.866, 0]]]; }), tread);
        treads.push({ flight: flights.indexOf(f), way, w, half: f.half, steps: Math.ceil((f.from - f.to) / f.depth), chart });
        for (const u of [f.from, f.to]) { const sign = u === f.from ? 1 : -1; up(Math.min(u + sign * 0.03, u + sign * 0.6), Math.max(u + sign * 0.03, u + sign * 0.6), w - f.half, w + f.half, f.height(u) + 0.012, steel); up(u - 0.03, u + 0.03, w - f.half, w + f.half, f.height(u) + 0.012, edge); }
      } else for (let i = 0, { stones = 24 } = f; i < stones; i++) {
        const run = f.run / stones, u = f.begin - i * run, y = f.high - (i + 1) * (f.high - f.low) / stones;
        // On stairs that stand on a floor the lowest step is that floor.
        if (!f.stones || i < stones - 1) up(u - run, u, w - f.half, w + f.half, y, stone);
        west(w - f.half, w + f.half, y, y + (f.high - f.low) / stones, u, stone);
        if (!i) { up(u, f.from, w - f.half, w + f.half, f.high, stone); if (!f.stones) up(f.to, f.end, w - f.half, w + f.half, f.low, stone); }
      }
      for (const s of [-1, 1]) {
        const at = (d) => w + s * (f.half + d), face = (p, q, id) => (s > 0 ? along(path, q, p, id) : along(path, p, q, id));
        if (way) {
          // Down past the corners of the steps, or one sees under them.
          face([at(0), -0.2], [at(0), 0.22], steel); face([at(0), 0.22], [at(0.05), 0.26], steel); face([at(0.05), 0.26], [at(0.07), 0.9], f.glow ?? glow);
          face([at(0.07), 0.9], [at(0.19), 0.9], steel);
          for (const [p, q] of [[[at(0.085), 0.9], [at(0.085), 0.99]], [[at(0.085), 0.99], [at(0.165), 0.99]], [[at(0.165), 0.99], [at(0.165), 0.9]]]) face(p, q, rubber);
          for (const [u, y] of [path[0], last]) {
            const e = u === path[0][0] ? 1 : -1, arc = Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return [Math.sin(a) * e, Math.cos(a)]; });
            const curve = (r, d, n) => arc.map(([p, q]) => [[u + p * r, y + 0.99 - bend + q * r, at(d)], n ?? [p, q, 0]]), inside = [0, 0, -s], outside = [0, 0, s];
            const facing = (rows, turned) => strip(turned ? rows.reverse() : rows, rubber), turned = e * s > 0;
            facing([curve(bend, 0.085), curve(bend, 0.165)], !turned);
            for (const [d, n, flip] of [[0.07, inside, turned], [0.19, outside, !turned]]) { const rows = [curve(0.001, d, n), curve(bend - 0.04, d, n)]; strip(flip ? rows : rows.reverse(), steel); }
            const rim = [curve(bend - 0.04, 0.07), curve(bend - 0.04, 0.19)]; strip(turned ? rim : rim.reverse(), steel);
            for (const [d, n, flip] of [[0.085, inside, turned], [0.165, outside, !turned]]) { const rows = [curve(bend - 0.05, d, n), curve(bend, d, n)]; strip(flip ? rows : rows.reverse(), rubber); }
          }
        }
      }
    }
    // The covers between two lanes, and from the outer ones to the wall or down to the floor.
    const edges = covers(f);
    for (let i = 1; i < edges.length; i++) {
      const [p, q] = [edges[i - 1][1], edges[i][0]];
      along(path, [q, 0.9], [p, 0.9], steel);
      east(p, q, f.high, f.high + 0.9, path[0][0], steel); west(p, q, f.low, f.low + 0.9, last[0], steel);
    }
    const [first, final] = sides(f);
    if (f.walls) { const [north, south] = f.walls; along(path, [first, 0.9], [north, 0.9], steel); along(path, [south, 0.9], [final, 0.9], steel); for (const [p, q] of [[north, first], [final, south]]) { east(p, q, f.high, f.high + 0.9, path[0][0], steel); west(p, q, f.low, f.low + 0.9, last[0], steel); } }
    else for (let i = 1; i < path.length; i++) {
      const [[u, y], [v, z]] = [path[i - 1], path[i]];
      quad([u, f.low, first], [v, f.low, first], [v, z + 0.9, first], [u, y + 0.9, first], steel); quad([v, f.low, final], [u, f.low, final], [u, y + 0.9, final], [v, z + 0.9, final], steel);
    }
    // The stair in the middle has the sides of its neighbours.
    for (const { w, way } of f.lanes) if (!way) for (const s of [-1, 1]) { const a = w + s * f.half; if (s > 0) along(path, [a, 0.9], [a, -0.25], steel); else along(path, [a, -0.25], [a, 0.9], steel); }
  }
  }
  // The shaft of long escalators: walls that go down with them and a vault. It begins and
  // ends at [u, how high the flat ceiling is that it meets there].
  function vaultOver(long, { north: n, south: s, middle, spring, rise }, [top, head], [foot, low], { walls: skin = wall, over = vault, lines = true, lids = false, before = 0.01 } = {}) {
    const { high: lower, low: platform } = long, half = (s - n) / 2, parts = 14;
    const path = [top, long.begin, long.end, foot].map((u) => [u, long.height(u)]);
    along(path, [n, 0], [n, spring], skin); along(path, [s, spring], [s, 0], skin);
    const curve = Array.from({ length: parts + 1 }, (_, i) => { const q = Math.PI * i / parts, c = Math.cos(q), d = Math.sin(q), l = Math.hypot(c / half, d / rise); return [middle - half * c, spring + rise * d, [c / half / l, -d / rise / l]]; });
    for (let i = 1; i < path.length; i++) {
      const [[u, y], [v, z]] = [path[i - 1], path[i]], lean = Math.atan2(z - y, u - v), pieces = Math.max(1, Math.round((u - v) / 5));
      strip(Array.from({ length: pieces + 1 }, (_, k) => { k = pieces - k; const t = k / pieces, x = u + (v - u) * t, h = y + (z - y) * t; return curve.map(([w, o, [nw, ny]]) => [[x, h + o, w], [ny * Math.sin(lean), ny * Math.cos(lean), nw]]); }), over);
    }
    up(long.from, top, n, s, lower, floor);
    // Where the vault meets the flat ceiling of the hall's door and of the house.
    for (const [u, y, flat, turn] of [[top - before, lower, head, -1], [foot, platform, low, 1]]) {
      if (flat === undefined) continue;
      // Above and below the flat line the two sides look in opposite directions.
      for (const above of [false, true]) {
        const some = curve.map(([w, o]) => [w, above ? Math.max(o, flat) : Math.min(o, flat)]), faces = above ? turn : -turn;
        const rows = [some.map(([w, o]) => [[u, y + o, w], [faces, 0, 0]]), some.map(([w]) => [[u, y + flat, w], [faces, 0, 0]])];
        strip((faces > 0) === above ? rows.reverse() : rows, wall);
      }
    }
    // Lines of light on both sides of the vault.
    if (lines) for (let u = top - 1; u > foot + 1.6; u -= 1.9) for (const w of [n + 0.5, s - 0.5]) {
      const y = long.height(u) + spring + 0.42, z = long.height(u - 1.5) + spring + 0.42;
      quad([u - 1.5, z, w - 0.08], [u, y, w - 0.08], [u, y, w + 0.08], [u - 1.5, z, w + 0.08], lamp);
      quad([u - 1.5, z, w + 0.08], [u, y, w + 0.08], [u, y + 0.1, w + 0.08], [u - 1.5, z + 0.1, w + 0.08], steel); quad([u, y, w - 0.08], [u - 1.5, z, w - 0.08], [u - 1.5, z + 0.1, w - 0.08], [u, y + 0.1, w - 0.08], steel);
      if (lids) {
        const end = (v, h) => [[v, h, w + 0.08], [v, h, w - 0.08], [v, h + 0.1, w - 0.08], [v, h + 0.1, w + 0.08]];
        quad([u - 1.5, z + 0.1, w + 0.08], [u, y + 0.1, w + 0.08], [u, y + 0.1, w - 0.08], [u - 1.5, z + 0.1, w - 0.08], steel);
        quad(...end(u, y), steel); quad(...end(u - 1.5, z).reverse(), steel);
      }
      for (const t of [0.25, 0.75]) lamps.push([u - 1.5 * t, y + (z - y) * t - 0.04, w, 0.85 * lines, 0, -1], [u - 1.5 * t, y + (z - y) * t + 0.14, w, 0.55 * lines, 0, 1]);
    }
  }
  return { wallOf, tube, bar, sides, movingStairs, vaultOver };
}

export function wayMeshes() {
  const solid = sheet(texel, 0.2), clear = sheet(texel), lamps = [], signs = [], treads = [];
  const { quad, strip } = solid, { north, south, east, west, up, down, box } = planes(quad);
  const { wallOf, tube, bar, sides, movingStairs, vaultOver } = stairKit(solid, treads, lamps);
  const { tunnel, deck: upper, compass: lower, platform } = levels;

  // The passages behind the entrances.
  for (const [i, m] of mouths.entries()) {
    const { west: a, east: b, north: n, south: s, ceiling: top } = lobbies[i], neck = necks[i], open = m.out > 0 ? a : b, shut = m.out > 0 ? b : a;
    // The floor from the last step to the passage.
    const start = open, end = Math.abs(m.foot - tunnel) < 0.03 ? open : open + m.out * 4;
    const slope = (from, to, w0, w1) => { const [p, q] = [Math.min(from, to), Math.max(from, to)]; quad([p, m.floor(p), w1], [q, m.floor(q), w1], [q, m.floor(q), w0], [p, m.floor(p), w0], floor); };
    // The lowest steps still lie on it, so in their lanes it begins behind them.
    const foot = m.at(shaftEnd.steps), level = end === start ? foot : end, bounds = [n, ...m.lanes.flatMap((lane) => [lane.w - lane.half, lane.w + lane.half]).sort((p, q) => p - q), s];
    for (let k = 1; k < bounds.length; k++) if (k % 2) slope(start, foot, bounds[k - 1], bounds[k]);
    if (end !== start) slope(foot, end, n, s);
    if (m.out > 0) up(level, b, n, s, tunnel, floor); else up(a, level, n, s, tunnel, floor);
    up(neck.west, neck.east, s, neck.south, tunnel, floor);
    down(a, b, n, s, top, ceiling); down(neck.west, neck.east, s, neck.south, top, ceiling);
    const wallsFrom = m.at(shaftEnd.walls), [wa, wb] = m.out > 0 ? [wallsFrom, b] : [a, wallsFrom];
    south(wa, wb, m.foot - 0.05, top, n, wall);
    wallOf(north, wa, wb, m.foot - 0.05, top, s, wall, [[neck.west, neck.east, top]]);
    (m.out > 0 ? west : east)(n, s, tunnel, top, shut, wall);
    // What closes the shaft over the passage, seen from its steps.
    (m.out > 0 ? west : east)(n, s, top, m.street - 0.1, open, dark);
    east(s, neck.south, tunnel, top, neck.west, wall); west(s, neck.south, tunnel, top, neck.east, wall);
    for (const w of [n + 0.9, s - 0.9]) tube(Math.min(open, shut) + 0.5, Math.max(open, shut) - 0.5, w - 0.06, w + 0.06, top - 0.03, 1.1);
  }
  {
    const { west: a, east: b, north: n, south: s, ceiling: top } = passage;
    up(a, b, n, s, tunnel, floor); down(a, b, n, s, top, ceiling);
    wallOf(south, a, b, tunnel, top, n, wall, [...necks, underHall].map((k) => [k.west, k.east, top]));
    wallOf(north, a, b, tunnel, top, s, wall, [[stair.west, stair.east, top], [...ringDoors.arm, top]]);
    // The mapped passages that lead on are closed off here.
    east(n, s, tunnel, top, a, ribbed); west(n, s, tunnel, top, b, ribbed);
    for (const w of [n + 1.5, s - 1.5]) for (let u = a + 0.6; u < b - 2; u += 3.1) tube(u, u + 2.5, w - 0.07, w + 0.07, top - 0.03, 1.15);
  }
  {
    const { west: a, east: b, north: n, south: s, from, steps, tread: deep, drop, ceiling: top } = stair, rise = (tunnel - upper) / steps, end = from + steps * deep;
    // Each step ends in a bright edge, the first one on the floor over it.
    const lip = 0.05;
    up(a, b, n, from - lip, tunnel, floor); up(a, b, from - lip, from, tunnel, edge); up(a, b, end, s, upper, floor);
    for (let i = 0; i < steps; i++) {
      const w = from + i * deep, y = tunnel - (i + 1) * rise;
      south(a, b, y, y + rise, w, stone); if (i === steps - 1) up(a, b, w, w + deep, y, stone); else { up(a, b, w, w + deep - lip, y, stone); up(a, b, w + deep - lip, w + deep, y, edge); }
    }
    down(a, b, n, drop, passage.ceiling, ceiling); down(a, b, drop, s, top, ceiling); north(a, b, top, passage.ceiling, drop, wall);
    for (const [face, u, side] of [[east, a, 1], [west, b, -1]]) {
      face(n, drop, upper, passage.ceiling, u, wall); face(drop, s, upper, top, u, wall);
      // A rail on each side.
      for (const [w0, w1, y0, y1] of [[n + 0.4, from, tunnel, tunnel], [from, end, tunnel, upper], [end, s - 0.4, upper, upper]]) bar([u + side * 0.09, y0 + 0.92, w0], [u + side * 0.09, y1 + 0.92, w1], 0.022, steel);
    }
    for (const u of [a + 1.2, b - 1.2]) { tube(u - 0.07, u + 0.07, n + 0.6, drop - 0.5, passage.ceiling - 0.03, 1); tube(u - 0.07, u + 0.07, drop + 0.4, s - 0.3, top - 0.03, 1); }
  }
  const post = (u, w, y0, y1, r, id, n = 20) => strip([y1, y0].map((y) => Array.from({ length: n + 1 }, (_, i) => { const q = -Math.PI * 2 * i / n; return [[u + r * Math.cos(q), y, w + r * Math.sin(q)], [Math.cos(q), 0, Math.sin(q)]]; })), id);
  // Glass with a steel rail, along a line on the floor.
  // Where two of them meet, only one has a post: `first` is 1 to leave it out.
  function guard(p, q, y, first = 0) {
    const pane = [p, q].map(([u, w]) => [u, w]), length = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(length / 1.6));
    clear.quad([pane[0][0], y + 0.08, pane[0][1]], [pane[1][0], y + 0.08, pane[1][1]], [pane[1][0], y + 0.98, pane[1][1]], [pane[0][0], y + 0.98, pane[0][1]], glass);
    bar([p[0], y + 1.05, p[1]], [q[0], y + 1.05, q[1]], 0.03, steel);
    for (let i = first; i <= n; i++) { const u = p[0] + (q[0] - p[0]) * i / n, w = p[1] + (q[1] - p[1]) * i / n; box(u - 0.02, u + 0.02, y, y + 1.05, w - 0.02, w + 0.02, steel); }
  }
  {
    const { west: a, east: b, north: n, south: s, ceiling: top } = deck;
    up(cut.east, b, n, s, upper, floor); up(a, cut.east, n, cut.north, upper, floor); up(a, cut.east, cut.south, s, upper, floor);
    down(a, b, n, s, top, ceiling);
    wallOf(south, a, b, upper, top, n, wall, [[...ringDoors.north, top], [stair.west, stair.east, top]]);
    west(n, s, upper, top, b, wall);
    // Over the part of the deck north of the hall there is a wall to the west.
    east(ringDoors.west[1], hall.north, upper, top, a, wall);
    guard([a, hall.north], [a, cut.north], upper); guard([a, cut.south], [a, hall.south], upper);
    guard([a, cut.north], [cut.east, cut.north], upper, 1); guard([a, cut.south], [cut.east, cut.south], upper, 1);
    for (let w = n + 1.8; w < s - 1; w += 4.2) for (let u = a + 1.2; u < b - 2.4; u += 3.6) tube(u, u + 2.6, w - 0.08, w + 0.08, top - 0.03, 1);
  }
  {
    const { west: a, east: b, north: n, south: s, ceiling: top } = hall;
    up(a, b, n, s, lower, floor); down(a, b, n, s, top, dark);
    // The galleries on both sides: a brown front, a pane with a rail, and the band with the name.
    const { apron, kerb, band } = gallery, edge0 = upper - apron;
    wallOf(south, a, b, lower, edge0, n, wall, [[lowShop.west, lowShop.east, lower + lowShop.height]]); north(a, b, lower, edge0, s, wall);
    for (const [w0, w1] of [[n - 0.1, n], [s, s + 0.1]]) { box(a + 0.015, b - 0.015, edge0, upper + kerb, w0, w1, guardFinish); box(a + 0.015, b - 0.015, top - band, top, w0, w1, dark); east(w0, w1, edge0, top, a, wall); guard([a + 0.05, (w0 + w1) / 2], [b - 0.05, (w0 + w1) / 2], upper + kerb); }
    wallOf(east, n, s, lower, top, a, wall, [[shaft.north, shaft.south, lower + shaft.door], ...ringDoors.hall.map((q) => [...q, top])]);
    // Under the edge of the deck.
    wallOf(west, n, s, lower, upper - 0.5, b, ribbed, [[cut.north, cut.south, upper - 0.5]]);
    for (const [p, q] of [[n, cut.north], [cut.south, s]]) { box(b - 0.06, b, upper - 0.5, upper + 0.02, p, q, guardFinish); }
    // Where the escalators come down.
    // The floor ends at the lowest steps and goes on beside them.
    up(b, short.to, cut.north, cut.south, lower, floor);
    { const [first, final] = sides(short); up(short.to, cut.east, cut.north, first, lower, floor); up(short.to, cut.east, final, cut.south, lower, floor); }
    up(short.from, cut.east, cut.north, cut.south, upper, floor);
    south(b, cut.east, lower, upper, cut.north, wall); north(b, cut.east, lower, upper, cut.south, wall); west(cut.north, cut.south, lower, upper, cut.east, dark);
    for (const [u, w] of columns.places) { post(u, w, lower, top, columns.radius, column, 28); ring(u, w, top - 0.95, columns.radius + 0.2); bench(u, w); }
    // Ribs of concrete both ways, one of them a hair deeper, and the lamps between them.
    for (let u = a + 1.35; u < b; u += 1.4) box(u - 0.09, u + 0.09, top - 0.42, top, n, s, beam);
    for (let w = n + 0.9 + 0.8375; w < s; w += 1.675) box(a, b, top - 0.40, top, w - 0.09, w + 0.09, beam);
    for (let u = a + 2.75; u < b - 2.5; u += 4.2) for (let w = n + 0.9; w < s - 0.5; w += 1.675) tube(u, u + 2.9, w - 0.1, w + 0.1, top - 0.12, 1.25);
  }
  // A round seat at the foot of a column.
  function bench(u, w) {
    const n = 18, r = columns.radius + 0.4, at = (r, y, normal) => Array.from({ length: n + 1 }, (_, i) => { const q = -Math.PI * 2 * i / n, [c, d] = [Math.cos(q), Math.sin(q)]; return [[u + r * c, y, w + r * d], normal ?? [c, 0, d]]; });
    strip([at(r, lower + 0.45), at(r, lower)], stone); strip([at(columns.radius, lower + 0.45, [0, 1, 0]), at(r, lower + 0.45, [0, 1, 0])], stone);
  }
  function ring(u, w, y, r) {
    const n = 24, at = (i) => { const q = Math.PI * 2 * i / n; return [u + r * Math.cos(q), y, w + r * Math.sin(q)]; };
    for (let i = 0; i < n; i++) bar(at(i), at(i + 1), 0.022, steel);
  }

  movingStairs([{ ...flights[0], glow: glass }, { ...flights[1], glow: steel }]);
  vaultOver(long, shaft, [hall.west, shaft.door], [house.foot, house.ceiling - platform], dark);
  // The house on the platform.
  {
    const { west: a, foot, north: n, south: s, ceiling: top, front, panes: [p, q] } = house, head = platform + 2.6, high = platform + front, inner = a + 0.3;
    up(a, long.to, shaft.north, shaft.south, platform, floor); down(a, foot, shaft.north, shaft.south, top, ceiling);
    south(a, foot, platform, top, shaft.north, brown); north(a, foot, platform, top, shaft.south, brown);
    for (const [w0, w1] of [[shaft.north, p], [q, shaft.south]]) east(w0, w1, platform, top, inner, brown);
    east(p, q, head, top, inner, dark); west(p, q, head, high, a, dark);
    // Frames of the doors, and two leaves folded into each opening.
    for (const [i, [w0, w1]] of doorways.entries()) {
      if (!i) box(a, inner, platform, head, p, w0, dark);
      box(a, inner, platform, head, w1, doorways[i + 1]?.[0] ?? q, dark);
      for (const [w, turn] of [[w0 + 0.03, 1], [w1 - 0.03, -1]]) {
        clear.quad([a - 0.62, platform + 0.06, w], [a - 0.02, platform + 0.06, w], [a - 0.02, head - 0.05, w], [a - 0.62, head - 0.05, w], glass);
        for (const u of [a - 0.64, a - 0.04]) box(u - 0.03, u + 0.03, platform + 0.02, head - 0.03, w - 0.025, w + 0.025, dark);
        for (const y of [platform + 0.05, head - 0.08]) box(a - 0.61, a - 0.07, y - 0.04, y + 0.04, w - 0.025, w + 0.025, dark);
        bar([a - 0.5, platform + 0.8, w + turn * 0.06], [a - 0.5, platform + 1.5, w + turn * 0.06], 0.015, steel);
      }
    }
    // Its outside belongs to the platform hall (metro-hall-meshes.js), whose lamps
    // light it from there. They are not drawn here.
    for (let u = a - 7; u < a; u += 3) for (const w of [n + 0.5, n + 3.5, shaft.middle, s - 3.5, s - 0.5]) lamps.push([u, high + 0.6, w, 2.6, 0, -1]);
    for (const w of [shaft.north + 1.6, shaft.middle, shaft.south - 1.6]) tube(a + 0.8, foot - 0.4, w - 0.07, w + 0.07, top - 0.03, 1);
  }
  // The name of the station over both galleries, a piece with words and a plain one in turn.
  {
    const { west: a, east: b, band } = gallery, wide = 8 * band, y = hall.ceiling - band, n = Math.floor((b - a) / (2 * wide));
    for (const [w, turn] of [[hall.north + 0.01, 1], [hall.south - 0.01, -1]]) for (let i = 0; i < n; i++) {
      const long = (b - a) / n, u = turn > 0 ? a + i * long : b - i * long;
      signs.push({ at: [u, y, w], way: [turn, 0], size: [wide, band], row: 0, bare: true }, { at: [u + turn * wide, y, w], way: [turn, 0], size: [long - wide, band], row: 0, part: [0.01, 0.15], bare: true });
    }
  }
  // Signs: a corner, the way along the text, width and height, and the row of the picture.
  // They hang clear of the beams, which would hide their upper edge.
  signs.push(
    { at: [hall.west + 0.08, lower + shaft.door + 0.12, shaft.middle + 4.1], way: [0, -1], size: [8.2, 1.025], row: 0 },
    { at: [stair.east - 0.4, passage.ceiling - 0.8, passage.south - 0.12], way: [-1, 0], size: [4.4, 0.55], row: 1 },
    { at: [cut.east + 0.6, deck.ceiling - 1.0, cut.south - 0.3], way: [0, -1], size: [4.8, 0.6], row: 1 },
    { at: [stair.west + 0.4, passage.ceiling - 0.8, passage.south + 0.5], way: [1, 0], size: [4.4, 0.55], row: 2 },
    { at: [stair.west + 0.4, deck.ceiling - 0.92, stair.south + 0.12], way: [1, 0], size: [4.4, 0.55], row: 2 },
  );
  for (const { at: [u, y, w], way: [a, b], size: [wide, high], bare } of signs) {
    if (bare) continue;
    // Its case, behind the lit side.
    const [p, q] = [u - (-b) * 0.05, u - (-b) * 0.006 + a * wide].sort((c, d) => c - d), [r, t] = [w - a * 0.05, w - a * 0.006 + b * wide].sort((c, d) => c - d);
    box(p, q, y - 0.03, y + high + 0.03, r, t, dark);
  }
  // Not drawn, so it goes to the end of the index.
  const ramp = (three) => solid.ids[three[0]] === tread, sized = light(solid);
  return { ...sized, solid: pack(solid, ramp), clear: pack(clear), lamps, signs, treads: treads.map((t) => ({ ...t, chart: solid.charts[t.chart] })) };
}
