import { DataTexture, LinearFilter } from "three";
import { heightAt, terrainPending } from "./terrain.js";
import { lampsNow, visitLamps } from "./streets.js";

// Sea fog from above, one texel for each 110 metres: how high its top lies, and
// how many lamps shine into it. It stands highest over open water, sinks over the
// warmer town and covers the streets, but not the hills. The station reports
// the visibility alone, so this shape is simulated.
const cells = 128, side = 14000, x = -6500, z = -6300, cell = side / cells;
const step = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

// Three box blurs one after another are a soft round one.
export function blurred(values, reach) {
  let from = Float32Array.from(values), to = new Float32Array(from.length);
  for (let pass = 0; pass < 6; pass++) {
    const along = pass % 2 ? cells : 1, across = pass % 2 ? 1 : cells;
    for (let row = 0; row < cells; row++) {
      const at = (i) => from[row * across + Math.min(cells - 1, Math.max(0, i)) * along];
      let sum = 0;
      for (let i = -reach; i <= reach; i++) sum += at(i);
      for (let i = 0; i < cells; i++) {
        to[row * across + i * along] = sum / (2 * reach + 1);
        sum += at(i + reach + 1) - at(i - reach);
      }
    }
    [from, to] = [to, from];
  }
  return from;
}
// Metres above the sea, for each cell.
export function fogTops(height) {
  const land = new Float32Array(cells * cells), sea = new Float32Array(cells * cells);
  for (let j = 0, k = 0; j < cells; j++) for (let i = 0; i < cells; i++, k++) {
    land[k] = height(x + (i + .5) * cell, z + (j + .5) * cell);
    sea[k] = land[k] < .15 ? 1 : 0;
  }
  const wide = blurred(sea, 3), hills = blurred(land, 1);
  return wide.map((share, k) => Math.min(37, Math.max(17 + 19 * step(.08, .62, share), hills[k] + 10)));
}
export function fogMap() {
  const data = new Uint8Array(cells * cells * 4), texture = new DataTexture(data, cells, cells);
  texture.minFilter = texture.magFilter = LinearFilter;
  let partly, lamps, looked = -Infinity;
  function follow() {
    const now = performance.now();
    if (now - looked < 2000) return;
    looked = now;
    if (partly !== terrainPending()) {
      partly = terrainPending();
      fogTops(heightAt).forEach((top, k) => { data[4 * k] = top * 4; });
      texture.needsUpdate = true;
    }
    if (lamps !== lampsNow()) {
      lamps = lampsNow();
      const count = new Float32Array(cells * cells);
      visitLamps((a, b) => {
        const i = Math.floor((a - x) / cell), j = Math.floor((b - z) / cell);
        if (i >= 0 && j >= 0 && i < cells && j < cells) count[j * cells + i]++;
      });
      // Eight lamps in a cell are a well lit street.
      blurred(count, 1).forEach((n, k) => { data[4 * k + 1] = 255 * (1 - Math.exp(-n / 5)); });
      texture.needsUpdate = true;
    }
  }
  follow();
  return { texture, x, z, side, follow };
}
