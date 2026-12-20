import { hingeLane } from "./domain/rail-profile.js";
import { tileSize, stationTile } from "./domain/grid.js";
// Short walks along the same mapped polylines as the visible rails. Avoid
// extrapolating across disconnected rails or pulling a distant GPS fix onto one.
import { train as trainLayout } from "./domain/train.js";
import { coaches } from "./domain/coach.js";
import { alignTrain } from "./station.js";
// Station tracks belong to the rail index, independent of the scene.
// Keep the last station survey when its render tile leaves the view.
let stationTracks = [];
let revision = 0;
const tiles = new Map(),
  railwayTiles = new Map();
// The bounding rectangles include
// the full matching tolerance so even cells on the other side of a track
// keep all possible candidates, in their original tie-breaking order.
const cellSize = 32;
const stride = tileSize / cellSize;
const endKey = (x, z) => Math.round(x * 10) + "," + Math.round(z * 10);
export function prepareRails(tile, data, railway) {
  return [buildIndex(tile, data, 6), buildIndex(tile, railway, 9)];
}
// Only publish the prepared graph when the matching street tile is visible.
export function tramTile(tile, data, railway, prepared, tracks) {
  if (tile.key === stationTile && tracks) stationTracks = tracks;
  revision++;
  const key = tile.y * 65536 + tile.x;
  const [tram, rail] = prepared ?? prepareRails(tile, data, railway);
  if (tram) tiles.set(key, tram);
  else tiles.delete(key);
  if (rail) railwayTiles.set(key, rail);
  else railwayTiles.delete(key);
}
function buildIndex({ x, y }, data, margin) {
  if (!data?.length) return;
  const cells = new Array(stride * stride);
  const nodes = new Map();
  const left = x * tileSize,
    top = y * tileSize;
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
    const a = data[i] + tileSize * x,
      b = data[i + 1] + tileSize * y,
      u = data[i + 2] + tileSize * x,
      v = data[i + 3] + tileSize * y;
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
const positions = trainLayout.rail.stations.map(() => new Float64Array(2));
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
function axle(front, along, s, i) {
  return s + along >= 0
    ? walk(front, along + s, positions[i])
    : walk(front.reverse, front.length - along - s, positions[i]);
}
function match(tiles, v, previous, train, out) {
  const tile = tiles.get(
    Math.floor(v.z / tileSize) * 65536 + Math.floor(v.x / tileSize),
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
  // At rest HFP can keep a cross-track GPS heading for minutes. Only
  // infer an axis where the nearby mapped tracks agree. Leave junctions,
  // moving trains, missing speeds and distant fixes alone.
  if (!front && train && Number.isFinite(v.speed) && v.speed >= 0 && v.speed < .6) {
    let axis;
    for (const e of edges) {
      const s = Math.min(e.length, Math.max(0, (v.x-e.a)*e.dx + (v.z-e.b)*e.dz));
      const x = e.a + s*e.dx, z = e.b + s*e.dz;
      const d = (v.x-x)**2 + (v.z-z)**2;
      if (d > 81) continue;
      if (axis && Math.abs(e.dx*axis.dx + e.dz*axis.dz) < .98) return;
      axis ??= e;
      const score = d + (previous ? Math.min(26,
        Math.abs((x-previous.x)*e.dz - (z-previous.z)*e.dx)*6) : 0);
      if (score >= best) continue;
      best = score;
      const prior = previous?.angle;
      const forward = Number.isFinite(prior)
        ? e.dx*Math.sin(prior*Math.PI/180) - e.dz*Math.cos(prior*Math.PI/180)
        : e.dx*fx + e.dz*fz;
      front = forward >= 0 ? e : e.reverse;
      along = forward >= 0 ? s : e.length-s;
    }
  }
  if (!front) return;
  // Read continuity before updating the reusable stream position.
  // Axle coordinates never escape this synchronous calculation.
  const { stations, lanes } = train ? trainLayout.rail : coaches.tram.rail;
  for (let i=0; i<stations.length; i++) axle(front, along, -stations[i], i);
  const b = positions[lanes.frontJoint], c = positions[lanes.rearJoint];
  const yaw = angle(b,c);
  if (train) {
    v.x = front.a + along * front.dx;
    v.z = front.b + along * front.dz;
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw);
    const offsets = out?.bends ?? new Array(stations.length);
    for (let i = 0; i < stations.length; i++) {
      const point = positions[i];
      offsets[i] = (point[0] - v.x) * cos - (point[1] - v.z) * sin;
    }
    v.railOffsets = offsets;
  } else {
    const a = positions[lanes.nose], d = positions[lanes.tail];
    v.x = (b[0] + c[0]) * 0.5;
    v.z = (b[1] + c[1]) * 0.5;
    const hinges = out?.bends ?? [0, 0];
    hinges[hingeLane.front] = turn(angle(a, b), yaw);
    hinges[hingeLane.rear] = turn(angle(c, d), yaw);
    v.hinges = hinges;
  }
  v.angle = (360 - (yaw * 180) / Math.PI) % 360;
  if (!out) return { x: v.x, z: v.z };
  out.x = v.x;
  out.z = v.z;
  return out;
}

export function alignTram(v, previous) {
  return match(tiles, v, previous, false);
}
export function alignRailway(v, previous) {
  return match(railwayTiles, v, previous, true);
}

// Each live or replay stream owns its render buffers. A missed match
// clears the pose and continuity without discarding the storage.
export function alignStream(v, vehicle, time, platforms = stationTracks) {
  const train = v.mode === "train";
  const recent = time >= v.lastTime && time - v.lastTime < (train ? 5 : 4);
  const out = (v.railBuffer ??= {
    x: -0,
    z: -0,
    angle: -0,
    bends: train ? trainLayout.rail.stations.map(() => -0) : [-0, -0],
    rawX: -0,
    rawZ: -0,
    rawAngle: -0,
    rawSpeed: -0,
    stable: false,
    revision,
    platforms,
  });
  v.lastTime = time;
  // A stopped vehicle may still change tracks after a continuity update.
  // Reuse only a fixed point with identical raw input and tile graph.
  if (
    recent &&
    out.stable &&
    out.revision === revision &&
    out.platforms === platforms &&
    vehicle.speed === out.rawSpeed &&
    vehicle.x === out.rawX &&
    vehicle.z === out.rawZ &&
    vehicle.angle === out.rawAngle
  ) {
    vehicle.x = out.x;
    vehicle.z = out.z;
    vehicle.angle = out.angle;
    if (train) vehicle.railOffsets = v.track ? undefined : out.bends;
    else vehicle.hinges = out.bends;
    return;
  }
  const lastX = out.x,
    lastZ = out.z,
    previous = v.track;
  const connected = recent && v.rail;
  out.rawX = vehicle.x;
  out.rawZ = vehicle.z;
  out.rawAngle = vehicle.angle;
  out.rawSpeed = vehicle.speed;
  out.revision = revision;
  out.platforms = platforms;
  if (train) {
    vehicle.railOffsets = undefined;
    v.track = alignTrain(vehicle, platforms, recent ? v.track : undefined);
    if (v.track) {
      out.x = vehicle.x;
      out.z = vehicle.z;
      v.rail = out;
    }
  } else vehicle.hinges = undefined;
  if (!v.track)
    v.rail = match(
      train ? railwayTiles : tiles,
      vehicle,
      connected,
      train,
      out,
    );
  out.angle = vehicle.angle;
  out.stable = !!(
    connected &&
    v.rail &&
    previous === v.track &&
    lastX === out.x &&
    lastZ === out.z
  );
}
