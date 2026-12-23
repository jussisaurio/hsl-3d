import {
  kerbed,
  roadWidths,
  strip,
  stripCode,
  tracks,
} from "./domain/street-strips.js";
import { terminalTrack } from "./domain/platform-layout.js";
import { stationTile } from "./domain/grid.js";
import { pasilaTile, pasilaRail } from "./pasila.js";
import {
  stationPaint,
  tracedCrossing,
  crossingRails,
} from "./station-paint.js";
import { markCrossings } from "./crossings.js";
import { roadClearance } from "./road-clearance.js";
import { railCurves } from "./rail-curves.js";
import { span as size } from "./surface.js";

// Every road leaves each of its vertices in one or two directions.
function collectArms(arms, line, half) {
  function arm(x, z, dx, dz, d) {
    const key = Math.round(x * 64) * 1e6 + Math.round(z * 64);
    if (!arms.has(key)) arms.set(key, []);
    arms.get(key).push({ x, z, dx, dz, d, half });
  }
  for (const { x, y, ux, uy, d } of line) {
    arm(x, y, ux, uy, d);
    arm(x + ux * d, y + uy * d, -ux, -uy, d);
  }
}

// Where roads meet, the wider one would otherwise draw its kerb and lane
// lines straight across the side street. Lay plain asphalt over each arm
// from the junction to just past the edge of the roads that cross it.
function openMouths(arms, out) {
  for (const node of arms.values()) {
    if (node.length < 3) continue;
    for (const { x, z, dx, dz, d, half } of node) {
      let reach = 0;
      for (const other of node) {
        const sine = Math.abs(dx * other.dz - dz * other.dx);
        if (sine < 0.35) continue;
        const cosine = Math.abs(dx * other.dx + dz * other.dz);
        reach = Math.max(reach, (other.half + half * cosine) / sine + 0.45);
      }
      reach = Math.min(reach, d, 15);
      if (!reach) continue;
      const kind = stripCode(strip.junction, half);
      const corner = (t, s) => out.push(x + dx * t - dz * s, 0.012, z + dz * t + dx * s, s, t, kind);
      corner(0, -half);
      corner(reach, -half);
      corner(reach, half);
      corner(reach, half);
      corner(0, half);
      corner(0, -half);
    }
  }
}

// Street-level strips preserve lane markings at zoom levels beyond the base map.
export function roads(layer, lamps, key, platforms) {
  const rails = [],
    railway = [];
  // Render each surface in deterministic order over the depth-tested ground.
  // Continuous miter joins keep curves watertight, including the outer kerb.
  const mouthLayer = 1 + Math.ceil(Math.max(...Object.values(roadWidths)) / 2);
  const tracksLayer = mouthLayer + 1;
  const arms = new Map();
  const surfaces = Array.from({ length: tracksLayer + 1 }, () => []),
    segments = [];
  for (let i = 0; i < layer?.length; i++) {
    const f = layer.feature(i),
      p = f.properties;
    if (f.type !== 2) continue;
    const tunnel = p.brunnel === "tunnel";
    if (
      tunnel &&
      (key !== pasilaTile || p.class !== "rail" || p.subclass !== "rail")
    )
      continue;
    const tram =
      p.class === "transit" &&
      (p.subclass === "tram" || p.subclass === "light_rail");
    const rail = p.class === "rail" || tram;
    const half = rail
      ? (tram ? tracks.tram : tracks.railway).halfWidth
      : roadWidths[p.class] / 2;
    if (!half) continue;
    const code = stripCode(
      tram ? strip.tram : rail ? strip.railway : strip.road,
      half,
    );
    const pavement = stripCode(strip.pavement, half);
    const k = size / f.extent;
    for (const path of f.loadGeometry()) {
      const ring = tunnel ? pasilaRail(path, k) : path;
      if (!ring) continue;
      const terminal =
        platforms && p.class === "rail" && p.subclass === "rail"
          ? terminalTrack(platforms, ring, k)
          : undefined;
      const line = [];
      let length = 0;
      for (let j = 1; j < ring.length; j++) {
        const a = ring[j - 1],
          b = ring[j],
          x = a.x * k,
          y = a.y * k,
          dx = (b.x - a.x) * k,
          dy = (b.y - a.y) * k;
        const d = Math.hypot(dx, dy);
        if (d < 0.1) continue;
        const ux = dx / d,
          uy = dy / d;
        if (tram) rails.push(x, y, x + dx, y + dy);
        if (p.class === "rail" && p.subclass === "rail")
          railway.push(x, y, x + dx, y + dy);
        if (!rail) segments.push([x, y, ux, uy, d, half]);
        line.push({ x, y, ux, uy, d, length });
        length += d;
      }
      if (!rail && !terminal) collectArms(arms, line, half);
      const surfaceLine = tram ? railCurves(line) : line;
      for (let j = 0; j < surfaceLine.length; j++) {
        const { x, y, ux, uy, d, length } = surfaceLine[j];
        function join(other) {
          if (!other) return [-uy, ux];
          const denom = Math.max(0.55, 1 + other.ux * ux + other.uy * uy);
          return [-(uy + other.uy) / denom, (ux + other.ux) / denom];
        }
        const start = join(surfaceLine[j - 1]),
          end = join(surfaceLine[j + 1]);
        function band(buffer, left, right, kind) {
          function vertex(t, side, m) {
            const px = x + ux * t + m[0] * side;
            const pz = y + uy * t + m[1] * side;
            const along = terminal
              ? (px - terminal.stop.x) * terminal.ux +
                (pz - terminal.stop.z) * terminal.uz
              : length + t;
            buffer.push(px, 0.012, pz, side, along, kind);
          }
          vertex(0, left, start);
          vertex(d, left, end);
          vertex(d, right, end);
          vertex(d, right, end);
          vertex(0, right, start);
          vertex(0, left, start);
        }
        if (!rail && kerbed(half)) {
          band(surfaces[0], -half - 1.95, -half, pavement);
          band(surfaces[0], half, half + 1.95, pavement);
        }
        band(
          surfaces[rail ? tracksLayer : Math.ceil(half)],
          -half,
          half,
          terminal ? stripCode(strip.terminal, half) : code,
        );
      }
    }
  }
  openMouths(arms, surfaces[mouthLayer]);
  const road = new Float32Array(surfaces.reduce((n, a) => n + a.length, 0));
  let offset = 0;
  for (const a of surfaces) {
    road.set(a, offset);
    offset += a.length;
  }
  const occupied = roadClearance(segments, rails, railway);
  const curb = [];
  // Remove poles within a cross-street or another carriageway.
  for (let i = 0; i < lamps.length; i += 3) {
    const a = lamps[i + 2] / 100,
      x = lamps[i] - Math.cos(a) * 1.25,
      y = lamps[i + 1] + Math.sin(a) * 1.25;
    if (occupied(x, y)) continue;
    curb.push(x, y, a * 100);
  }
  return {
    road,
    occupied,
    curb,
    rails: new Float32Array(rails),
    railway: new Float32Array(railway),
  };
}

export function markedStrips(raw, key, points) {
  const station = key === stationTile;
  const marked = markCrossings(
    raw,
    station ? points?.filter((point) => !tracedCrossing(point)) : points,
  );
  if (!station) return marked;
  const paint = stationPaint();
  const steel = crossingRails(raw);
  const combined = new Float32Array(
    marked.length + paint.length + steel.length,
  );
  combined.set(marked);
  combined.set(paint, marked.length);
  combined.set(steel, marked.length + paint.length);
  return combined;
}
