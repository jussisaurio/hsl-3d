import { dashes, lap } from "./domain/street-strips.js";
import { span as size } from "./surface.js";

// Dashes, seams, cracks, patches and kerb stones are laid out in metres along a
// street. The map cuts a street wherever a property changes, at every tile and
// at some junctions, and each piece used to count from zero. Here the pieces of
// one street become one line, and between two junctions the count is stretched
// a little, so that the plain asphalt of a junction always begins in a gap
// between two dashes and at a seam.
export const nodeKey = (x, z) => Math.round(x * 64) * 1e6 + Math.round(z * 64);

const end = ({ x, y, ux, uy, d }) => nodeKey(x + ux * d, y + uy * d);
const turned = (line) => line.map((s) => ({ ...s, x: s.x + s.ux * s.d, y: s.y + s.uy * s.d, ux: -s.ux, uy: -s.uy })).reverse();
function measured(line) {
  let length = 0;
  return line.map((s) => { const at = { ...s, length }; length += s.d; return at; });
}

// Pieces of one width that meet end to end, with nothing else at that place.
export function joinStreets(streets, arms) {
  const ends = new Map(), used = new Set(), out = [];
  const list = (key) => ends.get(key) ?? ends.set(key, []).get(key);
  for (const street of streets) {
    if (!street.line.length) continue;
    list(nodeKey(street.line[0].x, street.line[0].y)).push({ street, first: true });
    list(end(street.line.at(-1))).push({ street, first: false });
  }
  function follow(line, half) {
    for (;;) {
      const key = end(line.at(-1)), next = arms.get(key)?.length === 2 && list(key).find(({ street }) => !used.has(street));
      if (!next || next.street.half !== half) return line;
      used.add(next.street);
      line = line.concat(next.first ? next.street.line : turned(next.street.line));
    }
  }
  for (const street of streets) {
    if (used.has(street) || !street.line.length) continue;
    used.add(street);
    const { half } = street, line = follow(street.line, half);
    out.push({ half, line: measured(turned(follow(turned(line), half))) });
  }
  return out;
}

// Where a line crosses the edge of the tile, with a count that depends on the
// edge alone. The next tile finds the same one.
function crossings(line, column, row) {
  const out = [];
  if (!Number.isInteger(column)) return out;
  for (const { x, y, ux, uy, d, length } of line)
    for (const [from, step, other, turn, own] of [[x, ux, y, uy, column], [y, uy, x, ux, row]])
      for (const side of [0, 1]) {
        const t = (side * size - from) / step, across = other + turn * t;
        if (t >= 0 && t < d && across >= 0 && across <= size)
          out.push({ at: length + t, count: (Math.abs(own + side) * 7 % 61) * lap, enters: side ? step < 0 : step > 0 });
      }
  return out.sort((a, b) => a.at - b.at);
}

// How much longer or shorter a metre is, so that whole laps fit, or at least
// whole dashes on a short stretch. At most a sixth, and a third below 20 m.
const shortest = 5.6;
function rate(from, to) {
  const free = to - from, unit = free >= 90 ? lap : dashes;
  // A few metres between two junctions stay in the gap before a first dash.
  if (free < shortest) return Math.min(1, (0.28 * dashes) / Math.max(free, 0.1));
  return (Math.max(1, Math.round(free / unit)) * unit) / free;
}

// `mouth` gives the reach of a junction at a corner of the line, before and
// after it, if one lies there.
export function countStreet(line, mouth, column, row) {
  const marks = crossings(line, column, row), out = [], total = line.at(-1).length + line.at(-1).d;
  const own = ({ x, y }) => (Math.abs(Math.round(x) * 7 + Math.round(y) * 13) % 61) * lap;
  let first = 0, before = mouth(undefined, line[0]);
  for (let i = 1; i <= line.length; i++) {
    const after = mouth(line[i - 1], line[i]);
    if (!after && i < line.length) continue;
    // One stretch, from junction to junction.
    const part = line.slice(first, i), from = part[0].length, to = i < line.length ? line[i].length : total;
    const a = before ? from + before.after : undefined, b = after ? to - after.before : undefined;
    const edges = marks.filter(({ at }) => at >= from && at < to), [e, f] = edges;
    const pair = f ? (e.enters && !f.enters ? [e.at, f.at] : []) : e ? (e.enters ? [e.at, b] : [a, e.at]) : [a, b];
    const scale = pair[0] !== undefined && pair[1] !== undefined ? rate(...pair) : 1;
    const base = e ?? (a !== undefined ? { at: a, count: own(part[0]) } : b !== undefined ? { at: b, count: own(part[0]) } : { at: from, count: 0 });
    // Both edges of a tile have their count. It changes at a seam between them.
    let joint = Infinity;
    if (f) {
      const middle = (f.at - e.at) / 2 * scale, unit = middle > lap ? lap : dashes;
      joint = e.at + (Math.round(middle / unit) * unit) / scale;
    }
    for (const s of part) {
      const cut = joint > s.length + 0.01 && joint < s.length + s.d - 0.01 ? joint - s.length : s.d;
      const count = (at) => { const m = at >= joint - 0.01 ? f : base; return m.count + (at - m.at) * scale; };
      out.push({ ...s, d: cut, length: count(s.length), rate: scale });
      if (cut < s.d) out.push({ ...s, x: s.x + s.ux * cut, y: s.y + s.uy * cut, d: s.d - cut, length: count(s.length + cut), rate: scale });
    }
    first = i;
    before = after;
  }
  return out;
}

