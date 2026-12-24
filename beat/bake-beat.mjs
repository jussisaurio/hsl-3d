import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const base = resolve(process.argv[2] || ".");
const { VectorTile } = await import(
  base + "/node_modules/@mapbox/vector-tile/index.js"
);
const { PbfReader } = await import(base + "/node_modules/pbf/index.js");
const { roofFloor } = await import(base + "/domain/camera.js");
const { walkingProfile } = await import(base + "/domain/street.js");
const { sampleTile } = await import(base + "/surface.js");
const { footways } = await import(base + "/footways.js");
const { roads } = await import(base + "/road-strips.js");
const { extrude } = await import(base + "/buildings.js");
const { tileProps } = await import(base + "/tile-props.js");
const read = (p) => readFileSync(base + "/public/" + p);
const { roofCell } = await import(base + "/domain/roof-grid.js");
const { project, tileSize, originX, originZ } = await import(base + "/domain/grid.js");
const patterns = new Map();
for (const file of readdirSync(base + "/public/routes").filter((s) =>
  /^tram.*\.json$/.test(s),
)) {
  const line = file.slice(4, -5);
  const spans = [];
  for (const route of JSON.parse(read("routes/" + file))) {
    const coords = route.line.map(([lat, lon]) => project(lat, lon));
    for (let i = 1; i < coords.length; i++) {
      const [x, z] = coords[i - 1],
        [u, v] = coords[i],
        d = Math.hypot(u - x, v - z);
      if (d < 1) continue;
      spans.push({ x, z, ux: (u - x) / d, uz: (v - z) / d, d });
    }
  }
  patterns.set(line, spans);
}
const stops = JSON.parse(read("stops.json"));
const grid = sampleTile(0, 0, () => 0);
const canopies = JSON.parse(read("canopies.json"));
const courses = [];
function match(spans, x, z, dx, dz, max, expected) {
  let best = max,
    offset;
  for (const s of spans) {
    const a = s.x - x,
      b = s.z - z;
    if (
      Math.abs(a) > s.d + max ||
      Math.abs(b) > s.d + max ||
      s.ux * dx + s.uz * dz < 0.94
    )
      continue;
    const t = Math.min(s.d, Math.max(0, -a * s.ux - b * s.uz)),
      rx = a + t * s.ux,
      rz = b + t * s.uz;
    const side = rz * dx - rx * dz;
    if (
      Math.abs(rx * dx + rz * dz) > 5 ||
      Math.abs(side) < 2 ||
      (expected !== undefined && Math.abs(side - expected) > 7)
    )
      continue;
    const r = Math.hypot(rx, rz);
    if (r < best) {
      best = r;
      offset = side;
    }
  }
  return offset;
}
for (const file of readdirSync(base + "/public/tiles")
  .filter((f) => f.endsWith(".pbf"))
  .sort()) {
  const key = file.slice(0, -4),
    [a, b] = key.split("-").map(Number);
  const layers = new VectorTile(new PbfReader(read("tiles/" + file))).layers;
  const { occupied, rails } = roads(layers.transportation, []);
  if (!rails.length) continue;
  const track = [];
  for (let k = 0; k < rails.length; k += 4) {
    const x = rails[k],
      z = rails[k + 1],
      u = rails[k + 2],
      v = rails[k + 3],
      d = Math.hypot(u - x, v - z);
    if (d < 1) continue;
    track.push(
      { x, z, ux: (u - x) / d, uz: (v - z) / d, d },
      { x: u, z: v, ux: (x - u) / d, uz: (z - v) / d, d },
    );
  }
  const props = tileProps(key);
  const heights =
    layers.building &&
    extrude(
      layers.building,
      key,
      grid,
      undefined,
      canopies[key],
      props.finishes,
      props.ridges,
      props.roofs,
      { x: 0, z: 0, tops: props.heights },
    ).heights;
  const roof = (x, z) =>
    heights?.[roofCell(x, z)] || -Infinity;
  function blocked(px, pz, dx, dz) {
    for (let j = 0; j <= 4; j++) {
      const x = px - dx * 0.25 * j,
        z = pz - dz * 0.25 * j;
      if (
        Math.min(x, z, tileSize - x, tileSize - z) < 4 ||
        occupied(x, z, 0.65) ||
        roofFloor(x, z, roof) > walkingProfile.eyeHeight
      )
        return true;
    }
    return false;
  }
  const routes = footways(layers.transportation, key, heights);
  for (let i = 0; i < routes.length; i += 6) {
    const [x, z, u, v, , raised] = routes.subarray(i, i + 6);
    const len = Math.hypot(u - x, v - z);
    if (raised || len < 29) continue;
    for (const direction of [1, -1]) {
      const dx = ((u - x) * direction) / len,
        dz = ((v - z) * direction) / len;
      let safe = 0,
        last = -Infinity;
      for (let k = 1; k < len - 1; k++) {
        const px = (direction === 1 ? x : u) + dx * k,
          pz = (direction === 1 ? z : v) + dz * k;
        if (blocked(px, pz, dx, dz)) {
          safe = 0;
          continue;
        }
        safe++;
        if (safe < 27 || k - last < 10) continue;
        last = k;
        const fx = px + tileSize * (a - originX),
          fz = pz + tileSize * (b - originZ);
        const length = Math.min(48, safe - 2);
        const lines = [];
        let side;
        for (const [line, spans] of patterns) {
          const offset = match(spans, fx, fz, dx, dz, 23, side);
          if (offset === undefined) continue;
          if (
            ![25, 50, 75].every(
              (dist) =>
                match(
                  spans,
                  fx - dx * dist,
                  fz - dz * dist,
                  dx,
                  dz,
                  25,
                  offset,
                ) !== undefined,
            )
          )
            continue;
          lines.push(line);
          side ??= offset;
        }
        if (!lines.length) continue;
        const railSide = match(track, px, pz, dx, dz, 25, side);
        if (
          railSide === undefined ||
          Math.abs(railSide) < 3.2 ||
          match(
            track,
            px - dx * length,
            pz - dz * length,
            dx,
            dz,
            25,
            railSide,
          ) === undefined
        )
          continue;
        let place = "",
          nearest = 400;
        for (const [sx, sz, , , , name, codes] of stops) {
          const d = Math.hypot(sx - fx, sz - fz);
          if (
            d < nearest &&
            lines.some((line) => codes.split(/[, ]/).includes(line))
          ) {
            place = name;
            nearest = d;
          }
        }
        if (place)
          courses.push([
            +fx.toFixed(2),
            +fz.toFixed(2),
            +dx.toFixed(5),
            +dz.toFixed(5),
            length,
            +railSide.toFixed(1),
            lines,
            place,
          ]);
      }
    }
  }
}
console.log(
  courses.length,
  new Set(courses.map((c) => c[7])).size,
  JSON.stringify(courses).length,
  courses.slice(0, 2),
);
writeFileSync(
  new URL("./beat-courses.json", import.meta.url),
  JSON.stringify(courses) + "\n",
);
