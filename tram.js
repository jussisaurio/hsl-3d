import { hingeLane } from "./domain/rail-profile.js";
import { tileSize, stationTile } from "./domain/grid.js";
// Short walks along the same mapped polylines as the visible rails. Avoid
// extrapolating across disconnected rails or pulling a distant GPS fix onto one.
import { train as trainLayout } from "./domain/train.js";
import { coaches } from "./domain/coach.js";
import { alignTrain } from "./station.js";
import { offset, rejoin } from "./simulation/rejoin.js";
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
    e.nodes = nodes;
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
      e.drawn = true;
      index(e);
    }
  }
  // Every way on at a junction, the straightest first.
  for (const connections of nodes.values())
    for (const e of connections) {
      const turn = (n) => e.dx * n.dx + e.dz * n.dz;
      e.outs = (nodes.get(endKey(e.u, e.v)) ?? []).filter((n) => turn(n) > 0.59).sort((a, b) => turn(b) - turn(a));
      e.next = e.outs[0];
    }
  return { cells, left, top, nodes };
}
function cellAt(index, x, z) {
  const tile = index.get(Math.floor(z / tileSize) * 65536 + Math.floor(x / tileSize));
  return tile?.cells[Math.floor((x - tile.left) / cellSize) + stride * Math.floor((z - tile.top) / cellSize)];
}
// The rails as a ride sees them, across the borders of the tiles.
const network = (index) => ({
  get revision() { return revision; },
  near: (x, z) => cellAt(index, x, z),
  // Each tile cuts its own piece of a track, a little beyond its border.
  across(e) {
    for (const further of [0.3, 2, 6]) {
      const x = e.u + e.dx * further, z = e.v + e.dz * further;
      let best = 1, found;
      for (const n of cellAt(index, x, z) ?? []) for (const o of [n, n.reverse]) {
        if (o.nodes === e.nodes && further < 1 || o.dx * e.dx + o.dz * e.dz < 0.9) continue;
        const t = (x - o.a) * o.dx + (z - o.b) * o.dz, d = Math.hypot(o.a + t * o.dx - x, o.b + t * o.dz - z);
        if (t < -0.5 || t > o.length + 0.5 || d >= best) continue;
        best = d;
        found = { ...o, a: e.u, b: e.v, length: Math.max(0.2, Math.hypot(o.u - e.u, o.v - e.v)) };
      }
      if (!found) continue;
      found.dx = (found.u - found.a) / found.length;
      found.dz = (found.v - found.b) / found.length;
      const o = found;
      o.reverse = { a: o.u, b: o.v, u: o.a, v: o.b, length: o.length, dx: -o.dx, dz: -o.dz, outs: [e.reverse], reverse: o, nodes: o.nodes, drawn: !o.drawn };
      return o;
    }
  },
  // Whether the rails under the vehicle are still there.
  holds(path, at) {
    const { edge, from } = path.findLast((p) => p.from <= at) ?? path[0], t = Math.max(0, Math.min(edge.length, at - from));
    return index.get(Math.floor((edge.b + t * edge.dz) / tileSize) * 65536 + Math.floor((edge.a + t * edge.dx) / tileSize))?.nodes === edge.nodes;
  },
});
const tramRails = network(tiles);
const tramRail = coaches.tram.rail, tramBody = { before: -Math.min(...tramRail.stations), behind: Math.max(...tramRail.stations) };
function tramPose(path, at, out) {
  const { stations, lanes } = tramRail;
  for (let i = 0; i < stations.length; i++) spot(path, at - stations[i], positions[i]);
  const a = positions[lanes.nose], b = positions[lanes.frontJoint], c = positions[lanes.rearJoint], d = positions[lanes.tail], yaw = angle(b, c);
  out.x = (b[0] + c[0]) * 0.5;
  out.z = (b[1] + c[1]) * 0.5;
  out.angle = (360 - (yaw * 180) / Math.PI) % 360;
  (out.bends ??= [0, 0])[hingeLane.front] = turn(angle(a, b), yaw);
  out.bends[hingeLane.rear] = turn(angle(c, d), yaw);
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
  if (v.mode !== "train") return rideRails(v, vehicle, time);
  const { x, z } = vehicle, dt = time - v.lastTime;
  alignTrainStream(v, vehicle, time, platforms);
  // Trains are matched anew in every picture. Where that puts them on another
  // track, they drive over to it.
  const eased = (v.eased ??= { x: 0, z: 0, angle: 0, pace: 0, ...offset, last: {} }), { last } = eased;
  if (!(dt >= 0 && dt < 1)) Object.assign(eased, offset);
  const moved = Math.hypot(x - last.rawX, z - last.rawZ);
  if (dt > 0 && dt < 1 && moved < 100 * dt) {
    const dx = last.x + x - last.rawX - vehicle.x, dz = last.z + z - last.rawZ - vehicle.z, far = Math.hypot(dx, dz);
    if (far > 0.1) {
      eased.dx = eased.x + x - last.rawX - vehicle.x;
      eased.dz = eased.z + z - last.rawZ - vehicle.z;
      if (Math.hypot(eased.dx, eased.dz) > 40) Object.assign(eased, offset);
    }
  }
  Object.assign(last, { x: vehicle.x, z: vehicle.z, rawX: x, rawZ: z });
  Object.assign(eased, { x: vehicle.x, z: vehicle.z, angle: vehicle.angle, pace: v.shown?.speed ?? vehicle.speed ?? 0 });
  rejoin(eased, Math.max(0, Math.min(1, dt || 0)), 0);
  vehicle.x = eased.x;
  vehicle.z = eased.z;
  vehicle.angle = eased.angle;
}
function alignTrainStream(v, vehicle, time, platforms) {
  const recent = time >= v.lastTime && time - v.lastTime < 5;
  const out = (v.railBuffer ??= {
    x: -0,
    z: -0,
    angle: -0,
    bends: trainLayout.rail.stations.map(() => -0),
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
    vehicle.railOffsets = v.track ? undefined : out.bends;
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
  vehicle.railOffsets = undefined;
  v.track = alignTrain(vehicle, platforms, recent ? v.track : undefined);
  if (v.track) {
    out.x = vehicle.x;
    out.z = vehicle.z;
    v.rail = out;
  } else v.rail = match(railwayTiles, vehicle, connected, true, out);
  out.angle = vehicle.angle;
  out.stable = !!(
    connected &&
    v.rail &&
    previous === v.track &&
    lastX === out.x &&
    lastZ === out.z
  );
}

const raw = { x: 0, z: 0, angle: 0, pace: 0 };
// The ride comes with the first tram, behind the scripts of the first picture.
// Until it is here a tram stands where the data puts it.
let createRide, ride, spot, coming;
export const rideReady = () => coming ??= import("./simulation/rail-ride.js")
  .then((m) => { ({ createRide, ride, spot } = m); }, () => { coming = null; });
function rideRails(v, vehicle, time) {
  if (!ride) return void rideReady();
  const state = (v.ride ??= createRide()), dt = time - (v.lastTime ?? -Infinity), { shown } = state;
  v.lastTime = time;
  // It keeps its place while nothing moves.
  if (dt >= 0 && dt < 4 && state.revision === revision && vehicle.x === state.raw.x && vehicle.z === state.raw.z && vehicle.angle === state.raw.angle && state.resting) {
    Object.assign(vehicle, { x: shown.x, z: shown.z, angle: shown.angle, hinges: v.rail && shown.bends });
    return;
  }
  const last = state.raw, moved = dt > 0 && dt < 4 ? Math.hypot(vehicle.x - last.x, vehicle.z - last.z) : 0;
  Object.assign(raw, { x: vehicle.x, z: vehicle.z, angle: vehicle.angle, pace: dt > 0 && dt < 4 ? moved / dt : 0 });
  const x = shown.x, z = shown.z;
  const on = ride(state, tramRails, v, raw, dt, tramBody, tramPose);
  Object.assign(last, raw);
  state.resting = dt > 0 && !moved && shown.x === x && shown.z === z;
  v.rail = on ? shown : undefined;
  vehicle.x = shown.x;
  vehicle.z = shown.z;
  vehicle.angle = shown.angle;
  vehicle.hinges = on ? shown.bends : undefined;
}
