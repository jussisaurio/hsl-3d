import { mouth, mouthTop } from "./domain/metro-hall.js";
import { bore } from "./domain/metro.js";
import { levels } from "./domain/metro-way.js";
import { hungCeiling, inset, postsOf } from "./presentation/low-hall-fittings.js";
import { finish } from "./metro-way-meshes.js";

// The shell of a hall right under the street, with a flat ceiling of concrete in place of
// the vault in the rock (metro-hall-meshes.js): one or two platforms, any number of plain
// houses round the stairs on them, and perhaps a siding.
const { floor, lamp, stone, dark } = finish, { platform } = levels, rails = platform - 1.05, bed = rails + bore.bed;

export function lowShell(plan, kit) {
  const { sheetOf, layTrack, steps, lower, lamps, doors, faces: { box } } = kit;
  const { edge, ends, houses, openings, siding } = plan, high = platform + plan.vault.spring, join = platform + 2.6, wall = (k) => (u) => plan.walls(u)[k];
  const tracks = [[plan.north, -1], [plan.south, siding === undefined ? 1 : -1], ...(siding === undefined ? [] : [[() => siding, 1]])];
  // From north to south: a wall, then beds and platforms by turns, and the other wall.
  const beds = plan.decks.map((deck, i) => [i ? (u) => plan.decks[i - 1](u)[1] - 0.35 : wall(0), (u) => deck(u)[0] + 0.35]);
  if (siding === undefined) beds.push([(u) => plan.decks.at(-1)(u)[1] - 0.35, wall(1)]);
  const inHouse = (u0, u1, w) => houses.some((one) => u1 > one.west - 0.2 && u0 < one.east + 0.2 && w > one.north - 0.2 && w < one.south + 0.2);

  // Round the houses that have a way up inside. Their floor and what is over them belong
  // to the way (short-way-meshes.js).
  const open = houses.filter(({ way }) => way), sides = open.flatMap(({ west, east }) => [west, east]);
  const across = (u0, u1, from, to, lay) => {
    let at = from;
    for (const one of open.filter(({ west, east }) => u0 > west - 0.01 && u1 < east + 0.01).sort((a, b) => a.north - b.north)) {
      if (one.north <= from(u0) || one.north >= to(u0)) continue;
      lay(at, () => one.north);
      at = () => one.south;
    }
    if (at(u0) < to(u0) - 0.01) lay(at, to);
  };

  // Pieces that end at the doors in the long wall. None is longer than its light needs.
  const cuts = [ends.west, ...doors.flatMap(({ u, half }) => [u - half, u + half]), ends.east];
  for (const [i, b] of cuts.slice(1).entries()) {
    const door = i % 2 === 1, bounds = [cuts[i], b, ...sides.filter((u) => u > cuts[i] && u < b)].sort((p, q) => p - q).flatMap((u, k, all) => (k ? steps(all[k - 1], u, 40).slice(1) : [u]));
    for (const [j, to] of bounds.slice(1).entries()) {
      const us = steps(bounds[j], to, 3), flat = (from, to, y, up, id) => sheetOf(us.map((u) => [[u, y, from(u)], [u, y, to(u)]]), [0, up, 0], id);
      const over = plan.hung ? [[wall(0), (u) => plan.edges(u)[0] + inset], [(u) => plan.edges(u)[1] - inset, wall(1)]] : [[wall(0), wall(1)]];
      for (const [n, s] of over) across(us[0], to, n, s, (a, b) => flat(a, b, high, -1, stone));
      for (const k of [0, 1]) {
        const w = wall(k), n = [0, 0, k ? -1 : 1], stands = k && siding !== undefined;
        if (!(k && door)) sheetOf(us.map((u) => [[u, stands ? platform : bed, w(u)], [u, join, w(u)]]), n, lower);
        sheetOf(us.map((u) => [[u, join, w(u)], [u, high, w(u)]]), n, stone);
      }
      for (const [from, to] of beds) flat(from, to, bed, 1, stone);
      for (const [rail, out] of tracks) layTrack(us, rail, out, siding !== undefined && rail !== plan.north);
      for (const deck of plan.decks) across(us[0], to, (u) => deck(u)[0] + 0.5, (u) => deck(u)[1] - (stopsAtWall(deck) ? 0 : 0.5), (a, b) => flat(a, b, platform, 1, floor));
    }
  }
  function stopsAtWall(deck) { return deck(0)[1] === plan.walls(0)[1]; }

  // Both ends: over the beds down to them, over the platforms down to those, round the
  // doors and round the tunnels. That of the siding is dark, it is not built.
  for (const [u, side] of [[ends.west, 1], [ends.east, -1]]) {
    const holes = tracks.map(([rail]) => rail(u)).sort((a, b) => a - b), own = openings.filter(({ at }) => at === (side > 0 ? "west" : "east"));
    const floors = plan.decks.map((deck) => deck(u)).map(([n, s], i) => [n + 0.35, stopsAtWall(plan.decks[i]) ? s : s - 0.35]);
    const covers = (w, list) => list.find(([a, b]) => w > a && w < b);
    const mouths = holes.map((r) => [r - mouth.wide, r + mouth.wide, r]);
    // Two tunnels may touch: the later one begins where the one before it ends.
    for (let i = 1; i < mouths.length; i++) if (mouths[i][0] < mouths[i - 1][1]) mouths[i - 1][1] = mouths[i][0];
    const [a, b] = plan.walls(u), all = [a, b, ...mouths.flat().filter((_, i) => i % 3 < 2), ...floors.flat(), ...own.flatMap(({ w, half }) => [w - half, w + half])].sort((p, q) => p - q);
    for (let i = 1; i < all.length; i++) {
      const [p, q] = [all[i - 1], all[i]], middle = (p + q) / 2;
      if (q - p < 1e-6) continue;
      const hole = covers(middle, mouths), door = own.find(({ w, half }) => Math.abs(middle - w) < half), onFloor = covers(middle, floors);
      const low = hole ? (w) => Math.min(high - 0.04, rails + mouthTop(w - hole[2])) : () => (onFloor ? platform + (door?.height ?? 0) : bed);
      const across = steps(p, q, hole ? 0.3 : 1.2), sheet = (y0, y1, id) => sheetOf([y0, y1].map((y) => across.map((w) => [u, y(w), w])), [side, 0, 0], id);
      sheet(low, () => high, stone);
      if (hole && hole[2] === siding) sheet(() => bed, low, dark);
      // The tunnels are wider than the tracks: there the platform shows its end.
      if (hole && onFloor && hole[2] !== siding) sheetOf([bed, platform].map((y) => [[u, y, p], [u, y, q]]), [-side, 0, 0], stone);
    }
  }

  for (const [i, { west, east, north, south }] of houses.entries()) {
    // One at the wall needs no side there.
    const atWall = south > plan.walls((west + east) / 2)[1] - 0.3;
    for (const [w, n] of atWall ? [[north, -1]] : [[north, -1], [south, 1]]) sheetOf([platform, high].map((y) => steps(west, east, 3).map((u) => [u, y, w])), [0, 0, n], stone);
    for (const [u, n, name] of [[west, -1, "house west"], [east, 1, "house east"]]) {
      const end = atWall ? plan.walls(u)[1] : south, own = openings.filter(({ at, of = 0 }) => at === name && of === i).sort((a, b) => a.w - b.w);
      const face = (a, b, low) => sheetOf([low, high].map((y) => steps(a, b, 1.45).map((w) => [u, y, w])), [n, 0, 0], stone);
      let from = north;
      for (const { w, half, height } of own) {
        if (w - half - from > 0.01) face(from, w - half, platform);
        face(w - half, w + half, platform + height);
        from = w + half;
      }
      if (end - from > 0.01) face(from, end, platform);
    }
  }

  if (plan.columns) postsOf(plan, kit);
  if (plan.hung) return hungCeiling(plan, kit);
  // Tubes right under the ceiling, in rows along each platform.
  for (const deck of plan.decks) for (const t of plan.rows) for (let u = ends.west + 1.5; u + 3 < ends.east; u += 5) {
    const [n, s] = deck(u + 1.5), w = n + (s - n) * t;
    if (inHouse(u, u + 3, w)) continue;
    box(u, u + 3, high - 0.09, high - 0.01, w - 0.06, w + 0.06, lamp);
    for (const t of [0.125, 0.375, 0.625, 0.875]) lamps.push([u + 3 * t, high - 0.13, w, 1.15, 0, -1]);
  }
}
