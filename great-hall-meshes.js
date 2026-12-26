import {
  archways, arms, axis, beadPlace, beads, clock, concourse, crowns, floor, floorAt, frontDoors, innerDoors, lobbyLamps, lunette, nave, panes, pavilions, porches, recess, sconces, seats, tubePlace, tubes, vestibule, well,
} from "./domain/great-hall.js";
import { light, lightWidth, pack, planes, sheet } from "./indoor-sheets.js";

// The great hall and the concourse as triangles, in the local metres of
// domain/great-hall.js. No Three here, so that the light can be baked from the
// same surfaces and a test can measure them.
export const finish = {
  plaster: 0, vault: 1, floor: 2, tile: 3, wood: 4, brass: 5, lamp: 6, iron: 7, brick: 8, window: 9, relief: 10, copper: 11, outside: 12, glass: 13, pane: 14,
};
const { floor: floorTile, plaster, vault, tile, wood, brass, lamp, iron, brick, window, relief, copper, outside, glass, pane } = finish;

export { lightWidth };
const texel = { [floorTile]: 0.14, [lamp]: 1e9, [glass]: 1e9 };

export function hallMeshes() {
  const solid = sheet(texel), clear = sheet(texel);
  const { quad } = solid;
  const { north, south, east, west, up, down, box } = planes(quad);
  // A wall with a dark tiled foot.
  const foot = 5.4;
  const dado = (wall, a, b, y1, at, low = floor) => { wall(a, b, low, foot, at, tile); wall(a, b, foot, y1, at, plaster); };

  // Floors. The well stays open, so the hall's floor goes round it.
  const ground = (u0, u1, w0, w1) => up(u0, u1, w0, w1, floor, finish.floor);
  ground(nave.west, nave.east, nave.north, well.north);
  ground(nave.west, well.west, well.north, nave.south);
  ground(well.east, nave.east, well.north, nave.south);
  ground(well.west, well.east, well.south, nave.south);
  ground(arms.west, nave.west, arms.north, arms.south);
  ground(nave.east, arms.east, arms.north, arms.south);
  ground(recess.west, recess.east, recess.north, recess.south);
  for (const middle of archways.centres) ground(middle - archways.width / 2, middle + archways.width / 2, concourse.south, recess.north);
  ground(vestibule.west, vestibule.east, vestibule.north, vestibule.south + 0.35);
  quad([concourse.west, floorAt(concourse.south), concourse.south], [concourse.east, floorAt(concourse.south), concourse.south],
    [concourse.east, concourse.level, concourse.north], [concourse.west, concourse.level, concourse.north], finish.floor);
  for (const { west: a, east: b, north: w } of porches) up(a, b, w - 0.3, concourse.north, concourse.level, finish.floor);

  // The vault, its ribs and the two end walls.
  const steps = 40, point = (r, a, w) => [axis + r * Math.cos(a), nave.spring + r * Math.sin(a), w];
  const arc = (r, w, turn = -1) => Array.from({ length: steps + 1 }, (_, i) => { const a = Math.PI * i / steps; return [point(r, a, w), [turn * Math.cos(a), turn * Math.sin(a), 0]]; });
  const along = Array.from({ length: 9 }, (_, i) => nave.south + (nave.north - nave.south) * i / 8);
  solid.strip(along.map((w) => arc(nave.radius, w)).reverse(), vault);
  // An arch of radius r0 to r1 that faces north or south, and its inner side.
  function order(r0, r1, w, faces, centre, from, id) {
    const spots = [[r0, from], ...Array.from({ length: steps + 1 }, (_, i) => [r0, centre, Math.PI * i / steps]), [r0, from, Math.PI]];
    const edge = (r) => spots.map(([, y, a]) => a === undefined || (y === from && a === Math.PI) ? [axis + (a ? -r : r), from, w] : [axis + r * Math.cos(a), centre + r * Math.sin(a), w]);
    const n = edge(r0), o = edge(r1), rows = [n, o].map((row) => row.map((p) => [p, [0, 0, faces]]));
    solid.strip(faces > 0 ? rows.reverse() : rows, id);
  }
  function reveal(r, w0, w1, centre, from, id) {
    const line = (w) => [[[axis + r, from, w], [-1, 0, 0]], ...Array.from({ length: steps + 1 }, (_, i) => { const a = Math.PI * i / steps; return [[axis + r * Math.cos(a), centre + r * Math.sin(a), w], [-Math.cos(a), -Math.sin(a), 0]]; }), [[axis - r, from, w], [1, 0, 0]]];
    solid.strip([line(w0), line(w1)], id);
  }
  const ribs = 15;
  for (let k = 1; k < ribs; k++) {
    const w = nave.south + (nave.north - nave.south) * k / ribs, r = nave.radius - 0.09;
    solid.strip([arc(r, w - 0.09), arc(r, w + 0.09)], vault);
    for (const [at, faces] of [[w - 0.09, -1], [w + 0.09, 1]]) {
      const rows = [arc(r, at), arc(nave.radius, at)].map((row) => row.map(([p]) => [p, [0, 0, faces]]));
      solid.strip(faces > 0 ? rows.reverse() : rows, vault);
    }
  }
  // South: the arch window over the doors, with its splayed stone frame.
  const { centre, radius, reveal: wide, sill } = lunette;
  {
    // Between the frame and the vault, column by column.
    const lift = (r, middle, x) => middle + Math.sqrt(Math.max(0, r * r - x * x));
    const fill = (w, faces, r, middle, from) => {
      const wall = faces < 0 ? (a, b, c, d) => quad(b, a, d, c, plaster) : (a, b, c, d) => quad(a, b, c, d, plaster);
      for (let i = 0; i < 60; i++) {
        const x0 = nave.radius * (i / 30 - 1), x1 = nave.radius * ((i + 1) / 30 - 1), under = (x) => Math.abs(x) >= r - 1e-6 ? from : lift(r, middle, x);
        // Columns that the edge of the frame crosses start at the frame.
        const cut = [x0, ...[-r, r].filter((x) => x > x0 + 1e-6 && x < x1 - 1e-6), x1];
        for (let j = 1; j < cut.length; j++) {
          const a = cut[j - 1], b = cut[j], middleOf = (a + b) / 2, out = Math.abs(middleOf) > r;
          const la = out ? from : under(a), lb = out ? from : under(b);
          wall([axis + a, la, w], [axis + b, lb, w], [axis + b, lift(nave.radius, nave.spring, b), w], [axis + a, lift(nave.radius, nave.spring, a), w]);
        }
      }
    };
    fill(nave.south, -1, wide, centre, sill);
    const line = (r, w, y) => [[r, y], ...Array.from({ length: steps + 1 }, (_, i) => [r * Math.cos(Math.PI * i / steps), centre + r * Math.sin(Math.PI * i / steps)]), [-r, y]].map(([x, h]) => [axis + x, h, w]);
    // Five orders step back to the glass.
    const orders = 5;
    for (let k = 0; k < orders; k++) {
      const r0 = wide + (radius - wide) * k / orders, r1 = wide + (radius - wide) * (k + 1) / orders, w0 = nave.south + 2.1 * k / orders, w1 = nave.south + 2.1 * (k + 1) / orders;
      reveal(r0 - 0.001, w0, w1, centre, sill, k % 2 ? relief : plaster);
      const [out, back] = [line(r0, w1, sill), line(r1, w1, sill)];
      solid.strip([back, out].map((row) => row.map((p) => [p, [0, 0, -1]])), k % 2 ? plaster : relief);
    }
    up(axis - wide, axis + wide, nave.south, nave.south + 2.3, sill, plaster);
    // The back of the clock over the doors, in a frame of its own.
    const { height: middle, half: size } = clock, near = nave.south + 2.08;
    box(axis - size + 0.1, axis + size - 0.1, middle - size + 0.1, middle + size - 0.1, near + 0.04, near + 0.2, wood);
    box(axis - 0.42, axis + 0.42, middle - 0.42, middle + 0.42, near - 0.02, near + 0.04, iron);
    for (const d of [-1, 1]) {
      box(...[d * size, d * (size - 0.14)].map((v) => axis + v).sort((p, q) => p - q), middle - size, middle + size, near - 0.04, near + 0.22, brass);
      box(axis - size + 0.14, axis + size - 0.14, ...[d * size, d * (size - 0.14)].map((v) => middle + v).sort((p, q) => p - q), near - 0.04, near + 0.22, brass);
    }
    // Below the sill: a carved band, then doors under a beam.
    north(nave.west, nave.east, innerDoors.head, sill, nave.south, plaster);
    const half = innerDoors.pitch * innerDoors.count / 2;
    for (const [a, b] of [[nave.west, axis - half], [axis + half, nave.east]]) dado(north, a, b, innerDoors.head, nave.south);
    box(axis - half - 0.2, axis + half + 0.2, innerDoors.head - 0.12, innerDoors.head + 0.12, nave.south - 0.14, nave.south, plaster);
    box(axis - wide - 0.25, axis + wide + 0.25, sill - 0.3, sill, nave.south - 0.22, nave.south, plaster);
    // North: a blind arch over a beam.
    fill(nave.north, 1, wide + 0.6, nave.spring, arms.ceiling);
    order(6.6, wide + 0.6, nave.north - 0.25, 1, nave.spring, arms.ceiling, plaster);
    reveal(wide + 0.6, nave.north - 0.25, nave.north, nave.spring, arms.ceiling, plaster);
    reveal(6.6, nave.north - 0.5, nave.north - 0.25, nave.spring, arms.ceiling, plaster);
    for (let i = 0; i < 40; i++) {
      const x0 = 6.6 * (i / 20 - 1), x1 = 6.6 * ((i + 1) / 20 - 1);
      quad([axis + x0, arms.ceiling, nave.north - 0.5], [axis + x1, arms.ceiling, nave.north - 0.5], [axis + x1, lift(6.6, nave.spring, x1), nave.north - 0.5], [axis + x0, lift(6.6, nave.spring, x0), nave.north - 0.5], plaster);
    }
    south(nave.west, nave.east, recess.ceiling, arms.ceiling, nave.north, plaster);
    up(nave.west, nave.east, nave.north - 0.5, nave.north, arms.ceiling, plaster);
  }
  // Side walls of the nave, the beams over the arms and the cornice.
  for (const [side, a, wall, back] of [[-1, nave.west, east, west], [1, nave.east, west, east]]) {
    const at = (w0, w1, y0, y1) => wall(w0, w1, y0, y1, a, plaster);
    for (const [w0, w1] of [[arms.south, nave.south], [nave.north, arms.north]]) dado(wall, w0, w1, nave.spring, a);
    at(arms.north, arms.south, arms.ceiling, nave.spring);
    // The arm: two walls, its end and a flat ceiling.
    const end = side < 0 ? arms.west : arms.east, [u0, u1] = side < 0 ? [end, a] : [a, end];
    dado(north, u0, u1, arms.ceiling, arms.south);
    dado(south, u0, u1, arms.ceiling, arms.north);
    dado(wall, arms.north, arms.south, arms.ceiling, end);
    down(u0, u1, arms.north, arms.south, arms.ceiling, plaster);
    // Closed doors to the waiting halls.
    const middle = (arms.north + arms.south) / 2, face = end - side * 0.09;
    box(...[end, face].sort((x, y) => x - y), floor, 8.6, middle - 3.6, middle + 3.6, wood);
    // Reliefs on the corners of the arms, and the ledge the vault rises from.
    for (const w of [arms.south, arms.north]) {
      const dir = w === arms.south ? 1 : -1, [w0, w1] = [w, w + dir * 1.7].sort((x, y) => x - y);
      box(...[a, a - side * 0.12].sort((x, y) => x - y), foot, 13.2, w0, w1, relief);
      box(...[a + side * 0.1, a + side * 2.2].sort((x, y) => x - y), foot, 13.2, ...[w, w - dir * 0.12].sort((x, y) => x - y), relief);
    }
    // Flat strips part the long wall into tall fields, under a string course.
    for (const w of [-2.15, -4.9, -7.65, -10.4]) box(...[a, a - side * 0.09].sort((x, y) => x - y), foot, 12.9, w - 0.19, w + 0.19, plaster);
    box(...[a, a - side * 0.13].sort((x, y) => x - y), 12.9, 13.2, arms.south + 1.7, nave.south, plaster);
    for (const w of [nave.north + 0.4, arms.north - 1.7 - 0.3]) box(...[a, a - side * 0.09].sort((x, y) => x - y), foot, 13.2, w - 0.19, w + 0.19, plaster);
    box(...[a, a - side * 0.3].sort((x, y) => x - y), nave.spring - 0.22, nave.spring, nave.north, nave.south, plaster);
    for (let w = nave.south - 0.5; w > nave.north; w -= 0.66) box(...[a, a - side * 0.24].sort((x, y) => x - y), nave.spring - 0.52, nave.spring - 0.22, w - 0.13, w + 0.13, plaster);
    void back;
  }
  // The lower way under the north beam, and three openings to the concourse.
  down(recess.west, recess.east, recess.north, recess.south, recess.ceiling, plaster);
  for (const [a, b] of [[nave.west, recess.west], [recess.east, nave.east]]) dado(south, a, b, recess.ceiling, nave.north);
  dado(east, recess.north, recess.south, recess.ceiling, recess.west);
  dado(west, recess.north, recess.south, recess.ceiling, recess.east);
  const { centres, width, head } = archways, gaps = centres.map((u) => [u - width / 2, u + width / 2]);
  const edges = (from, to) => [from, ...gaps.flat(), to];
  for (const [wall, w, from, to, top] of [[south, recess.north, recess.west, recess.east, recess.ceiling], [north, concourse.south, concourse.west, concourse.east, concourse.ceiling]]) {
    const cuts = edges(from, to);
    for (let i = 0; i < cuts.length; i += 2) dado(wall, cuts[i], cuts[i + 1], head, w);
    wall(from, to, head, top, w, plaster);
  }
  for (const [a, b] of gaps) {
    east(concourse.south, recess.north, floor, head, a, wood);
    west(concourse.south, recess.north, floor, head, b, wood);
    down(a, b, concourse.south, recess.north, head, wood);
    // A window in a wooden frame above, as over the doors of the east hall.
    box(a - 0.1, b + 0.1, head, head + 0.5, recess.north - 0.1, recess.north + 0.1, wood);
    south(a, b, head + 0.5, head + 3, recess.north + 0.03, window);
    for (let i = 0; i <= 4; i++) box(a + (b - a) * i / 4 - 0.07, a + (b - a) * i / 4 + 0.07, head + 0.5, head + 3, recess.north, recess.north + 0.12, wood);
  }

  // Between the doors: a low vestibule. Two pairs stand open on either side.
  {
    const { west: a, east: b, south: w1, north: w0, ceiling } = vestibule;
    down(a, b, w0, w1 + 0.4, ceiling, plaster);
    for (const [u, w] of lobbyLamps) { box(u - 0.27, u + 0.27, ceiling - 0.07, ceiling, w - 0.27, w + 0.27, brass); down(u - 0.23, u + 0.23, w - 0.23, w + 0.23, ceiling - 0.08, lamp); }
    east(w0, w1 + 0.4, floor, ceiling, a, wood);
    west(w0, w1 + 0.4, floor, ceiling, b, wood);
    const half = innerDoors.count >> 1;
    for (let k = -half; k <= half; k++) {
      const middle = axis + k * innerDoors.pitch, w = nave.south + 0.1;
      box(middle - 1.2, middle - 1.1, floor, innerDoors.head, w - 0.12, w + 0.12, wood);
      box(middle + 1.1, middle + 1.2, floor, innerDoors.head, w - 0.12, w + 0.12, wood);
      for (const side of [-1, 1]) leaf(middle + side * 1.1, -side, 1.1, w, floor, innerDoors.head - 0.12, innerDoors.open.includes(k), 1);
    }
  }
  // One leaf of a double door, hung at u, with four small windows.
  function leaf(u, dir, wide, w, low, high, open, swing) {
    const thick = 0.05;
    const put = (a, b, y0, y1, t, id) => {
      const [p, q] = [u + dir * a, u + dir * b].sort((x, y) => x - y);
      if (!open) box(p, q, y0, y1, w - t, w + t, id);
      else box(u - t, u + t, y0, y1, ...[w + swing * a, w + swing * b].sort((x, y) => x - y), id);
    };
    put(0, wide, low + 0.02, high, thick, wood);
    const rows = 4, pitch = (high - low - 0.9) / rows;
    for (let i = 0; i < rows; i++) put(wide * 0.3, wide * 0.7, low + 0.95 + pitch * i, low + 0.95 + pitch * (i + 0.55), thick + 0.012, pane);
    put(wide * 0.84, wide * 0.9, low + 0.95, low + 1.5, thick + 0.05, brass);
  }
  for (const k of frontDoors.open) for (const side of [-1, 1])
    leaf(axis + k * frontDoors.pitch + side * 1.03, -side, 1.0, 1.55 + 0.257 * Math.max(0, Math.abs(k * frontDoors.pitch) - 3.25), floor + 0.05, 7.55, true, -1);

  // The well of the escalators, with a wooden parapet, benches and three belts.
  {
    const { west: a, east: b, south: w1, north: w0, parapet } = well, deep = floor - 3.86, top = floor + parapet;
    east(w0, w1, deep, floor, a, tile); west(w0, w1, deep, floor, b, tile); north(a, b, deep, floor, w1, tile);
    box(a - 0.09, a, floor, top, w0, w1, wood); box(b, b + 0.09, floor, top, w0, w1, wood); box(a - 0.09, b + 0.09, floor, top, w1, w1 + 0.09, wood);
    for (const u of [a, b]) box(u - 0.07, u + 0.07, top, top + 0.06, w0, w1, brass);
    // A closed grille where the belts begin.
    box(a, b, top - 0.06, top, w0 - 0.04, w0 + 0.02, brass);
    for (let u = a + 0.15; u < b; u += 0.15) box(u - 0.012, u + 0.012, floor, top, w0 - 0.02, w0, iron);
    const run = w1 - w0, fall = floor - deep, lanes = 3, lane = (b - a) / lanes;
    quad([a, floor, w0], [a, deep, w0 + Math.min(run, 7.6)], [b, deep, w0 + Math.min(run, 7.6)], [b, floor, w0], iron);
    void fall;
    for (let i = 0; i <= lanes; i++) {
      const u = a + lane * i, h = 0.95;
      quad([u - 0.09, floor + h, w0 + 0.1], [u - 0.09, deep + h, w1 - 0.02], [u + 0.09, deep + h, w1 - 0.02], [u + 0.09, floor + h, w0 + 0.1], brass);
    }
    for (const [u0, u1, n, s] of seats) { box(u0, u1, floor + 0.4, floor + 0.47, n, s, wood); box(u0 + 0.12, u1 - 0.12, floor, floor + 0.4, n + 0.15, s - 0.15, iron); }
  }

  // Three crowns of lamps under the vault, eleven double cones on each.
  for (const w of crowns.places) {
    const { height: y, ring, reach } = crowns;
    turned(axis, w, [[ring - 0.05, y - 0.11], [ring + 0.05, y - 0.11], [ring + 0.05, y + 0.11], [ring - 0.05, y + 0.11], [ring - 0.05, y - 0.11]], 32, brass);
    for (let i = 0; i < 11; i++) {
      const a = Math.PI * 2 * i / 11, u = axis + reach * Math.cos(a), v = w + reach * Math.sin(a);
      turned(u, v, [[0.24, y - 0.8], [0.13, y - 0.12]], 12, lamp);
      turned(u, v, [[0.135, y - 0.12], [0.135, y + 0.12]], 12, brass);
      turned(u, v, [[0.13, y + 0.12], [0.25, y + 0.92]], 12, lamp);
      turned(u, v, [[0, y - 0.8], [0.24, y - 0.8]], 12, lamp);
    }
    for (let i = 0; i < 3; i++) {
      const a = Math.PI * 2 * i / 3 + 0.4;
      box(axis + Math.cos(a) * 0.5 - 0.012, axis + Math.cos(a) * 0.5 + 0.012, y + 0.1, nave.spring + nave.radius - 0.1, w + Math.sin(a) * 0.5 - 0.012, w + Math.sin(a) * 0.5 + 0.012, iron);
    }
  }
  for (let i = 0; i < beads.count; i++) {
    const [u, y] = beadPlace(i), w = nave.south, sides = 16;
    const circle = (r, d, out) => Array.from({ length: sides + 1 }, (_, k) => { const a = -Math.PI * 2 * k / sides, x = Math.cos(a), z = Math.sin(a), l = Math.hypot(out, 1 - out); return [[u + r * x, y + r * z, w - d], [x * out / l, z * out / l, (out - 1) / l]]; });
    solid.strip([circle(0.23, 0, 1), circle(0.23, 0.12, 1), circle(0.17, 0.14, 0)], brass);
    solid.strip([circle(0.17, 0.14, 0.8), circle(0.13, 0.24, 0.5), circle(0, 0.29, 0)], lamp);
  }
  for (const [u, w, du, dw] of sconces.places) {
    const { height: y } = sconces, at = (d, half) => [u + du * d - Math.abs(dw) * half, u + du * d + Math.abs(dw) * half, w + dw * d - Math.abs(du) * half, w + dw * d + Math.abs(du) * half];
    const [a, b] = [at(0, 0.03), at(0.34, 0.03)], arm = [Math.min(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[3], b[3])];
    box(arm[0], arm[1], y - 0.02, y + 0.02, arm[2], arm[3], iron);
    const [p, q] = [u + du * 0.3, w + dw * 0.3];
    box(p - 0.13, p + 0.13, y - 0.19, y + 0.19, q - 0.13, q + 0.13, iron);
    up(p - 0.1, p + 0.1, q - 0.1, q + 0.1, y + 0.2, lamp);
    down(p - 0.1, p + 0.1, q - 0.1, q + 0.1, y - 0.2, lamp);
  }
  // A profile of [radius, height] turned about an upright axis, from below.
  function turned(u, w, line, sides, id) {
    const rows = line.map(([r, y], i) => {
      const [p, q] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]], n = [q[1] - p[1], p[0] - q[0]], l = Math.hypot(...n) || 1;
      return Array.from({ length: sides + 1 }, (_, k) => { const a = Math.PI * 2 * k / sides, x = Math.cos(a), z = Math.sin(a); return [[u + r * x, y, w + r * z], [x * n[0] / l, n[1] / l, z * n[0] / l]]; });
    });
    solid.strip(rows, id);
  }

  // The concourse across the ends of the platforms.
  {
    const { west: a, east: b, south: w1, north: w0, ceiling: top } = concourse;
    down(a, b, w0, w1, top, plaster);
    dado(east, w0, w1, top, a, concourse.level - 0.02); dado(west, w0, w1, top, b, concourse.level - 0.02);
    const pitch = 2.32, count = Math.floor((b - a) / pitch), start = (a + b) / 2 - count * pitch / 2;
    for (let i = 0; i <= count; i++) {
      const u = start + i * pitch;
      if (i % 2 === 0) box(u - 0.22, u + 0.22, top - 0.8, top, w0, w1, plaster);
      if (!gaps.some(([p, q]) => u > p - 0.35 && u < q + 0.35)) box(u - 0.36, u + 0.36, foot, top - 0.8, w1 - 0.16, w1, brick);
      box(u - 0.3, u + 0.3, 7.6, top, w0, w0 + 0.2, plaster);
      if (i === count) break;
      // High windows on both sides. The south ones look into offices.
      const u0 = u + 0.485, u1 = u + pitch - 0.485;
      for (const [w, inner] of [[w0 + 0.05, true], [w1 - 0.05, false]]) {
        if (!inner && gaps.some(([p, q]) => u1 > p && u0 < q)) continue;
        (inner ? south : north)(u0, u1, 9.9, 12.7, w, window);
        for (let k = 0; k <= 3; k++) { const x = u0 + (u1 - u0) * k / 3; box(x - 0.03, x + 0.03, 9.9, 12.7, w - 0.05, w + 0.05, wood); }
        for (let k = 0; k <= 4; k++) box(u0, u1, 9.9 + 0.7 * k - 0.025, 9.9 + 0.7 * k + 0.025, w - 0.04, w + 0.04, wood);
      }
    }
    for (let i = 0; i < tubes.count; i++) for (const w of tubes.rows) {
      const u = tubePlace(i), { height: y, half } = tubes;
      box(u - half, u + half, y, y + 0.12, w - 0.2, w + 0.2, iron);
      down(u - half + 0.04, u + half - 0.04, w - 0.17, w + 0.17, y - 0.01, lamp);
      for (const d of [-half + 0.1, half - 0.1]) box(u + d - 0.01, u + d + 0.01, y + 0.1, top, w - 0.01, w + 0.01, iron);
    }
    // The case of the board with the next trains, see great-hall-board.js.
    box(-4.42, 3.32, 7.8, 9.89, w0, w0 + 0.4, iron);
    // The wall to the platforms, seen from both sides.
    const cuts = [a, ...porches.flatMap((p) => [p.west, p.east]), b], lintel = porches[0].ceiling;
    for (let i = 0; i < cuts.length; i += 2) {
      // Six centimetres clear of the kiosks' back walls in the municipal model.
      dado(south, cuts[i], cuts[i + 1], lintel, w0 + 0.06, concourse.level - 0.02);
      north(cuts[i], cuts[i + 1], 3.4, lintel, w0 - 0.24, outside);
    }
    south(a, b, lintel, top, w0, plaster);
    north(a, b, lintel, 15.3, w0 - 0.24, outside);
    up(a, b, w0 - 0.24, w0, 15.3, outside);
    for (let i = 0; i <= count; i++) {
      const u = start + i * pitch;
      box(u - 0.26, u + 0.26, 9.7, 15, w0 - 0.38, w0 - 0.24, outside);
      if (i === count) break;
      // A square field over each window, and its sill.
      box(u + 0.62, u + pitch - 0.62, 14.36, 14.86, w0 - 0.3, w0 - 0.24, outside);
      box(u + 0.76, u + pitch - 0.76, 14.46, 14.76, w0 - 0.34, w0 - 0.3, outside);
      box(u + 0.4, u + pitch - 0.4, 10.52, 10.7, w0 - 0.4, w0 - 0.24, outside);
      north(u + 0.485, u + pitch - 0.485, 10.7, 14.1, w0 - 0.26, window);
      for (let k = 0; k <= 3; k++) { const x = u + 0.485 + 1.35 * k / 3; box(x - 0.03, x + 0.03, 10.7, 14.1, w0 - 0.31, w0 - 0.25, wood); }
      for (let k = 0; k <= 5; k++) box(u + 0.485, u + pitch - 0.485, 10.68 + 0.68 * k, 10.72 + 0.68 * k, w0 - 0.3, w0 - 0.25, wood);
    }
    // The pale band over the porches, and the ledge under the roof.
    box(a, b, 8.35, 9.7, w0 - 0.4, w0 - 0.24, outside);
    box(a, b, 15, 15.3, w0 - 0.5, w0 - 0.24, outside);
  }
  // Glass porches with sliding doors between the pavilions.
  for (const porch of porches) {
    const { west: a, east: b, south: w1, north: w0, head: top, ceiling } = porch, low = concourse.level;
    down(a, b, w0, w1, ceiling, plaster); up(a, b, w0, w1, ceiling + 0.2, copper);
    for (const w of [w0, w1]) {
      box(a, b, top, ceiling + 0.2, w - 0.1, w + 0.1, copper);
      for (const [p, q] of panes(porch)) { sheetOf(p, q, low, top, w); for (const u of [p, q]) box(u - 0.04, u + 0.04, low, top, w - 0.05, w + 0.05, iron); }
      // The two halves of each door, slid aside.
      for (const middle of porch.doors) for (const side of [-1, 1]) sheetOf(...[middle + side * porch.clear / 2, middle + side * porch.clear].sort((x, y) => x - y), low + 0.04, top, w + 0.07);
    }
    for (const u of [a, b]) {
      east(w0, w1, low, ceiling, u + 0.02, glass, clear.quad); west(w0, w1, low, ceiling, u - 0.02, glass, clear.quad);
      for (let w = w0; w <= w1; w += (w1 - w0) / 4) box(u - 0.05, u + 0.05, low, ceiling, w - 0.04, w + 0.04, iron);
    }
  }
  function sheetOf(u0, u1, y0, y1, w) { south(u0, u1, y0, y1, w, glass, clear.quad); north(u0, u1, y0, y1, w, glass, clear.quad); }
  void pavilions;
  // The side towards the platforms comes last. It is all that shows from afar.
  const far = ({ ids, position }) => (three) => three.some((v) => ids[v] === outside || position[3 * v + 2] < concourse.north - 0.1);
  return { ...light(solid), solid: pack(solid, far(solid)), clear: pack(clear, far(clear)) };
}

