import { height, holeOf, newel, parapet, shortWays, stairHeight, touches } from "./domain/short-ways.js";
import { light, pack, planes, sheet } from "./indoor-sheets.js";
import { finish, stairKit } from "./metro-way-meshes.js";

// The rooms in the street over the platforms of Herttoniemi and Itäkeskus with the
// stairs down to them, as triangles, in the metres and heights of domain/short-ways.js.
// The houses on the platforms are only their inside here, see low-hall-meshes.js.
const { floor, wall, ceiling, steel, stone, dark, edge, tread } = finish;
const texel = { [finish.lamp]: 1e9, [edge]: 0.5, [finish.rubber]: 0.6, [floor]: 0.4, [ceiling]: 0.5, [wall]: 0.35 };
const round = ([x, y, z]) => [-x, y, -z];

export function shortWayMeshes(way) {
  if (typeof way === "string") way = shortWays[way];
  const { rooms, wells, doors, lifts, street, platform, under } = way, top = street + height;
  const solid = sheet(texel, 0.3), lamps = [], signs = [], treads = [], sides = way.steelSides ? steel : dark, kit = stairKit(solid, treads, lamps, sides);
  // Whatever goes up towards smaller u is laid turned half round, with its own steps.
  const back = { charts: solid.charts, quad: (a, b, c, d, id) => solid.quad(round(a), round(b), round(c), round(d), id), strip: (rows, id) => solid.strip(rows.map((row) => row.map(([p, n]) => [round(p), round(n)])), id) };
  const faces = planes(solid.quad), turned = planes(back.quad), others = [], { north, south, east, west, up, down, box } = faces;
  const backKit = stairKit(back, others, [], sides);

  // The parts of [a, b] that none of `gaps` covers.
  function rest(a, b, gaps) {
    const parts = [];
    let from = a;
    for (const [p, q] of gaps.filter(([p, q]) => q > a && p < b).sort((x, y) => x[0] - y[0])) { if (p > from + 0.01) parts.push([from, p]); from = Math.max(from, q); }
    if (b > from + 0.01) parts.push([from, b]);
    return parts;
  }
  const holes = wells.map(holeOf);
  for (const [i, [a, b, n, s]] of rooms.entries()) {
    down(a, b, n, s, top, ceiling);
    // The floor in strips between the ends of the holes and lifts.
    const gone = [...holes, ...lifts.map(({ box }) => box)].filter(([p, q, r, t]) => p < b && q > a && r < s && t > n), cuts = [...new Set([a, b, ...gone.flatMap(([p, q]) => [p, q])])].filter((u) => u >= a && u <= b).sort((p, q) => p - q);
    for (let k = 1; k < cuts.length; k++) for (const [p, q] of rest(n, s, gone.filter(([u0, u1]) => u0 < cuts[k] - 0.01 && u1 > cuts[k - 1] + 0.01).map(([, , r, t]) => [r, t]))) up(cuts[k - 1], cuts[k], p, q, street, floor);
    // Walls, open towards the next room and at the doors in the front.
    for (const [face, at, from, to, along] of [[south, n, a, b, 2], [north, s, a, b, 2], [east, a, n, s, 0], [west, b, n, s, 0]]) {
      const open = rooms.flatMap((one, j) => {
        if (i === j) return [];
        const beside = along ? [one[2], one[3]] : [one[0], one[1]], span = along ? [one[0], one[1]] : [one[2], one[3]];
        return beside.some((v) => touches(v, at)) ? [[...span, top]] : [];
      });
      for (const one of doors) {
        const [u, w] = one.at(0, one.thick), v = along ? w : u;
        if (Math.abs(v - at) < 0.06 && !!along === !!one.front[0]) { const m = along ? u : w; if (m > from && m < to) open.push([m - one.half, m + one.half, street + one.height]); }
      }
      kit.wallOf(face, from, to, street, top, at, wall, open.map(([p, q, h]) => [Math.max(from, p), Math.min(to, q), h]).filter(([p, q]) => q > p));
    }
    // Rows of tubes along the longer side.
    const long = b - a >= s - n, [l0, l1, c0, c1] = long ? [a, b, n, s] : [n, s, a, b], lines = Math.max(1, Math.round((c1 - c0) / 4.5));
    for (let k = 0; k < lines; k++) {
      const c = c0 + (c1 - c0) * (k + 0.5) / lines, count = Math.max(1, Math.floor((l1 - l0) / 3.6)), pitch = (l1 - l0) / count;
      for (let j = 0; j < count; j++) {
        const m = l0 + pitch * (j + 0.5), half = Math.min(1.25, pitch / 2 - 0.3), at = long ? [m - half, m + half, c - 0.07, c + 0.07] : [c - 0.07, c + 0.07, m - half, m + half];
        if (lifts.some(({ box: [p, q, r, t] }) => at[0] < q + 0.1 && at[1] > p - 0.1 && at[2] < t + 0.1 && at[3] > r - 0.1)) continue;
        kit.tube(...at, top - 0.03, 1.15);
      }
    }
  }
  // The doors go through the wall of the house.
  for (const { at, half, height: high, thick, y } of doors) {
    const p = (t, deep, h) => { const [u, w] = at(t, deep); return [u, h, w]; }, h = y + high;
    // Seen from within, `t` runs to one side for all of them.
    solid.quad(p(-half, thick, y), p(half, thick, y), p(half, 0, y), p(-half, 0, y), stone); solid.quad(p(-half, 0, h), p(half, 0, h), p(half, thick, h), p(-half, thick, h), steel);
    solid.quad(p(-half, 0, h), p(-half, thick, h), p(-half, thick, y), p(-half, 0, y), steel); solid.quad(p(half, thick, h), p(half, 0, h), p(half, 0, y), p(half, thick, y), steel);
  }
  // Lifts stand as plain boxes with their doors shut.
  for (const { box: [a, b, n, s], face, w } of lifts) {
    const inRoom = rooms.find(([p, q, r, t]) => a >= p - 0.01 && b <= q + 0.01 && n >= r - 0.01 && s <= t + 0.01), half = 0.5, h = street + 2.15, u = face > 0 ? b : a, look = face > 0 ? east : west, off = (face > 0 ? west : east);
    if (!touches(n, inRoom[2])) north(a, b, street, top, n, wall);
    if (!touches(s, inRoom[3])) south(a, b, street, top, s, wall);
    off(n, s, street, top, face > 0 ? a : b, wall);
    kit.wallOf(look, n, s, street, top, u, wall, [[w - half, w + half, h]]);
    const deep = u - face * 0.12, [p, q] = [Math.min(u, deep), Math.max(u, deep)];
    look(w - half, w - 0.01, street, h, deep, steel); look(w + 0.01, w + half, street, h, deep, steel); look(w - 0.01, w + 0.01, street, h, deep, dark);
    south(p, q, street, h, w - half, steel); north(p, q, street, h, w + half, steel); down(p, q, w - half, w + half, h, steel); up(p, q, w - half, w + half, street, stone);
  }

  for (const { open: [at, half], own } of wells) {
    const { k, foot, top: high, clear, north: n, south: s, flight: f, stair, rail } = own, side = k > 0 ? faces : turned, use = k > 0 ? kit : backKit, { quad } = k > 0 ? solid : back;
    const inside = foot + 0.1, room = rooms.find(([a, b, r, t]) => k * high > a && k * high < b && k * (n + s) / 2 > r && k * (n + s) / 2 < t);
    const [r0, r1] = k > 0 ? [room[2], room[3]] : [-room[3], -room[2]], end = k > 0 ? room[0] : -room[1], open = touches(clear, end);
    // Its walls up to the floor above, or to what lies over the platform's end.
    side.south(inside, clear, platform, under, n, wall); side.south(clear, high, platform, street, n, wall);
    side.north(inside, clear, platform, under, s, wall); side.north(clear, high, platform, street, s, wall);
    side.down(inside, clear, n, s, under, ceiling); side.east(n, s, under, street, clear, wall);
    use.wallOf(side.east, n, s, platform, under, inside, wall, [[k * at - half, k * at + half, platform + 2.4]]);
    // `turn` is 1 where the escalator lies south of the stairs.
    const { split, belt } = own, turn = split === undefined || belt[0] === split ? 1 : -1, [a0, a1] = split === undefined ? [n, s] : turn > 0 ? [n, split] : [split, s];
    if (stair) side.up(inside, stair.to, a0, a1, platform, floor);
    if (f) side.up(inside, f.to, ...belt, platform, floor);
    if (f) {
      f.walls = belt;
      use.movingStairs([f]);
      Object.assign((k > 0 ? treads : others).at(-1), { flight: (k > 0 ? treads : others).length - 1 });
      // The side of the escalator beside the stairs.
      if (stair) for (const [p, q, low] of [[f.from + newel, f.from, street], [f.from, f.begin, platform], [f.begin, f.end, platform], [f.end, f.to - newel, platform]]) {
        const four = [[p, low, split], [q, low, split], [q, f.height(q) + 0.9, split], [p, f.height(p) + 0.9, split]];
        quad(...(turn > 0 ? four : [four[1], four[0], four[3], four[2]]), steel);
      }
    }
    if (stair) {
      const { from, to, steps, tread: deep } = stair, a = a0, b = a1, rise = (street - platform) / steps, lip = 0.05;
      for (let i = 0; i < steps; i++) {
        const u = from - i * deep, y = street - (i + 1) * rise;
        side.west(a, b, y, y + rise, u, stone);
        if (i < steps - 1) { side.up(u - deep + lip, u, a, b, y, stone); side.up(u - deep, u - deep + lip, a, b, y, edge); }
      }
      side.up(to, to + deep, a, b, platform, stone);
      for (const w of [...(f && turn < 0 ? [] : [a + 0.09]), ...(rail === undefined ? [] : [rail]), ...(f && turn > 0 ? [] : [b - 0.09])]) {
        for (const [p, q] of [[from + 0.3, from], [from, to], [to, to - 0.3]]) use.bar([p, stairHeight(stair, p) + 0.92, w], [q, stairHeight(stair, q) + 0.92, w], 0.022, steel);
        if (w === rail) for (let i = 1; i < steps; i += 5) { const u = from - (i + 0.5) * deep, y = stairHeight(stair, u) - rise / 2; use.bar([u, y, w], [u, y + 0.95, w], 0.018, steel); }
      }
    }
    // A low wall round the hole, but not on the side where one goes down.
    const { high: h, thick } = parapet, lid = street + h, past = f ? high + newel : high, a = touches(n, r0) ? n : n - thick, b = touches(s, r1) ? s : s + thick, e = open ? clear : clear - thick;
    if (a < n) { side.south(clear, past, street, lid, n, wall); side.north(e, past, street, lid, a, wall); side.up(e, past, a, n, lid, steel); side.east(a, n, street, lid, past, steel); }
    if (b > s) { side.north(clear, past, street, lid, s, wall); side.south(e, past, street, lid, b, wall); side.up(e, past, s, b, lid, steel); side.east(s, b, street, lid, past, steel); }
    if (!open) { side.east(n, s, street, lid, clear, wall); side.west(a, b, street, lid, e, wall); side.up(e, clear, n, s, lid, steel); }
    // One tube over the foot, for the lamps above do not reach there.
    const [t0, t1, w] = [k * (inside + 0.4), k * (Math.min(clear, inside + 3) - 0.3), k * (n + s) / 2];
    kit.tube(Math.min(t0, t1), Math.max(t0, t1), w - 0.07, w + 0.07, under - 0.01, 1.2);
  }
  // The name of the station in its case.
  for (const { at: [u, w], way: [, along], wide } of way.signs) {
    const y = street + 1.75;
    signs.push({ at: [u, y, w], way: [0, along], size: [wide, 0.6], row: 0 });
    const [n, s] = [Math.min(w, w + along * wide) - 0.03, Math.max(w, w + along * wide) + 0.03], [a, b] = along < 0 ? [u - 0.06, u - 0.006] : [u + 0.006, u + 0.06];
    box(a, b, y - 0.03, y + 0.63, n, s, dark);
  }
  const ramp = (three) => solid.ids[three[0]] === tread, sized = light(solid), cut = (list) => list.map((t) => ({ ...t, chart: solid.charts[t.chart] }));
  return { ...sized, solid: pack(solid, ramp), lamps, signs, treads: [...cut(treads), ...cut(others).map((t) => ({ ...t, turned: true }))] };
}
