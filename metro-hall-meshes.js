import { mouth, mouthTop } from "./domain/metro-hall.js";
import { bore } from "./domain/metro.js";
import { levels } from "./domain/metro-way.js";
import { light, pack, planes, sheet } from "./indoor-sheets.js";
import { finish } from "./metro-way-meshes.js";

// The platform hall of a station as triangles, with its lamps. All stations share these
// parts, and only Rautatientori has the tiled house round its escalators.
const { floor, beam, lamp, steel, stone, column, brown, ribbed, dark, rock, guard } = finish;
const texel = { [lamp]: 1e9, [rock]: 0.55, [floor]: 0.3, [stone]: 0.4, [column]: 0.4, [steel]: 0.8, [beam]: 0.7, [guard]: 0.8, [dark]: 0.5, [ribbed]: 0.4, [brown]: 0.3 };
const { platform } = levels, rails = platform - 1.05, bed = rails + bore.bed;

// Lumps of the sprayed rock, as large as a table.
const hash = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
function lump(x, y) {
  const i = Math.floor(x), j = Math.floor(y), a = (x - i) ** 2 * (3 - 2 * (x - i)), b = (y - j) ** 2 * (3 - 2 * (y - j));
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b - 0.5;
}
const steps = (a, b, size) => { const n = Math.max(1, Math.round((b - a) / size)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };

export function hallMeshes(plan) {
  const { benches, edge, ends, grid, house, lift, openings } = plan;
  const solid = sheet(texel, 0.4), lamps = [], signs = [];
  const { quad, strip } = solid, { north, south, east, west, up, down, box } = planes(quad);
  // Rows of points and the side that shows. The order of the corners follows from it.
  function sheetOf(rows, facing, id) {
    const [a, b, c] = [rows[0][0], rows[1][0], rows[1][1]], p = b.map((v, i) => v - a[i]), q = c.map((v, i) => v - a[i]);
    const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    const given = typeof facing === "function" ? facing : () => facing, all = rows.map((row) => row.map((point) => [point, given(point)]));
    const f = given(a);
    strip(n[0] * f[0] + n[1] * f[1] + n[2] * f[2] < 0 ? all.reverse() : all, id);
  }
  const over = (u, w) => plan.over(u, w) + 0.34 * lump(u / 3.1, w / 2.7) + 0.16 * lump(u / 1.3 + 9, w / 1.2);
  function down3(u, w) {
    const d = 0.4, a = (over(u + d, w) - over(u - d, w)) / 2 / d, b = (over(u, w + d) - over(u, w - d)) / 2 / d, c = Math.max(-3, Math.min(3, b)), l = Math.hypot(a, 1, c);
    return [a / l, -1 / l, c / l];
  }
  // Along the hall in three pieces, so that the house stands in a gap of the vault.
  const { west: hw, east: he, north: hn, south: hs } = house, lengths = [[ends.west, hw], [hw, he], [he, ends.east]].map(([a, b]) => steps(a, b, 1.6));
  for (const [i, us] of lengths.entries()) {
    const wall = (k) => (u) => plan.walls(u)[k], line = (w) => () => w;
    for (const [from, to, size] of i === 1 ? [[wall(0), line(hn), 1.3], [line(hs), wall(1), 1.3]] : [[wall(0), line(hn), 1.3], [line(hn), line(hs), 1.45], [line(hs), wall(1), 1.3]]) {
      const n = Math.round((to(us[0]) - from(us[0])) / size);
      sheetOf(us.map((u) => Array.from({ length: n + 1 }, (_, k) => { const w = from(u) + (to(u) - from(u)) * k / n; return [u, over(u, w), w]; })), ([u, , w]) => down3(u, w), rock);
    }
    // The walls beyond the tracks: concrete below, rock above.
    for (const k of [0, 1]) {
      const n = [0, 0, k ? -1 : 1], w = wall(k), join = platform + 2.6;
      sheetOf(us.map((u) => [[u, bed, w(u)], [u, join, w(u)]]), n, plan.colour ? column : stone);
      sheetOf(us.map((u) => [[u, join, w(u)], [u, over(u, w(u)), w(u)]]), n, rock);
    }
    // The bed of each track, its rails, and the edge of the platform.
    for (const [k, rail, out] of [[0, plan.north, -1], [1, plan.south, 1]]) {
      const along = (d0, y0, d1, y1, n, id) => sheetOf(us.map((u) => [[u, y0, rail(u) + out * d0], [u, y1, rail(u) + out * d1]]), n, id);
      sheetOf(us.map((u) => [[u, bed, wall(k)(u)], [u, bed, rail(u) - out * (edge + 0.35)]]), [0, 1, 0], stone);
      for (const d of [-0.762, 0.762]) {
        along(d - 0.036, rails, d + 0.036, rails, [0, 1, 0], steel);
        for (const s of [-1, 1]) along(d + s * 0.036, rails - 0.17, d + s * 0.036, rails, [0, 0, out * s], dark);
      }
      along(1.54, rails + 0.12, 1.68, rails + 0.12, [0, 1, 0], guard);
      along(1.54, rails - 0.12, 1.54, rails + 0.12, [0, 0, -out], guard);
      // A slab that reaches over the wall under it.
      along(-edge, platform, -edge - 0.5, platform, [0, 1, 0], stone);
      along(-edge, platform - 0.18, -edge, platform, [0, 0, out], stone);
      along(-edge, platform - 0.18, -edge - 0.35, platform - 0.18, [0, -1, 0], dark);
      along(-edge - 0.35, bed, -edge - 0.35, platform - 0.18, [0, 0, out], dark);
    }
    const inner = (u) => { const [a, b] = plan.edges(u); return [a + 0.5, b - 0.5]; };
    if (i === 1) {
      sheetOf(us.map((u) => [[u, platform, inner(u)[0]], [u, platform, hn]]), [0, 1, 0], floor);
      sheetOf(us.map((u) => [[u, platform, hs], [u, platform, inner(u)[1]]]), [0, 1, 0], floor);
    } else sheetOf(us.map((u) => [[u, platform, inner(u)[0]], [u, platform, (hn + hs) / 2], [u, platform, inner(u)[1]]]), [0, 1, 0], floor);
  }
  // The walls at both ends, with the two tunnels in them. Like those of the house they
  // reach into the vault, so that no slit is left between its points and theirs.
  for (const [u, side] of [[ends.west, 1], [ends.east, -1]]) {
    const [a, b] = plan.walls(u), [n, s] = [plan.north(u), plan.south(u)], [e, f] = plan.edges(u);
    const piece = (w0, w1, low, parts) => sheetOf([0, 1].map((top) => steps(w0, w1, (w1 - w0) / parts).map((w) => [u, top ? over(u, w) + 0.4 : low(w), w])), [side, 0, 0], rock);
    piece(a, n - mouth.wide, () => bed, 1); piece(s + mouth.wide, b, () => bed, 1);
    for (const r of [n, s]) piece(r - mouth.wide, r + mouth.wide, (w) => rails + mouthTop(w - r), 16);
    // Round the doors that lead on, which stand in a line.
    let from = n + mouth.wide;
    const own = openings.filter(({ at }) => at === (side > 0 ? "west" : "east")).sort((a, b) => a.w - b.w);
    for (const { w, half, height } of own) {
      if (w - half > from) piece(from, w - half, () => platform, Math.ceil((w - half - from) / 1.2));
      piece(w - half, w + half, () => platform + height, 2);
      from = w + half;
    }
    piece(from, s - mouth.wide, () => platform, own.length ? Math.ceil((s - mouth.wide - from) / 1.2) : 18);
    // The openings are wider than the tracks: there the platform shows its end.
    for (const [w0, w1] of [[e + 0.35, n + mouth.wide], [s - mouth.wide, f - 0.35]]) sheetOf([bed, platform].map((y) => [[u, y, w0], [u, y, w1]]), [-side, 0, 0], stone);
  }

  // Doors that lead on: a frame of steel, and behind it the leaves of a lift, or the
  // dark, before which slats hang.
  const shutters = [];
  for (const { at, w, half, height, lift } of openings) {
    const side = at.endsWith("west") ? 1 : -1, home = at.startsWith("house"), u = home ? (side > 0 ? hw : he) : side > 0 ? ends.west : ends.east, out = home ? -side : side;
    const face = out > 0 ? east : west, back = u - out * 0.16, top = platform + height, [a, b] = [Math.min(u, back), Math.max(u, back)];
    if (lift) { face(w - half, w - 0.01, platform, top, back, steel); face(w + 0.01, w + half, platform, top, back, steel); face(w - 0.01, w + 0.01, platform, top, back, dark); }
    else {
      face(w - half, w + half, platform, top, back, dark);
      shutters.push({ u: u - out * 0.1, w, half, height });
    }
    south(a, b, platform, top, w - half, steel); north(a, b, platform, top, w + half, steel);
    down(a, b, w - half, w + half, top, steel); up(a, b, w - half, w + half, platform, stone);
  }

  // A plain house round stairs that rise from the middle of a platform.
  if (!plan.way) {
    const ribs = (points, n, low = () => platform) => sheetOf([0, 1].map((top) => points.map(([u, w]) => [u, top ? over(u, w) + 0.4 : low(w), w])), n, stone);
    for (const [w, n] of [[hn, -1], [hs, 1]]) ribs(lengths[1].map((u) => [u, w]), [0, 0, n]);
    for (const [u, n, name] of [[hw, -1, "house west"], [he, 1, "house east"]]) {
      const door = openings.find(({ at }) => at === name), across = (a, b, low) => ribs(steps(a, b, 1.45).map((w) => [u, w]), [n, 0, 0], low);
      if (!door) { across(hn, hs); continue; }
      const [a, b] = [door.w - door.half, door.w + door.half];
      across(hn, a); across(a, b, () => platform + door.height); across(b, hs);
    }
  }
  // The house round the escalators of Rautatientori, from outside: tiles below, ribs up
  // to the rock.
  if (plan.way) {
    const { front, panes: [p, q] } = house;
    const low = platform + 2.8;
    const ribs = (points, n, from = low) => sheetOf([0, 1].map((top) => points.map(([u, w]) => [u, top ? over(u, w) + 0.4 : from, w])), n, ribbed);
    // A plinth of stone under the tiles.
    const foot = platform + 0.22, tiles = (face, a, b, at) => { face(a, b, platform, foot, at, stone); face(a, b, foot, low, at, brown); };
    tiles(north, hw, he, hn); tiles(south, hw, he, hs);
    for (const [w, n] of [[hn, -1], [hs, 1]]) ribs(lengths[1].map((u) => [u, w]), [0, 0, n]);
    const across = (a, b) => steps(a, b, 1.45);
    for (const [a, b] of [[hn, p], [q, hs]]) { tiles(west, a, b, hw); ribs(across(a, b).map((w) => [hw, w]), [-1, 0, 0]); }
    ribs(across(p, q).map((w) => [hw, w]), [-1, 0, 0], platform + front);
    const { w, half, height } = lift, top = platform + height;
    for (const [a, b] of [[hn, w - half], [w + half, hs]]) tiles(east, a, b, he);
    east(w - half, w + half, top, low, he, brown);
    east(w - half, w - 0.01, platform, top, he, steel); east(w + 0.01, w + half, platform, top, he, steel);
    east(w - 0.01, w + 0.01, platform, top, he, dark);
    for (const s of [-1, 1]) box(he, he + 0.05, platform, top + 0.08, w + s * (half + 0.04) - 0.04, w + s * (half + 0.04) + 0.04, steel);
    box(he, he + 0.05, top, top + 0.08, w - half, w + half, steel);
    ribs(across(hn, hs).map((v) => [he, v]), [1, 0, 0]);
    // The red and white band with the name runs over the doors and round both corners.
    // Of the row in the picture the first sixth is bare, and the English name comes last.
    const y = platform + 2.68, high = 1.025, off = 0.06, middle = (p + q) / 2, wide = 8.2, bare = [0.01, 0.16], side = 4.9, half2 = wide / 2;
    const band = (at, way, long, part) => signs.push({ at, way, size: [long, high], row: 0, part });
    band([hw - off, y, middle - half2], [0, 1], wide);
    band([hw - off, y, hn - off], [0, 1], middle - half2 - hn + off, bare);
    band([hw - off, y, middle + half2], [0, 1], hs + off - middle - half2, bare);
    band([hw + side, y, hn - off], [-1, 0], side + off, [0.165, 0.765]);
    band([hw - off, y, hs + off], [1, 0], side + off, [0.165, 0.765]);
  }

  // Steel under the ceiling with the lamps on it.
  {
    const y = platform + grid.height, high = 0.24, wide = 0.09, inHouse = (u) => u > hw - 0.2 && u < he + 0.2, middle = (w) => w > hn - 0.2 && w < hs + 0.2;
    const free = (w) => (middle(w) ? [[ends.west, hw], [he, ends.east]] : [[ends.west, ends.east]]);
    for (const w of grid.lines) for (const [a, b] of free(w)) box(a, b, y, y + high, w - wide, w + wide, beam);
    for (let u = grid.from; u < ends.east; u += grid.pitch) {
      const [n, s] = plan.edges(u);
      for (const [a, b] of inHouse(u) ? [[n, hn], [hs, s]] : [[n, s]]) box(u - wide, u + wide, y + 0.02, y + high - 0.02, a, b, beam);
      for (const w of grid.lines) {
        if (middle(w) && (inHouse(u) || inHouse(u + 4.2))) continue;
        // A rod to the rock, and a tube under the beam.
        box(u - 0.012, u + 0.012, y + high, over(u, w) + 0.1, w - 0.012, w + 0.012, dark);
        const a = u + 1, b = Math.min(ends.east - 0.4, u + 4);
        if (b - a < 1) continue;
        box(a, b, y - 0.08, y - 0.01, w - 0.06, w + 0.06, lamp);
        for (const t of [0.125, 0.375, 0.625, 0.875]) lamps.push([a + (b - a) * t, y - 0.12, w, 1.15 * (b - a) / 3, 0, -1]);
        // What the open beams let through to the rock.
        lamps.push([(a + b) / 2, y + high + 0.1, w + 0.2, 1.5, 0, 1]);
      }
    }
  }
  for (const { u, w, long, deep } of benches) {
    box(u - long / 2, u + long / 2, platform + 0.4, platform + 0.46, w - deep / 2, w + deep / 2, brown);
    for (const s of [-1, 1]) box(u + s * (long / 2 - 0.3) - 0.04, u + s * (long / 2 - 0.3) + 0.04, platform, platform + 0.4, w - deep / 2 + 0.05, w + deep / 2 - 0.05, steel);
  }
  // The name of the station on the walls beyond the tracks.
  for (let u = ends.west + 13; u < ends.east - 8; u += 20.5) for (const k of [0, 1]) {
    const w = plan.walls(u)[k] + (k ? -0.12 : 0.12), wide = 6.4;
    signs.push({ at: [u + (k ? wide / 2 : -wide / 2), platform + 1.72, w], way: [k ? -1 : 1, 0], size: [wide, 0.8], row: 0 });
    box(u - wide / 2 - 0.04, u + wide / 2 + 0.04, platform + 1.68, platform + 2.56, ...(k ? [w + 0.006, w + 0.12] : [w - 0.12, w - 0.006]), dark);
  }
  return { ...light(solid), solid: pack(solid), lamps, signs, shutters };
}
