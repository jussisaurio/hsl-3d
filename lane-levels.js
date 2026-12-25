import levels from "./lane-levels.json" with { type: "json" };
import { forEachFootway, appendFootway } from "./domain/footway.js";

// Which lanes run on a bridge, which below it, and where a lane has to end since
// no step leads on. bake-lane-levels.js finds out: a direction alone cannot tell
// somebody on a bridge from somebody on the path beside it.
const same = (row, lane) => row.every((v, i) => Math.abs(v - lane[i]) < 0.02);
export function layLevels(key, lanes) {
  const rows = levels[key]?.lanes;
  if (!rows) return lanes;
  const result = [];
  forEachFootway(lanes, (x, z, u, v, density, raise) => {
    const row = rows.find(({ at }) => same(at, [x, z, u, v]));
    if (!row) return appendFootway(result, x, z, u, v, density, raise);
    const length = Math.hypot(u - x, v - z), dx = (u - x) / length, dz = (v - z) / length;
    for (const [a, b, level] of row.pieces) appendFootway(result, x + dx * a, z + dz * a, x + dx * b, z + dz * b, density, raise, level);
  });
  return result;
}
// Places where two lanes pass over each other, in metres of the tile. No way turns there.
export const apartIn = (key) => levels[key]?.apart ?? [];
