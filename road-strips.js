import {
  bridgeMark,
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
import { countStreet, joinStreets, nodeKey, shareNodes } from "./street-lines.js";

// Every road leaves each of its vertices in one or two directions.
function collectArms(arms, line, half, base) {
  function arm(x, z, dx, dz, d) {
    const key = nodeKey(x, z);
    if (!arms.has(key)) arms.set(key, []);
    arms.get(key).push({ x, z, dx, dz, d, half, base });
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
    for (const arm of node) {
      const { x, z, dx, dz, d, half, base } = arm;
      let reach = 0;
      for (const other of node) {
        const sine = Math.abs(dx * other.dz - dz * other.dx);
        if (sine < 0.35) continue;
        const cosine = Math.abs(dx * other.dx + dz * other.dz);
        reach = Math.max(reach, (other.half + half * cosine) / sine + 0.45);
      }
      reach = arm.reach = Math.min(reach, d, 15);
      if (!reach) continue;
      const kind = stripCode(strip.junction, half);
      const corner = (t, s) => out.push(x + dx * t - dz * s, base, z + dz * t + dx * s, s, t, kind);
      corner(0, -half);
      corner(reach, -half);
      corner(reach, half);
      corner(reach, half);
      corner(0, half);
      corner(0, -half);
    }
  }
}

// The junction between two pieces of a line, as far as its asphalt reaches.
function mouthOf(arms, half) {
  const reach = (node, dx, dz) => node.find((arm) => arm.half === half && arm.dx * dx + arm.dz * dz > 0.9999)?.reach ?? 0;
  return (last, next) => {
    const node = arms.get(next ? nodeKey(next.x, next.y) : nodeKey(last.x + last.ux * last.d, last.y + last.uy * last.d));
    if (!(node?.length > 2)) return;
    const before = last ? reach(node, -last.ux, -last.uy) : 0, after = next ? reach(node, next.ux, next.uy) : 0;
    return before || after ? { before, after } : undefined;
  };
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
// Nobody sets a kerb of a few metres. Pieces are measured along the whole line,
// across its vertices. Those of a closed one also go on past its start.
const shortestKerb = 5;
function dropShort(line, pieces, closed, joins) {
  // The next tile draws the rest of a piece that ends at the border.
  const border = ({ x, y, ux, uy }, t) => Math.min(x + ux * t, y + uy * t, size - x - ux * t, size - y - uy * t) < 2;
  const list = pieces.flatMap((runs, j) => runs.map((run) => ({ run, j, root: null,
    length: border(line[j], run[0]) || border(line[j], run[1]) || joins?.(line[j], run) ? shortestKerb : run[1] - run[0] })));
  const root = (v) => { while (v.root) v = v.root; return v; };
  const link = (a, b) => {
    if (!a || !b || a.run[1] < line[a.j].d - 0.01 || b.run[0] > 0.01) return;
    a = root(a); b = root(b);
    if (a !== b) { b.root = a; a.length += b.length; }
  };
  for (let i = 1; i < list.length; i++) if (list[i].j === list[i - 1].j + 1) link(list[i - 1], list[i]);
  if (closed && list.length && list[0].j === 0 && list.at(-1).j === line.length - 1) link(list.at(-1), list[0]);
  const out = pieces.map(() => []);
  for (const v of list) if (root(v).length >= shortestKerb) out[v.j].push(v.run);
  return out;
}
// Which carriageway or strip of paving lies at a point. Both are kept as
// lengths of a line with a reach to its left and right.
function places() {
  const cells = new Map(), cell = 24, key = (i, j) => i * 4096 + j;
  return {
    add(owner, base, x, y, ux, uy, d, low, high) {
      const item = { owner, base, x, y, ux, uy, d, low, high }, wide = Math.max(Math.abs(low), Math.abs(high));
      const x1 = x + ux * d, y1 = y + uy * d;
      for (let i = Math.floor((Math.min(x, x1) - wide) / cell); i <= (Math.max(x, x1) + wide) / cell; i++)
        for (let j = Math.floor((Math.min(y, y1) - wide) / cell); j <= (Math.max(y, y1) + wide) / cell; j++) {
          const list = cells.get(key(i, j));
          if (list) list.push(item); else cells.set(key(i, j), [item]);
        }
    },
    at(px, py, base, but) {
      const list = cells.get(key(Math.floor(px / cell), Math.floor(py / cell)));
      if (list) for (const { owner, base: level, x, y, ux, uy, d, low, high } of list) {
        if (owner === but || level !== base) continue;
        const t = (px - x) * ux + (py - y) * uy, side = (py - y) * ux - (px - x) * uy;
        if (t >= 0 && t <= d && side > low && side < high) return true;
      }
      return false;
    },
  };
}
const normal = (ux, uy) => [-uy, ux];
function miter(a, b) {
  const denom = Math.max(0.55, 1 + b.ux * a.ux + b.uy * a.uy);
  return [-(a.uy + b.uy) / denom, (a.ux + b.ux) / denom];
}

// The outlines of mapped squares and pavements are their kerbs, wherever
// asphalt lies on one side only.
function mappedKerbs(layer, ground, pavements, out) {
  const paving = (x, y) => pavements.at(x, y, 0.012);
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
      for (const hand of [1, -1]) {
        // Beside a street the kerb of the street is the edge. A short piece
        // that goes on from there closes the line.
        const joins = ({ x, y, ux, uy }, [a, b]) => [a - 0.8, b + 0.8].some((t) => paving(x + ux * t - uy * hand * 0.4, y + uy * t + ux * hand * 0.4));
        const kept = dropShort(line, line.map(({ x, y, ux, uy, d }) => {
          const at = (ask, t, reach) => ask(x + ux * t - uy * hand * reach, y + uy * t + ux * hand * reach);
          return runs(d, (t) => at(ground.raised, t, 1.7) === true && at(ground.raised, t, -1.7) === false && !at(paving, t, -0.4));
        }), true, joins);
        for (let j = 0; j < line.length; j++) {
          const s = line[j], { x, y, ux, uy, d } = s;
          const near = miter(line.at(j - 1), s), far = miter(s, line[(j + 1) % line.length]);
          for (const [a, b] of kept[j]) {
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
    segments = [],
    mapped = [];
  const carriageways = places(), pavements = places();
  function lay(surfaceLine, { half, code, rail, tram, terminal, paved, level }) {
    const pavement = stripCode(strip.pavement, half);
    // Where paving lies beside this street and no other street covers it.
    const kerbs = !rail && kerbed(half) && ground && [-1, 1].map((side) => dropShort(surfaceLine, surfaceLine.map(({ x, y, ux, uy, d, base = level }) => runs(d, (t) => {
      const at = (ask, reach) => ask(x + ux * t - uy * side * reach, y + uy * t + ux * side * reach, base, surfaceLine);
      return at(ground.raised, half + 1.1) !== false && !at(carriageways.at, half + 0.3);
    }))));
    for (let j = 0; j < surfaceLine.length; j++) {
      const { x, y, ux, uy, d, length, rate = 1, base = level } = surfaceLine[j];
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
            : length + t * rate;
          buffer.push(px, base, pz, side, along, kind);
        }
        vertex(from, left, m);
        vertex(to, left, n);
        vertex(to, right, n);
        vertex(to, right, n);
        vertex(from, right, m);
        vertex(from, left, m);
      }
      if (!rail && kerbed(half)) for (const side of [-1, 1]) {
        const kept = kerbs ? kerbs[side < 0 ? 0 : 1][j] : [[0, d]];
        for (const [a, b] of kept) pavements.add(surfaceLine, base, x + ux * a, y + uy * a, ux, uy, b - a,
          side < 0 ? -half - pavementWidth : half, side < 0 ? -half : half + pavementWidth);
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
  for (let i = 0; i < layer?.length; i++) {
    const f = layer.feature(i),
      p = f.properties;
    if (f.type !== 2) continue;
    const tunnel = p.brunnel === "tunnel";
    const base = p.brunnel === "bridge" ? bridgeMark : 0.012;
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
    const k = size / f.extent;
    for (const [r, path] of f.loadGeometry().entries()) {
      if (ground?.aisles?.has(i * 65536 + r)) continue;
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
        line.push({ x, y, ux, uy, d, length, base });
        length += d;
      }
      if (!rail) {
        mapped.push({ line, half, base });
        continue;
      }
      const surfaceLine = tram ? railCurves(line) : line;
      // One answer for a whole track, or its bed would widen and narrow.
      let inStreet = 0;
      if (tram && ground) for (const { x, y, ux, uy, d } of line)
        for (const side of [0.9, -0.9])
          if (ground.paved(x + ux * d / 2 - uy * side, y + uy * d / 2 + ux * side)) inStreet += d;
      const paved = inStreet > length;
      lay(surfaceLine, { half, code, rail, tram, terminal, paved, level: base });
    }
  }
  const streets = shareNodes(mapped);
  for (const { line, half, base } of streets) collectArms(arms, line, half, base);
  openMouths(arms, surfaces[mouthLayer]);
  const joined = joinStreets(streets, arms).map(({ line, half }) => ({ half, line: countStreet(line, mouthOf(arms, half), column, row) }));
  for (const { line, half } of joined)
    for (const { x, y, ux, uy, d, base } of line) carriageways.add(line, base, x, y, ux, uy, d, -half, half);
  for (const { line, half } of joined) lay(line, { half, code: stripCode(strip.road, half) });
  if (ground && layer) mappedKerbs(layer, ground, pavements, surfaces[0]);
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
    // How much of it, from the start, are pavements and kerbs.
    rims: surfaces[0].length,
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
