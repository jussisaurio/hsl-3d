import buffers from "./central-buffers.json" with { type: "json" };
import { orderedTracks } from "./platform-profile.js";
// The same straight platform tracks used by the street texture, in local metres.
export const trainLength = 75.2;
export function stationTracks(layer, size) {
  const tracks = [];
  for (let i = 0; i < layer.length; i++) {
    const f = layer.feature(i);
    if (f.properties.class !== "rail" || f.properties.subclass !== "rail")
      continue;
    const k = size / f.extent;
    for (const line of f.loadGeometry()) {
      const a = line[0],
        b = line.at(-1);
      const [north, south] = a.y < b.y ? [a, b] : [b, a];
      if (
        south.x * k > 200 ||
        south.y * k < 110 ||
        south.y * k > 340 ||
        north.y * k > 0
      )
        continue;
      const dx = (south.x - north.x) * k,
        dz = (south.y - north.y) * k;
      const length = Math.hypot(dx, dz);
      tracks.push({
        x: south.x * k,
        z: south.y * k,
        ux: dx / length,
        uz: dz / length,
        length,
      });
    }
  }
  // The mapped buffer face and the very end of the steel are different
  // points. Project each stop onto its own rendered centreline.
  if (tracks.length === buffers.length) {
    orderedTracks(tracks).forEach((t, i) => {
      const [id, x, z] = buffers[i];
      const tail = (t.x - x) * t.ux + (t.z - z) * t.uz;
      const miss = Math.abs((t.x - x) * t.uz - (t.z - z) * t.ux);
      if (miss < 0.5 && tail > 0 && tail < 35)
        t.stop = { id, tail, x: t.x - tail * t.ux, z: t.z - tail * t.uz };
    });
  }
  return tracks;
}
export function alignTrain(v, tracks, previous) {
  if (v.mode !== "train" || v.x < 12 || v.x > 205 || v.z < 0 || v.z > 348)
    return;
  let best,
    score = Infinity;
  for (const t of tracks) {
    const dx = t.x - v.x,
      dz = t.z - v.z;
    const along = dx * t.ux + dz * t.uz;
    const distance = Math.hypot(
      dx - t.ux * Math.max(0, along),
      dz - t.uz * Math.max(0, along),
    );
    // Keep a settled train on the same rail through small GPS fluctuations.
    const rank = distance - (previous === t ? 2 : 0);
    if (distance > 15 || rank >= score) continue;
    score = rank;
    best = { t, along };
  }
  if (!best) return;
  const { t, along } = best;
  const offset = Math.max((t.stop?.tail ?? 0) + trainLength / 2 + 1, along);
  v.x = t.x - t.ux * offset;
  v.z = t.z - t.uz * offset;
  const heading = (Math.atan2(t.ux, -t.uz) * 180) / Math.PI;
  v.angle =
    Math.cos(((v.angle - heading) * Math.PI) / 180) < 0
      ? heading + 180
      : heading;
  return t;
}