// Map tiles straighten long streets and drop the points where others join
// them, so a third of all side streets ended on a street that knew nothing of
// the junction. Its lane dashes ran on across it. Give both a shared point.
// A service road has neither a kerb nor a lane line to clear away.
const marked = (street) => street.half >= 3.5;
const touching = 0.75, block = 64;
export function shareNodes(streets) {
  const cells = new Map(), cuts = new Map(), ends = new Map();
  const round = (v) => Math.round(v * 64) / 64;
  const put = (map, key, value) => (map.get(key) ?? map.set(key, []).get(key)).push(value);
  const segments = streets.flatMap(({ line }, street) => line.map((s, i) => ({ ...s, street, i })));
  function* around({ x, y, ux, uy, d }, room) {
    const u = x + ux * d, v = y + uy * d;
    for (let i = Math.floor((Math.min(x, u) - room) / block); i <= (Math.max(x, u) + room) / block; i++)
      for (let j = Math.floor((Math.min(y, v) - room) / block); j <= (Math.max(y, v) + room) / block; j++) yield i * 4096 + j;
  }
  for (const [n, s] of segments.entries()) for (const key of around(s, 0)) put(cells, key, n);
  // A street that ends beside another one ends on it.
  for (const [n, { line, base }] of streets.entries()) for (const first of [true, false]) {
    if (!line.length) continue;
    const s = first ? line[0] : line.at(-1), x = first ? s.x : s.x + s.ux * s.d, y = first ? s.y : s.y + s.uy * s.d;
    let best = touching, hit;
    for (const key of new Set(around({ x, y, ux: 0, uy: 0, d: 0 }, touching))) for (const m of cells.get(key) ?? []) {
      const o = segments[m], t = (x - o.x) * o.ux + (y - o.y) * o.uy, off = Math.abs((x - o.x) * o.uy - (y - o.y) * o.ux);
      if (o.street !== n && marked(streets[o.street]) && streets[o.street].base === base && t > 0.5 && t < o.d - 0.5 && off < best) { best = off; hit = { m, t }; }
    }
    if (!hit) continue;
    const o = segments[hit.m], at = { x: round(o.x + o.ux * hit.t), y: round(o.y + o.uy * hit.t), t: hit.t };
    put(cuts, hit.m, at);
    ends.set(n * 2 + (first ? 0 : 1), at);
  }
  // Two that cross on one level meet.
  for (const [n, s] of segments.entries()) for (const m of new Set([...around(s, 0)].flatMap((key) => cells.get(key) ?? []))) {
    const o = segments[m], sine = s.ux * o.uy - s.uy * o.ux;
    if (m <= n || o.street === s.street || Math.abs(sine) < 0.2 || streets[o.street].base !== streets[s.street].base || !(marked(streets[o.street]) || marked(streets[s.street]))) continue;
    const t = ((o.x - s.x) * o.uy - (o.y - s.y) * o.ux) / sine, r = ((o.x - s.x) * s.uy - (o.y - s.y) * s.ux) / sine;
    if (!(t > 1 && t < s.d - 1 && r > 1 && r < o.d - 1)) continue;
    const at = { x: round(s.x + s.ux * t), y: round(s.y + s.uy * t) };
    put(cuts, n, { ...at, t });
    put(cuts, m, { ...at, t: r });
  }
  if (!cuts.size) return streets;
  let n = 0;
  return streets.map((street, k) => {
    const { line } = street, from = n, points = [];
    n += line.length;
    if (!line.length || (!ends.has(k * 2) && !ends.has(k * 2 + 1) && !line.some((_, i) => cuts.has(from + i)))) return street;
    for (const [i, s] of line.entries()) {
      points.push(i ? s : ends.get(k * 2) ?? s);
      let last = 0;
      for (const at of (cuts.get(from + i) ?? []).sort((a, b) => a.t - b.t)) if (at.t - last > 0.3 || !last) { points.push(at); last = at.t; }
    }
    const s = line.at(-1);
    points.push(ends.get(k * 2 + 1) ?? { x: s.x + s.ux * s.d, y: s.y + s.uy * s.d });
    let length = 0;
    return { ...street, line: points.slice(1).flatMap(({ x, y }, i) => {
      const a = points[i], dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy);
      if (d < 0.02) return [];
      const piece = { x: a.x, y: a.y, ux: dx / d, uy: dy / d, d, length, base: s.base };
      length += d;
      return [piece];
    }) };
  });
}
