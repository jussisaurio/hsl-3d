import { corridor, doorways, entrance, flights, house, inner, landing, leaves, levels, lifts, lobby, long, neck, outer, shaft, short, shut, stairHeight, stairs, ticket } from "./domain/hakaniemi-way.js";
import { light, pack, planes, sheet } from "./indoor-sheets.js";
import { finish, stairKit } from "./metro-way-meshes.js";

// The way from the street to the platform of Hakaniemi as triangles, in the local metres of
// domain/hakaniemi-way.js, with the lamps that light it. The house on the platform is only
// its inside here: the outside belongs to the hall (metro-hall-meshes.js).
const { floor, wall, ceiling, steel, stone, dark, edge, tread } = finish;
const texel = { [finish.lamp]: 1e9, [edge]: 0.5, [finish.rubber]: 0.6 };

export function hakaniemiMeshes() {
  const solid = sheet(texel, 0.25), lamps = [], signs = [], treads = [];
  const { quad } = solid, { north, south, east, west, up, down, box } = planes(quad), { wallOf, tube, bar, movingStairs, vaultOver } = stairKit(solid, treads, lamps);

  for (const { west: a, east: b, north: n, south: s, floor: y, ceiling: top } of [landing, ticket, corridor, lifts, neck]) { up(a, b, n, s, y, floor); down(a, b, n, s, top, ceiling); }
  {
    const { west: a, east: b, north: n, south: s, floor: y, ceiling: top } = ticket, foot = [shut.u - shut.half, shut.u + shut.half, y + shut.height];
    wallOf(south, a, b, y, top, n, wall, [foot]);
    // The corridor to the other entrance, which is not built.
    south(foot[0], foot[1], y, foot[2], n - 0.2, dark);
    for (const [face, u] of [[east, foot[0]], [west, foot[1]]]) face(n - 0.2, n, y, foot[2], u, steel);
    down(foot[0], foot[1], n - 0.2, n, foot[2], steel); up(foot[0], foot[1], n - 0.2, n, y, stone);
    for (let h = y + 0.06; h < foot[2] - 0.08; h += 0.16) box(foot[0], foot[1], h, h + 0.1, n - 0.12, n - 0.09, steel);
    north(a, corridor.west, y, top, s, wall); west(n, corridor.south, y, top, b, wall);
    // The west side is the mouth of the shaft.
    for (const w of [n + 1.9, s - 1.9]) for (let u = a + 0.6; u < b - 2; u += 3.1) tube(u, u + 2.5, w - 0.07, w + 0.07, top - 0.03, 1.1);
  }
  {
    const { west: a, east: b, north: n, south: s, floor: y, ceiling: top } = corridor;
    wallOf(east, n, s, y, top, a, wall, [[outer.north, outer.south, y + 2.5], [lifts.north, lifts.south, top]]);
    north(a, b, y, top, s, wall);
    for (let w = n + 0.8; w < s - 2; w += 3.1) for (const u of [a + 1.1, b - 1.1]) tube(u - 0.07, u + 0.07, w, w + 2.5, top - 0.03, 0.8);
  }
  {
    const { west: a, east: b, north: n, south: s, floor: y, ceiling: top } = lifts;
    south(a, b, y, top, n, wall); north(a, b, y, top, s, wall);
    wallOf(east, n, s, y, top, a, wall, leaves.map(({ w, half, height }) => [w - half, w + half, y + height]));
    for (const { w, half, height } of leaves) liftDoor(a, w, half, y, height);
    tube(a + 1.2, a + 1.34, n + 0.8, s - 0.8, top - 0.03, 0.9);
  }
  function liftDoor(u, w, half, y, height) {
    const back = u - 0.12, top = y + height;
    east(w - half, w - 0.01, y, top, back, steel); east(w + 0.01, w + half, y, top, back, steel); east(w - 0.01, w + 0.01, y, top, back, dark);
    south(back, u, y, top, w - half, steel); north(back, u, y, top, w + half, steel); down(back, u, w - half, w + half, top, steel); up(back, u, w - half, w + half, y, stone);
  }
  {
    const { west: a, east: b, north: n, south: s, floor: y, ceiling: top } = landing;
    south(a, b, y, top, n, wall); wallOf(north, a, b, y, top, s, wall, [[neck.west, neck.east, top]]); east(n, s, y, top, a, wall);
    for (const w of [n + 1.9, s - 1.9]) for (let u = a + 0.6; u < b - 2; u += 3.1) tube(u, u + 2.5, w - 0.07, w + 0.07, top - 0.03, 1);
  }
  {
    const { west: a, east: b, north: n, south: s, floor: y, ceiling: top } = neck;
    east(n, s, y, top, a, wall); west(n, s, y, top, b, wall);
    // Its end is the wall of the house, whose other side is over there.
    for (const [p, q] of [[a, short.from], [inner.from, b]]) north(p, q, y, top, s, wall);
    for (let w = n + 0.6; w < s - 2; w += 3.1) for (const u of [a + 1.1, b - 1.1]) tube(u - 0.07, u + 0.07, w, w + 2.5, top - 0.03, 0.8);
  }

  // The house: up to the ceiling of the corridor that comes into it.
  {
    const { west: a0, east: b0, north: n, south: s, ceiling: top, wall: thick, door } = house, a = a0 + thick, b = b0 - thick, { platform: low, bridge: y } = levels, back = n + 0.06;
    for (const [p, q, at] of [[south, 0, back], [north, 0, s]]) p(a, b, low, y, at, wall);
    wallOf(south, a, b, y, top, back, wall, [[short.from, inner.from, top]]); north(a, b, y, top, s, wall);
    // The sides of the opening between the two walls.
    for (const [face, u] of [[east, short.from], [west, inner.from]]) face(n, back, y, top, u, wall);
    down(short.from, inner.from, n, back, top, ceiling);
    up(short.from, inner.from, n, s, y, floor); up(a, short.to, back, s, low, floor); up(inner.to, b, back, s, low, floor); down(a, b, back, s, top, ceiling);
    for (const [face, u, { w }, half] of [[east, a, doorways[0], 1.5], [west, b, doorways[1], 1.3]]) wallOf(face, back, s, low, top, u, wall, [[w - half, w + half, low + door]]);
    for (const w of [n + 0.75, s - 0.75]) for (let u = a + 0.5; u < b - 2.6; u += 3.1) tube(u, u + 2.5, w - 0.07, w + 0.07, top - 0.03, 1.3);
  }

  // Fixed stairs, each step with a bright edge, and a rail on both sides.
  for (const { from, to, high, low, steps, tread: deep, north: n0, south: s } of stairs) {
    const n = n0 === house.north ? n0 + 0.06 : n0, rise = (high - low) / steps, lip = 0.05;
    for (let i = 0; i < steps; i++) {
      const u = from + i * deep, y = high - (i + 1) * rise;
      east(n, s, y, y + rise, u, stone);
      if (i < steps - 1) { up(u, u + deep - lip, n, s, y, stone); up(u + deep - lip, u + deep, n, s, y, edge); }
    }
    up(to - deep, to, n, s, low, stone);
    for (const w of [n + 0.09, s - 0.09]) for (const [p, q, y0, y1] of [[from - 0.3, from, high, high], [from, to, high, low], [to, to + 0.3, low, low]]) bar([p, y0 + 0.92, w], [q, y1 + 0.92, w], 0.022, steel);
  }
  // The stairs behind the entrance have walls and a ceiling that go down with them.
  {
    const { from, to, north: n, south: s, high } = outer, head = 2.5, end = corridor.west, y = (u) => stairHeight(outer, u), path = [from, end];
    quad([path[0], y(from) - 0.2, n], [path[1], y(end) - 0.2, n], [path[1], y(end) + head, n], [path[0], high + head, n], wall);
    quad([path[1], y(end) - 0.2, s], [path[0], y(from) - 0.2, s], [path[0], high + head, s], [path[1], y(end) + head, s], wall);
    quad([from, high + head, n], [end, y(end) + head, n], [end, y(end) + head, s], [from, high + head, s], ceiling);
    for (const w of [n + 0.4, s - 0.4]) for (const t of [0.12, 0.45, 0.78]) {
      const p = from + (end - from) * t, q = p + 1.2, a = y(p) + head - 0.05, b = y(q) + head - 0.05;
      quad([p, a, w - 0.05], [q, b, w - 0.05], [q, b, w + 0.05], [p, a, w + 0.05], finish.lamp);
      lamps.push([(p + q) / 2, (a + b) / 2 - 0.06, w, 1.7, 0, -1]);
    }
  }
  // The room at the street, one side of which follows the front of the house.
  {
    const { points: [p, q, r, s], floor: y, ceiling: top } = lobby, at = ([u, w], h) => [u, h, w];
    quad(at(s, y), at(r, y), at(q, y), at(p, y), floor); quad(at(p, top), at(q, top), at(r, top), at(s, top), ceiling);
    south(p[0], q[0], y, top, q[1], wall); north(s[0], r[0], y, top, r[1], wall);
    const lift = { w: -4.75, half: 0.45, height: 2.15 };
    // Its east side, with the stairs and the lift.
    wallOf(west, q[1], r[1], y, top, q[0], wall, [[outer.north, outer.south, y + 2.5], [lift.w - lift.half, lift.w + lift.half, y + lift.height]]);
    {
      const back = q[0] + 0.12, h = y + lift.height, [a, b] = [lift.w - lift.half, lift.w + lift.half];
      west(a, lift.w - 0.01, y, h, back, steel); west(lift.w + 0.01, b, y, h, back, steel); west(lift.w - 0.01, lift.w + 0.01, y, h, back, dark);
      south(q[0], back, y, h, a, steel); north(q[0], back, y, h, b, steel); down(q[0], back, a, b, h, steel); up(q[0], back, a, b, y, stone);
    }
    const door = [-1, 1].map((k) => entrance.at(entrance.t + k * entrance.half, entrance.thick)), h = y + entrance.height, front = (a, b, y0, y1) => quad(at(a, y0), at(b, y0), at(b, y1), at(a, y1), wall);
    front(s, door[1], y, top); front(door[1], door[0], h, top); front(door[0], p, y, top);
    // The door goes through the wall of the house.
    const sill = [-1, 1].map((k) => entrance.at(entrance.t + k * entrance.half, 0)), [i0, i1] = door, [o0, o1] = sill;
    quad(at(o1, y), at(i1, y), at(i0, y), at(o0, y), stone); quad(at(o0, h), at(i0, h), at(i1, h), at(o1, h), steel);
    quad(at(o0, y), at(i0, y), at(i0, h), at(o0, h), steel); quad(at(i1, y), at(o1, y), at(o1, h), at(i1, h), steel);
    for (const w of [q[1] + 1.2, r[1] - 1.3]) { const from = Math.max(p[0], entrance.at(0, 0)[0] + (w + 9.4) * 1.12) + 0.9; tube(from, q[0] - 0.4, w - 0.07, w + 0.07, top - 0.03, 1.2); }
  }

  movingStairs(flights);
  vaultOver(long, shaft, [ticket.west, shaft.door], [landing.east, shaft.door]);
  // The name of the station before whoever comes up, in its case.
  signs.push({ at: [ticket.east - 0.08, ticket.floor + 1.75, shaft.middle - 2.4], way: [0, 1], size: [4.8, 0.6], row: 0 });
  box(ticket.east - 0.074, ticket.east - 0.01, ticket.floor + 1.72, ticket.floor + 2.38, shaft.middle - 2.43, shaft.middle + 2.43, dark);
  // The ramps under the moving steps are not drawn, so they go to the end of the index.
  const ramp = (three) => solid.ids[three[0]] === tread, sized = light(solid);
  return { ...sized, solid: pack(solid, ramp), lamps, signs, treads: treads.map((t) => ({ ...t, chart: solid.charts[t.chart] })) };
}
