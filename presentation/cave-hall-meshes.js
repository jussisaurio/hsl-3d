import { levels } from "../domain/metro-way.js";
import { finish } from "../metro-way-meshes.js";

// What a hall in open rock has in place of a grid of steel (metro-hall-meshes.js): the rock
// comes down to houses with brown ribs over a plinth, a band with the name runs round them,
// and flat ceilings hang over both edges of the platform between two rows of lamps.
const { ceiling, lamp, steel, stone, dark, ribbed } = finish, { platform } = levels;
const plinth = platform + 0.7, band = platform + 2.36, high = 0.52;

export function caveFittings(plan, { over, sheetOf, steps, signs, lamps, faces: { box } }) {
  const { cave, ends, houses, openings } = plan, top = platform + cave.low;
  for (const [i, { west, east, north, south }] of houses.entries()) {
    const sides = [[[west, north], [east, north], [0, -1]], [[east, north], [east, south], [1, 0], "house east"], [[east, south], [west, south], [0, 1]], [[west, south], [west, north], [-1, 0], "house west"]];
    for (const [a, b, [nu, nw], name] of sides) {
      if (nu && (a[0] === ends.west || a[0] === ends.east)) continue;
      const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), n = [nu, 0, nw], points = steps(0, l, 1.6).map((s) => [a[0] + d[0] * s / l, a[1] + d[1] * s / l]);
      const wall = (y0, y1, id) => sheetOf([y0, y1].map((y) => points.map(([u, w]) => [u, y, w])), n, id);
      const door = openings.find(({ at, of = 0 }) => at === name && of === i), light = (s, k, f) => lamps.push([a[0] + d[0] * s / l + nu * 0.5, top + 0.1, a[1] + d[1] * s / l + nw * 0.5, k, 0, f]);
      // Lamps on the band throw their light up the rock.
      for (let s = 1.2; s < l; s += 3.2) { light(s, 1.5, 1); const u = a[0] + d[0] * s / l + nu * 0.22, w = a[1] + d[1] * s / l + nw * 0.22; if (!door) box(u - 0.07, u + 0.07, band + high + 0.02, band + high + 0.2, w - 0.07, w + 0.07, dark); }
      if (door) {
        // The house is open here as wide as its shaft, under a flat roof that stands out.
        const out = nu * 2.2, [u0, u1] = [Math.min(west === a[0] ? west + out : east, a[0]), Math.max(west === a[0] ? west : east + out, a[0])], y = platform + door.height + 0.03;
        wall(platform + door.height, top + 0.4, dark);
        box(u0, u1, y, y + 0.12, door.w - door.half - 0.7, door.w + door.half + 0.7, ceiling);
        for (const w of [-2.8, 0, 2.8]) { const u = (u0 + u1) / 2; box(u - 0.14, u + 0.14, y - 0.03, y - 0.005, door.w + w - 0.14, door.w + w + 0.14, lamp); lamps.push([u, y - 0.08, door.w + w, 1.2, 0, -1]); }
        for (const [w0, w1] of [[north, door.w - door.half], [door.w + door.half, south]]) sheetOf([platform, platform + door.height].map((y) => [[a[0], y, w0], [a[0], y, w1]]), n, stone);
        continue;
      }
      wall(platform, plinth, stone); wall(plinth, top + 0.4, ribbed);
      // Read from the outside, the band goes on to the left of who looks at it.
      const way = [-d[0] / l, -d[1] / l], start = [b[0] + nu * 0.05, b[1] + nw * 0.05], named = Math.min(4.2, l), rest = (l - named) / 2;
      const plate = (s, long, part) => long > 0.05 && signs.push({ at: [start[0] + way[0] * s, band, start[1] + way[1] * s], way, size: [long, high], row: 0, ...(part && { part }) });
      plate(0, rest, [0.01, 0.16]); plate(rest, named); plate(rest + named, rest, [0.01, 0.16]);
    }
  }
  // The flat ceilings. The rails bend a little, and so do these.
  const { height, wide, pitch } = cave.panels, y = platform + height;
  for (const k of [0, 1]) for (let u = ends.west + 0.3; u < ends.east - 1; u += pitch) {
    const to = Math.min(ends.east - 0.3, u + pitch - 0.03), way = k ? -1 : 1, edge = plan.edges((u + to) / 2)[k] + way * 0.15, inner = edge + way * wide;
    box(u, to, y, y + 0.14, Math.min(edge, inner), Math.max(edge, inner), ceiling);
    for (const w of [edge + way * 0.2, inner - way * 0.2]) {
      const [a, b] = [u + 0.5, to - 0.5];
      if (b - a < 1) continue;
      box(a, b, y - 0.07, y - 0.005, w - 0.13, w + 0.13, lamp);
      for (let i = 0; i < 8; i++) lamps.push([a + (b - a) * (i + 0.5) / 8, y - 0.12, w, 0.55 * (b - a) / 3, 0, -1]);
      box((u + to) / 2 - 0.012, (u + to) / 2 + 0.012, y + 0.14, over((u + to) / 2, w) + 0.1, w - 0.012, w + 0.012, dark);
    }
  }
  // A few spots hang from the rock between them.
  for (let u = ends.west + 4; u < ends.east - 2; u += 9.4) for (const w of cave.spots) {
    if (houses.some((one) => u > one.west - 1.5 && u < one.east + 1.5 && w > one.north - 1 && w < one.south + 1)) continue;
    const low = platform + 4.1;
    box(u - 0.09, u + 0.09, low, low + 0.3, w - 0.09, w + 0.09, steel); box(u - 0.07, u + 0.07, low - 0.02, low - 0.004, w - 0.07, w + 0.07, lamp);
    box(u - 0.012, u + 0.012, low + 0.3, over(u, w) + 0.1, w - 0.012, w + 0.012, dark);
    lamps.push([u, low - 0.1, w, 2.4, 0, -1], [u, low + 0.4, w, 0.8, 0, 1]);
  }
}
