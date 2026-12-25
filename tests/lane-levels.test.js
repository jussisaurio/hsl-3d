import assert from "node:assert/strict";
import { test } from "node:test";
import { follow, kerb, laneTiles, lanesOf, layCity } from "../bake-lane-levels.js";
import { forEachFootway } from "../domain/footway.js";
import { localTile, tileSize } from "../domain/grid.js";
import { footways } from "../footways.js";
import { walkingSurface } from "../island-spans.js";
import { apartIn } from "../lane-levels.js";
import { packStrolls, unpackStrolls } from "../simulation/stroll.js";

await layCity();
const near = laneTiles().filter((key) => { const [i, j] = localTile(key); return Math.hypot(i + 0.5, j + 0.5) < 3; });
const out = [0, 0, 0];
// The largest step on a straight way, every 5 cm, with the height that the crowd takes.
function steps(x, z, dx, dz, length, level, found, name) {
  let last;
  for (let d = 0; d <= length; d += 0.05) {
    walkingSurface(x + dx * d, z + dz * d, out, dx, dz, level);
    if (last !== undefined && Math.abs(out[0] - last) > kerb + 0.02) found.push(`${name} ${(out[0] - last).toFixed(2)} m at ${(x + dx * d).toFixed(1)}, ${(z + dz * d).toFixed(1)}`);
    last = out[0];
  }
  return last;
}

test("nobody who walks leaps higher than a kerb, on a lane or on a longer way", async () => {
  const lanes = [], ways = [], corners = [];
  let metres = 0;
  for (const key of near) {
    const [ox, oz] = localTile(key).map((v) => v * tileSize), walks = await lanesOf(key, footways);
    forEachFootway(walks, (x, z, u, v, density, raise, level) => {
      if (raise) return;
      const length = Math.hypot(u - x, v - z);
      metres += length;
      steps(x + ox, z + oz, (u - x) / length, (v - z) / length, length, level, lanes, key);
    });
    for (const { legs } of unpackStrolls(packStrolls(walks, apartIn(key)), ox, oz).flat()) {
      let last;
      for (const { x, z, dx, dz, length, level } of legs) {
        walkingSurface(x, z, out, dx, dz, level);
        if (last !== undefined && Math.abs(out[0] - last) > kerb + 0.02) corners.push(`${key} ${(out[0] - last).toFixed(2)} m at the corner ${x.toFixed(1)}, ${z.toFixed(1)}`);
        last = steps(x, z, dx, dz, length, level, ways, key);
      }
    }
  }
  assert(metres > 300000, `only ${metres} m of lanes`);
  const all = { lanes, ways: [...new Set(ways)], corners: [...new Set(corners)] };
  assert.deepEqual(all, { lanes: [], ways: [], corners: [] });
});

test("a path under a bridge stays below, and one that leads onto it goes up", () => {
  // Beside the bridge at -822, -1931, where the crowd used to leap 6.3 m, and one onto a bridge in the south.
  assert.equal(follow(-816.4, -1914.3, -827.1, -1948.1).pieces[0][2], -1);
  assert.equal(follow(-1415.5, 2599.7, -1350.8, 2634.2).pieces[0][2], 1);
  assert(follow(0, 300, 20, 300).plain);
});
