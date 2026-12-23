import { shelterLayout } from "./domain/shelter.js";
import * as T from "three";
const empty = [];
const { roof: canopy } = shelterLayout;
// Quarter-metre cells with a small guard around the projected drip edge.
const along = canopy.halfLength * 4 + 0.25;
const across = canopy.halfDepth * 4 + 0.25;
const radius = Math.ceil(Math.hypot(along, across));

// Match the world's 2 m raster, with a finer quarter-metre mask for the
// narrow, rotated stop roofs. The 22 m particle cube has 5 m of guard band.
const side = 128;
export function rainCover() {
  const data = new Float32Array(side * side);
  const texture = new T.DataTexture(data, side, side, T.RedFormat, T.FloatType);
  const origin = new T.Vector2();
  const local = [];
  // Terrain on the same 2 m lattice, for splashes.
  const heights = new Float32Array(256);
  const ground = new T.DataTexture(heights, 16, 16, T.RedFormat, T.FloatType);
  let last = -Infinity, previousRoofs;
  function refresh(now, eye, roofAt, shelterRoofs = empty, heightAt) {
    if (
      previousRoofs === shelterRoofs &&
      now >= last &&
      now - last < 500 &&
      Math.abs(eye.x - origin.x - 16) < 4 &&
      Math.abs(eye.z - origin.y - 16) < 4
    )
      return;
    previousRoofs = shelterRoofs;
    last = now;
    const x = 2 * Math.round(eye.x / 2) - 16;
    const z = 2 * Math.round(eye.z / 2) - 16;
    origin.set(x, z);
    if (heightAt) {
      for (let k = 0; k < 256; k++) heights[k] = heightAt(x + 2 * (k & 15) + 1, z + 2 * (k >> 4) + 1);
      ground.needsUpdate = true;
    }
    for (let j = 0; j < side; j += 8) {
      for (let i = 0; i < side; i += 8) {
        const h = roofAt(x + i / 4 + 1, z + j / 4 + 1, true);
        const start = j * side + i;
        data.fill(Number.isFinite(h) ? h : -1000, start, start + 8);
      }
      for (let k = 1; k < 8; k++)
        data.copyWithin((j + k) * side, j * side, (j + 1) * side);
    }
    local.length = 0;
    for (const q of shelterRoofs) {
      const a = (q.x - x) * 4 - 0.5,
        b = (q.z - z) * 4 - 0.5;
      if (a < -radius || b < -radius || a > side + radius || b > side + radius) continue;
      const roof = q.base + canopy.top;
      if (roofAt(q.x, q.z, true) <= roof) local.push(q);
      for (let j = Math.max(0, Math.ceil(b - radius)); j < side && j <= b + radius; j++)
        for (
          let i = Math.max(0, Math.ceil(a - radius));
          i < side && i <= a + radius;
          i++
        ) {
          const u = (i - a) * q.c + (j - b) * q.s;
          const v = (j - b) * q.c - (i - a) * q.s;
          if (Math.abs(u) > along || Math.abs(v) > across) continue;
          const k = j * side + i;
          data[k] = Math.max(data[k], roof);
        }
    }
    texture.needsUpdate = true;
  }
  function sound(camera, strength, field) {
    const eye = camera.position,
      right = camera.matrixWorld.elements;
    let best = 0,
      pan = 0;
    for (const q of local) {
      const dx = q.x - eye.x,
        dz = q.z - eye.z;
      const u = Math.max(0, Math.abs(dx * q.c + dz * q.s) - canopy.halfLength);
      const v = Math.max(0, Math.abs(dz * q.c - dx * q.s) - canopy.halfDepth);
      const d = Math.hypot(u, v, eye.y - q.base - canopy.top);
      const volume = Math.max(0, 1 - d / 10) ** 2;
      if (volume <= best) continue;
      best = volume;
      pan = (dx * right[0] + dz * right[2]) / Math.sqrt(7 + dx * dx + dz * dz);
    }
    field.rain[0] = 0.105 * strength * (1 - 0.55 * best);
    field.patter[0] = 0.16 * strength * best;
    field.patter[1] = pan;
  }
  function nearest(eye) {
    let best = 900, found;
    for (const q of local) {
      const d = (q.x - eye.x) ** 2 + (q.z - eye.z) ** 2;
      if (d < best) { best = d; found = q; }
    }
    return found;
  }
  return { texture, ground, origin, refresh, sound, nearest };
}