// The driver takes a tenth of a second to prepare all of the shader at the first draw.
// So each kind of surface has a program of its own: 0 what stands in the open, 1
// plaster and reliefs, 2 the floor, 3 all the rest.
const partOf = (id) => id === plaster || id === vault || id === relief ? 1 : id === floorTile ? 2 : 3;
// The surfaces in the pieces that are drawn, with the box round each.
export function hallParts() {
  const { solid, clear } = hallMeshes();
  return [[solid, [0, 1, 2, 3]], [clear, [0, 1]]].map(([part, kinds]) => {
    const { position, normal, lit, ids, index, inner } = part, kindOf = Uint8Array.from({ length: 256 }, (_, id) => part === clear ? 1 : partOf(id));
    const draws = [];
    for (const kind of kinds) {
      const chosen = new index.constructor(index.length), from = kind ? 0 : inner, to = kind ? inner : index.length, box = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
      let n = 0;
      for (let i = from; i < to; i += 3) {
        if (kind && kindOf[ids[index[i]]] !== kind) continue;
        for (let k = 0; k < 3; k++) {
          const v = chosen[n++] = index[i + k];
          for (let c = 0; c < 3; c++) { const at = position[3 * v + c]; if (at < box[c]) box[c] = at; if (at > box[3 + c]) box[3 + c] = at; }
        }
      }
      if (n) draws.push({ kind, index: chosen.slice(0, n), box });
    }
    return { position, normal, lit, ids, draws };
  });
}
