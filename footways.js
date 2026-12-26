import { appendFootway } from "./domain/footway.js";
import { layLevels } from "./lane-levels.js";
import { roofCell } from "./domain/roof-grid.js";
import { localTile, stationTile, tileSize, tileKey } from "./domain/grid.js";
import outlines from "./central-platforms.json" with { type: "json" };
import { section } from "./platform-profile.js";
const northStationTile = tileKey(0, -1);
// The map has paths along the platforms of the metro, high over the street and
// between the rails: Kalasatama, Kulosaari, Myllypuro, Kontula, Mellunmäki, Rastila and Vuosaari
// as [x, z, x, z] of their middle.
const metro = [[2050, -1478, 2175, -1450], [3751, -1603, 3917, -1635],
  [7544, -5708, 7595, -5585], [7913, -6812, 8035, -6882], [9461, -7185, 9596, -7268], [10040, -3480, 10169, -3434], [11171, -3648, 11346, -3672]];
const alongMetro = (x, z) => metro.some(([a, b, c, d]) => {
  const u = c - a, w = d - b, t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * w) / (u * u + w * w)));
  return Math.hypot(x - a - t * u, z - b - t * w) < 9;
});
// Bake walking corridors in tile-local metres. Never generate routes from the
// live feed. Endpoints stop short of carriageway crossings and building walls.
export const footways = (layer, key, heights) => new Float32Array(layLevels(key, bareFootways(layer, key, heights)));
// Without their levels, for the bake that finds them.
export function bareFootways(layer, key, heights) {
  const lanes = [], [west, north] = localTile(key).map((v) => v * tileSize);
  function route(x, z, u, v, density = 1, raise = 0, forced = false) {
    const length = Math.hypot(u - x, v - z);
    if (length < 11 || Math.min(x, z, u, v) < 0 || Math.max(x, z, u, v) > tileSize)
      return;
    if (!forced) {
      if (alongMetro(x + west, z + north) && alongMetro(u + west, v + north)) return;
      // The elevated islands have their own surveyed walking lanes below.
      if (key === northStationTile && Math.min(x, u) < 190 && Math.max(z, v) > 1040)
        return;
      if (key === stationTile && Math.min(x, u) < 185 && Math.min(z, v) < 330)
        return;
      if (
        key === stationTile &&
        ((x > 715 - 55 && x < 805 && z > 396 && z < 552) ||
          (x > 62 && x < 202 && z < 420))
      )
        return;
      for (let k = 2; k < length - 1; k += 3) {
        const a = x + ((u - x) * k) / length,
          b = z + ((v - z) * k) / length;
        if (heights?.[roofCell(a, b)]) return;
      }
    }
    appendFootway(lanes,x,z,u,v,density,raise);
  }
  for (let i = 0; i < layer?.length; i++) {
    const f = layer.feature(i),
      p = f.properties;
    if (
      f.type !== 2 ||
      p.class !== "path" ||
      p.brunnel ||
      !["pedestrian", "footway", "platform"].includes(p.subclass)
    )
      continue;
    const scale = tileSize / f.extent;
    for (const ring of f.loadGeometry()) {
      let start = 0;
      for (let j = 1; j < ring.length; j++) {
        const a = ring[start],
          b = ring[j],
          c = ring[j + 1];
        if (c && Math.hypot(b.x - a.x, b.y - a.y) * scale < 75) {
          const cross = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
          if (Math.abs(cross) * scale < 0.62 * Math.hypot(c.x - a.x, c.y - a.y))
            continue;
        }
        route(
          a.x * scale,
          a.y * scale,
          b.x * scale,
          b.y * scale,
          p.subclass === "footway" ? 0.59 : 1.55,
        );
        start = j;
      }
    }
  }
  if (key === stationTile) {
    const walk = (x, z, u, v, density = 3, raise = 0) =>
      route(x, z, u, v, density, raise, true);
    // The kerb lies at z 410 in the west and 405 in the east. Many who start on
    // these five walk on over the square, so more start here than are seen at once.
    walk(83.5, 407.5, 194, 403, 7.5);
    // West over the mapped square, round the north side of the metro entrance.
    walk(88, 406.5, 81, 397);
    walk(81, 397, 62, 398);
    walk(62, 398, 61.5, 411);
    walk(61.5, 411, 41.5, 418);
    walk(91, 407, 137, 402, 6);
    walk(151, 404, 194, 400, 6);
    walk(139, 399, 192, 405, 4.5);
    walk(146, 399, 95, 407.5, 4.5);
    walk(201, 381, 202, 405);
    walk(203.5, 386, 198.3, 302);
    walk(259, 390, 290, 400);
    walk(264, 366, 306, 380);
    walk(681, 555, 789, 554, 2.8, 0.19);
    walk(679, 516, 782, 509, 2.4, 0.19);
    walk(768, 507, 732, 557, 1.8, 0.19);
    walk(687, 559, 719, 503, 2.6, 0.19);
  }
  if (key === northStationTile || key === stationTile) {
    const north = key === northStationTile;
    for (const points of Object.values(outlines)) {
      const zs = points.map((p) => p[1]);
      const low = north ? Math.min(...zs) + 8 : 3;
      const high = north ? -3 : Math.max(...zs) - 8;
      const centre = (z) => {
        const bounds = section(points, z);
        return bounds && bounds[1] - bounds[0] > 2.5
          ? (bounds[0] + bounds[1]) / 2
          : null;
      };
      const offset = north ? tileSize : 0;
      for (let z = low; z < high; z += 32) {
        const end = Math.min(z + 32, high);
        const x = centre(z),
          u = centre(end);
        if (x === null || u === null || Math.abs(x - u) > 10) continue;
        const safe = [0.25, 0.5, 0.75].every((t) => {
          const m = centre(z + (end - z) * t);
          return m !== null && Math.abs(m - x - (u - x) * t) < 0.45;
        });
        if (safe)
          route(
            x,
            z + offset,
            u,
            end + offset,
            north ? 0.47 : 0.94,
            0.55,
            true,
          );
      }
    }
  }
  return lanes;
}
