import { stalls } from "./market-layout.js";

// Eight samples per metre. The RG channels hold sky occlusion and warm
// bounced light. This shares ground UVs so it follows the actual terrain.
export function bakeMarketLight() {
  const width = 1280,
    height = 512,
    values = new Uint8Array(width * height * 2);
  const attenuation = (distance, k) => 1 / (1 + Math.max(0, distance) ** 2 * k);
  for (const { x, z, front, yaw, tone } of stalls) {
    const mx = (x - 750) * 8 - 0.5,
      my = (z - 726) * 8 - 0.5;
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    const fabric = tone === "o" ? 1 : tone === "c" ? 0.49 : 0.08;
    for (let j = Math.ceil(my - 27); j <= my + 27; j++)
      for (let i = Math.ceil(mx - 27); i <= mx + 27; i++) {
        if (i < 0 || j < 0 || i >= width || j >= height) continue;
        const a = (i - mx) * 0.125,
          b = (j - my) * 0.125;
        const u = Math.abs(a * c - b * s),
          v = (a * s + b * c) * front;
        const roof = attenuation(Math.max(u, Math.abs(v)) - 0.87, 1.55);
        const counter = attenuation(
          Math.max(u - 1.305, Math.abs(v - 1.024) - 0.36),
          28,
        );
        const foot = attenuation(
          Math.max(Math.abs(u - 1.4), Math.abs(Math.abs(v) - 1.4)) - 0.083,
          84,
        );
        const back = attenuation(
          Math.max(u - 1.19, Math.abs(v + 1.19) - 0.24),
          25,
        );
        const edge = Math.max(0, Math.min(1, 3.35 - Math.max(u, Math.abs(v))));
        const k = 2 * (j * width + i);
        const contact = Math.max(counter, foot, back);
        values[k] = Math.min(
          154,
          values[k] + edge * (33 * roof + 101 * contact),
        );
        values[k + 1] = Math.min(
          255,
          values[k + 1] + edge * fabric * (141 * roof + 57 * contact),
        );
      }
  }
  return values;
}
