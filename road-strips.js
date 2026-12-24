import {
  kerbed,
  roadWidths,
  strip,
  stripCode,
  stripAxis,
  stripStride,
  stripType,
  stripWidth,
  tracks,
  vertexStride,
} from "./domain/street-strips.js";
import { terminalTrack } from "./domain/platform-layout.js";
import { localTile, stationTile } from "./domain/grid.js";
import { pasilaTile, pasilaRail } from "./pasila.js";
import { stationPaint, tracedCrossing } from "./station-paint.js";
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

// Dashes, cracks, patches and kerb stones are laid out in metres along a street.
// Two tiles that share it start counting at different places, so both take the
// number at their common edge from where the street crosses it. The slope is
// small, because their corners differ by up to 40 cm. A line that crosses two
// edges gets one joint in the middle, in a gap between two dashes.
const dashes = 7.5;
export function runOn(line, column, row) {
  const marks = [];
  for (const { x, y, ux, uy, d, length } of line)
    for (const [from, step, other, turn, own, across] of [[x, ux, y, uy, column, row], [y, uy, x, ux, row, column]])
      for (const side of [0, 1]) {
        const t = (side * size - from) / step;
        if (!(t >= 0 && t < d)) continue;
        const at = other + turn * t;
        if (at < 0 || at > size) continue;
        // The number of the edge moves streets apart that cross at one height.
        const edge = Math.abs(own + side) % 97;
        marks.push({ at: length + t, shift: edge * 41 + (across * size + at) * 0.2 - length - t });
      }
  if (!marks.length || !marks.every(({ shift }) => Number.isFinite(shift))) return line;
  marks.sort((a, b) => a.at - b.at);
  const out = [];
  let mark = 0;
  const joint = () => {
    if (mark + 1 >= marks.length) return Infinity;
    const { at, shift } = marks[mark], middle = (at + marks[mark + 1].at) / 2;
    const gap = Math.round((middle + shift) / dashes) * dashes - shift;
    return gap > at && gap < marks[mark + 1].at ? gap : middle;
  };
  for (let { x, y, ux, uy, d, length } of line) {
    for (let cut = joint(); cut < length + d; cut = joint()) {
      const part = cut - length;
      if (part > 0.01) out.push({ x, y, ux, uy, d: part, length: length + marks[mark].shift });
      if (part > 0) { x += ux * part; y += uy * part; d -= part; length = cut; }
      mark++;
    }
    if (d > 0.01) out.push({ x, y, ux, uy, d, length: length + marks[mark].shift });
  }
  return out;
}

// The kerb and its course of setts beside a street.
export const pavementWidth = 1.3;
// How far a kerb strip reaches over the asphalt and over the paving. The
// shader raises the stone inside it.
const kerbReach = [-0.66, 0.95];
// Setts on either side of a rail pair, where the street is paved with them.
const bedHalf = 1.62;

// Split [0, d] where the answer of `test` changes. Short gaps are closed,
// because the plan is only as fine as its pixels.
function runs(d, test) {
  const count = Math.max(1, Math.round(d / 1.5)), step = d / count, out = [];
  let from = -1, last = -1;
  for (let i = 0; i < count; i++) {
    if (!test((i + 0.5) * step)) continue;
    if (from >= 0 && (i - last) * step > 3.2) { out.push([from * step, (last + 1) * step]); from = -1; }
    if (from < 0) from = i;
    last = i;
  }
  if (from >= 0) out.push([from * step, last === count - 1 ? d : (last + 1) * step]);
  return out;
}
const normal = (ux, uy) => [-uy, ux];
function miter(a, b) {
  const denom = Math.max(0.55, 1 + b.ux * a.ux + b.uy * a.uy);
  return [-(a.uy + b.uy) / denom, (a.ux + b.ux) / denom];
}

