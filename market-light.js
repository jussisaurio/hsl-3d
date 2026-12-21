// RG channels hold sky occlusion and warm bounced light. Return the
// actual raster dimensions with the transferable pixels.
export function bakeMarketLight({ frame, stalls, apron, yaw: skew }, samples = 8) {
  const width = Math.round(frame.width * samples);
  const height = Math.round(frame.depth * samples);
  if (!(width > 0 && height > 0)) throw Error("Invalid market resolution");
  const sx = width / frame.width, sz = height / frame.depth;
  const values = new Uint8Array(width * height * 2);
  const radius = 3.35;
  const rx = Math.ceil(radius * sx), rz = Math.ceil(radius * sz);
  const attenuation = (distance, k) => 1 / (1 + Math.max(0, distance) ** 2 * k);
  for (const { x, z, front, yaw, canopy } of stalls) {
    const mx = (x - frame.x) * sx - 0.5,
      my = (z - frame.z) * sz - 0.5;
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    const fabric = canopy.bounce;
    for (let j = Math.ceil(my - rz); j <= my + rz; j++)
      for (let i = Math.ceil(mx - rx); i <= mx + rx; i++) {
        if (i < 0 || j < 0 || i >= width || j >= height) continue;
        const a = (i - mx) / sx,
          b = (j - my) / sz;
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
        const edge = Math.max(0, Math.min(1, radius - Math.max(u, Math.abs(v))));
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
  return { width, height, values, frame, apron, skew };
}
