import { roofCells as cells, roofStep } from "./roof-grid.js";

// Light of the street lamps on the walls around them. Shares a texture with
// the shadow heights: red is the altitude below which the sun is blocked,
// green the lamplight. Houses stop the light, so courtyards stay dark.
const reach = 27, span = Math.ceil(reach / roofStep), bulb = 7;
export function streetGlow(shadow, heights, lamps) {
  const light = new Float32Array(cells * cells);
  for (let n = 0; n < lamps.length; n += 3) {
    const u = lamps[n] / roofStep, v = lamps[n + 1] / roofStep;
    const ci = Math.floor(u), cj = Math.floor(v);
    for (let j = Math.max(0, cj - span); j <= Math.min(cells - 1, cj + span); j++)
      for (let i = Math.max(0, ci - span); i <= Math.min(cells - 1, ci + span); i++) {
        const dx = i + 0.5 - u, dz = j + 0.5 - v, away = Math.hypot(dx, dz) * roofStep;
        const fall = 1 - (away / reach) ** 2;
        if (fall <= 0) continue;
        // The last two cells may belong to the lit house itself.
        const steps = Math.floor(away / roofStep) - 2;
        let open = true;
        for (let k = 1; k <= steps && open; k++) {
          const t = k / (steps + 2);
          open = heights[Math.floor(v + dz * t) * cells + Math.floor(u + dx * t)] < bulb;
        }
        if (open) light[j * cells + i] += (fall * fall) / (1 + away * away * 0.012);
      }
  }
  const map = new Uint8Array(cells * cells * 2);
  for (let i = 0; i < light.length; i++) {
    map[2 * i] = shadow[i];
    map[2 * i + 1] = 255 * (1 - Math.exp(-1.6 * light[i]));
  }
  return map;
}