// The outlines of mapped squares and pavements are their kerbs, wherever
// asphalt lies on one side only.
function mappedKerbs(layer, ground, out) {
  const code = stripCode(strip.kerb, 4);
  for (let i = 0; i < layer.length; i++) {
    const f = layer.feature(i), p = f.properties;
    if (f.type !== 3 || p.class !== "path" || p.brunnel || p.subclass === "steps") continue;
    const k = size / f.extent;
    for (const ring of f.loadGeometry()) {
      const line = [];
      let length = 0;
      for (let j = 1; j < ring.length; j++) {
        const a = ring[j - 1], dx = (ring[j].x - a.x) * k, dy = (ring[j].y - a.y) * k, d = Math.hypot(dx, dy);
        if (d < 0.1) continue;
        line.push({ x: a.x * k, y: a.y * k, ux: dx / d, uy: dy / d, d, length });
        length += d;
      }
      for (let j = 0; j < line.length; j++) {
        const s = line[j], { x, y, ux, uy, d } = s;
        const near = miter(line.at(j - 1), s), far = miter(s, line[(j + 1) % line.length]);
        for (const hand of [1, -1]) {
          const up = (t, reach) => ground.raised(x + ux * t - uy * hand * reach, y + uy * t + ux * hand * reach);
          for (const [a, b] of runs(d, (t) => up(t, 1.7) === true && up(t, -1.7) === false)) {
            const m = a ? normal(ux, uy) : near, n = b < d ? normal(ux, uy) : far;
            const corner = (t, o, reach) => out.push(x + ux * t + o[0] * hand * reach, 0.012,
              y + uy * t + o[1] * hand * reach, 4 + reach, s.length + t, code);
            corner(a, m, kerbReach[0]);
            corner(b, n, kerbReach[0]);
            corner(b, n, kerbReach[1]);
            corner(b, n, kerbReach[1]);
            corner(a, m, kerbReach[1]);
            corner(a, m, kerbReach[0]);
          }
        }
      }
    }
  }
}

