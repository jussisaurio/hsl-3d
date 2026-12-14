// Short walks along the same mapped polylines as the visible rails. Avoid
// extrapolating across disconnected rails or pulling a distant GPS fix onto one.
import { trainLength } from "./station.js";
const tiles = new Map(),
  railwayTiles = new Map();
// A 1216 m tile has 38 cells per axis. The bounding rectangles include
// the full matching tolerance so even cells on the other side of a track
// keep all possible candidates, in their original tie-breaking order.
const cellSize = 32;
const stride = 1216 / cellSize;
const endKey = (x, z) => Math.round(x * 10) + "," + Math.round(z * 10);
export function prepareRails(tile, data, railway) {
  return [buildIndex(tile,data,6),buildIndex(tile,railway,9)];
}
// Only publish the prepared graph when the matching street tile is visible.
export function tramTile(tile, data, railway, prepared) {
  const key = tile.y * 65536 + tile.x;
  const [tram,rail] = prepared ?? prepareRails(tile,data,railway);
  if (tram) tiles.set(key,tram);
  else tiles.delete(key);
  if (rail) railwayTiles.set(key,rail);
  else railwayTiles.delete(key);
}
function buildIndex({x,y}, data, margin) {
  if (!data?.length) return;
  const cells = new Array(stride * stride);
  const nodes = new Map();
  const left = x * 1216,
    top = y * 1216;
  function index(e) {
    const l = Math.max(
      0,
      Math.floor((Math.min(e.a, e.u) - left - margin) / cellSize),
    );
    const r = Math.min(
      stride - 1,
      Math.floor((Math.max(e.a, e.u) - left + margin) / cellSize),
    );
    const t = Math.max(
      0,
      Math.floor((Math.min(e.b, e.v) - top - margin) / cellSize),
    );
    const b = Math.min(
      stride - 1,
      Math.floor((Math.max(e.b, e.v) - top + margin) / cellSize),
    );
    for (let i = t; i <= b; i++)
      for (let j = l; j <= r; j++) (cells[i * stride + j] ??= []).push(e);
  }
  function add(a, b, u, v) {
    const k = endKey(a, b);
    if (!nodes.has(k)) nodes.set(k, []);
    const length = Math.hypot(u - a, v - b);
    if (length < 0.1) return;
    const e = {
      a,
      b,
      u,
      v,
      length,
      dx: (u - a) / length,
      dz: (v - b) / length,
    };
    nodes.get(k).push(e);
    return e;
  }
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i] + 1216 * x,
      b = data[i + 1] + 1216 * y,
      u = data[i + 2] + 1216 * x,
      v = data[i + 3] + 1216 * y;
    const e = add(a, b, u, v);
    if (e) {
      e.reverse = add(u, v, a, b);
      e.reverse.reverse = e;
      index(e);
    }
  }
  // Straightest continuation at a junction is independent of the vehicle.
  for (const connections of nodes.values())
    for (const e of connections) {
      let score = 0.59;
      for (const n of nodes.get(endKey(e.u, e.v)) || []) {
        const dot = e.dx * n.dx + e.dz * n.dz;
        if (dot > score) {
          score = dot;
          e.next = n;
        }
      }
    }
  return { cells, left, top };
}
// Only scalar results escape match(). Reuse the four sample locations
// during each synchronous alignment instead of making arrays per axle.
const positions = Array.from({length:4},()=>new Float64Array(2));
function walk(e, s, out) {
  for (let i = 0; i < 24 && s > e.length && e.next; i++) {
    s -= e.length;
    e = e.next;
  }
  out[0] = e.a + s * e.dx;
  out[1] = e.b + s * e.dz;
  return out;
}
const angle = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
const turn = (a, b) =>
  Math.max(-0.49, Math.min(0.49, Math.atan2(Math.sin(a - b), Math.cos(a - b))));
function match(tiles, v, previous, train) {
  const tile = tiles.get(
    Math.floor(v.z / 1216) * 65536 + Math.floor(v.x / 1216),
  );
  if (!tile) return;
  const edges =
    tile.cells[
      Math.floor((v.x - tile.left) / cellSize) +
        stride * Math.floor((v.z - tile.top) / cellSize)
    ];
  if (!edges) return;
  const h = (v.angle * Math.PI) / 180,
    fx = Math.sin(h),
    fz = -Math.cos(h);
  let best = Infinity,
    front,
    along;
  for (const e of edges) {
    const dot = e.dx * fx + e.dz * fz;
    if (Math.abs(dot) < 0.64) continue;
    const s = Math.min(
      e.length,
      Math.max(0, (v.x - e.a) * e.dx + (v.z - e.b) * e.dz),
    );
    const x = e.a + s * e.dx,
      z = e.b + s * e.dz;
    const d = (v.x - x) ** 2 + (v.z - z) ** 2;
    if (d > (train ? 81 : 36)) continue;
    const continuity = previous
      ? Math.min(
          train ? 26 : 5,
          Math.abs((x - previous.x) * e.dz - (z - previous.z) * e.dx) *
            (train ? 6 : 1.6),
        )
      : 0;
    const score = d + 12 * (1 - Math.abs(dot)) + continuity;
    if (score >= best) continue;
    best = score;
    front = dot > 0 ? e : e.reverse;
    along = dot > 0 ? s : e.length - s;
  }
  if (!front) return;
  const back = front.reverse;
  const sample = (s, i=0) =>
    s + along >= 0
      ? walk(front, along + s, positions[i])
      : walk(back, front.length - along - s, positions[i]);
  if (train) {
    [v.x, v.z] = sample(0);
    const half = trainLength / 2;
    const b = sample(half / 2),
      c = sample(-half / 2,1),
      yaw = angle(b, c);
    const delta = (s) => {
      const [x, z] = sample(s);
      return (x - v.x) * Math.cos(yaw) - (z - v.z) * Math.sin(yaw);
    };
    v.railOffsets = [
      delta(half),
      delta(half / 2),
      delta(-half / 2),
      delta(-half),
    ];
    v.angle = (360 - (yaw * 180) / Math.PI) % 360;
    return { x: v.x, z: v.z };
  }
  const a = sample(14),
    b = sample(14 / 3,1),
    c = sample(-14 / 3,2),
    d = sample(-14,3);
  const yaw = angle(b, c);
  v.x = (b[0] + c[0]) * 0.5;
  v.z = (b[1] + c[1]) * 0.5;
  v.angle = (360 - (yaw * 180) / Math.PI) % 360;
  v.hinges = [turn(angle(a, b), yaw), turn(angle(c, d), yaw)];
  return { x: v.x, z: v.z };
}

export function alignTram(v, previous) {
  return match(tiles, v, previous, false);
}
export function alignRailway(v, previous) {
  return match(railwayTiles, v, previous, true);
}