// Street-level strips preserve lane markings at zoom levels beyond the base map.
export function roads(layer, lamps, key, platforms, ground) {
  const rails = [],
    railway = [];
  // Render each surface in deterministic order over the depth-tested ground.
  // Continuous miter joins keep curves watertight, including the outer kerb.
  const mouthLayer = 1 + Math.ceil(Math.max(...Object.values(roadWidths)) / 2);
  const tracksLayer = mouthLayer + 1;
  const arms = new Map(), [column, row] = /^\d+-\d+$/.test(key) ? localTile(key) : [];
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
      const surfaceLine = tram ? railCurves(line) : rail || terminal ? line : runOn(line, column, row);
      // One answer for a whole track, or its bed would widen and narrow.
      let inStreet = 0;
      if (tram && ground) for (const { x, y, ux, uy, d } of line)
        for (const side of [0.9, -0.9])
          if (ground.paved(x + ux * d / 2 - uy * side, y + uy * d / 2 + ux * side)) inStreet += d;
      const paved = inStreet > length;
      for (let j = 0; j < surfaceLine.length; j++) {
        const { x, y, ux, uy, d, length } = surfaceLine[j];
        const join = (other) => other ? miter(surfaceLine[j], other) : normal(ux, uy);
        const start = join(surfaceLine[j - 1]),
          end = join(surfaceLine[j + 1]);
        function band(buffer, left, right, kind, from = 0, to = d) {
          const m = from ? normal(ux, uy) : start, n = to < d ? normal(ux, uy) : end;
          function vertex(t, side, m) {
            const px = x + ux * t + m[0] * side;
            const pz = y + uy * t + m[1] * side;
            const along = terminal
              ? (px - terminal.stop.x) * terminal.ux +
                (pz - terminal.stop.z) * terminal.uz
              : length + t;
            buffer.push(px, 0.012, pz, side, along, kind);
          }
          vertex(from, left, m);
          vertex(to, left, n);
          vertex(to, right, n);
          vertex(to, right, n);
          vertex(from, right, m);
          vertex(from, left, m);
        }
        if (!rail && kerbed(half)) for (const side of [-1, 1]) {
          const raised = (t, reach) => ground.raised(x + ux * t - uy * side * reach, y + uy * t + ux * side * reach);
          const kept = ground ? runs(d, (t) => raised(t, half + 1.1) !== false) : [[0, d]];
          let done = 0;
          for (const [a, b] of [...kept, [d, d]]) {
            // Where the asphalt goes on, cover the kerb that every street
            // of this width draws along its edge.
            if (a - done > 0.01) band(surfaces[mouthLayer], Math.min(side * (half - 0.7), side * (half + 0.8)),
              Math.max(side * (half - 0.7), side * (half + 0.8)), stripCode(strip.junction, half), done, a);
            if (b > a) band(surfaces[0], side < 0 ? -half - pavementWidth : half,
              side < 0 ? -half : half + pavementWidth, pavement, a, b);
            done = b;
          }
        }
        if (tram) {
          if (paved) {
            band(surfaces[tracksLayer], -bedHalf, bedHalf, stripCode(strip.tram, bedHalf));
            continue;
          }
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
  if (ground && layer) mappedKerbs(layer, ground, surfaces[0]);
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

// Where another track or a painted crossing lies over the rails of a track,
// its steel is drawn once more on top.
export function openRails(raw) {
  const tracks = [], cells = new Map(), over = [];
  const cell = (x, z) => Math.floor(x / 16) + 128 * Math.floor(z / 16);
  const put = (x, z, item) => {
    const key = cell(x, z);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(item);
  };
  for (let i = 0; i < raw.length; i += stripStride) {
    const kind = stripType(raw[i + 5]);
    if (kind !== strip.tram && kind !== strip.zebra) continue;
    const a = { i };
    if (!stripAxis(raw, i, a)) continue;
    if (kind === strip.tram) tracks.push(a);
    const steps = Math.ceil(a.length / 3);
    for (let k = 0; k <= steps; k++) {
      const x = a.x + (a.u - a.x) * k / steps, z = a.z + (a.v - a.z) * k / steps;
      put(x, z, [x, z, i, kind === strip.zebra ? 4 : 2.3]);
    }
  }
  for (const { i, x, z, dx, dz, length } of tracks) {
    let hit = false;
    for (let p = Math.floor((Math.min(x, x + dx * length) - 4) / 16); !hit && p <= (Math.max(x, x + dx * length) + 4) / 16; p++)
      for (let q = Math.floor((Math.min(z, z + dz * length) - 4) / 16); !hit && q <= (Math.max(z, z + dz * length) + 4) / 16; q++)
        hit = cells.get(p + 128 * q)?.some(([a, b, own, reach]) => {
          const t = (a - x) * dx + (b - z) * dz, side = Math.abs((b - z) * dx - (a - x) * dz);
          const end = reach > 3 ? 2 : 0.4;
          return own !== i && t > -end && t < length + end && side < reach && (reach > 3 || side > 0.12);
        });
    if (!hit) continue;
    const code = stripCode(strip.exposedTram, stripWidth(raw[i + 5]));
    for (let j = i; j < i + stripStride; j++) over.push(j % vertexStride === 5 ? code : raw[j]);
  }
  return over;
}

export function markedStrips(raw, key, points) {
  const station = key === stationTile;
  const marked = markCrossings(
    raw,
    station ? points?.filter((point) => !tracedCrossing(point)) : points,
  );
  const paint = station ? stationPaint() : [];
  const painted = new Float32Array(marked.length + paint.length);
  painted.set(marked);
  painted.set(paint, marked.length);
  const steel = openRails(painted);
  const combined = new Float32Array(painted.length + steel.length);
  combined.set(painted);
  combined.set(steel, painted.length);
  return combined;
}
