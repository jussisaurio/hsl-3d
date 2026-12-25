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
const tramRails = network(tiles), trainRails = network(railwayTiles);
function tramPose(path, at, out) {
  const { stations, lanes } = coaches.tram.rail;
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
const angle = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
const turn = (a, b) =>
  Math.max(-0.49, Math.min(0.49, Math.atan2(Math.sin(a - b), Math.cos(a - b))));
const reaches = ({ stations }) => ({ before: -Math.min(...stations), behind: Math.max(...stations) });
const tram = { ...reaches(coaches.tram.rail), reach: 6, probes: [4, 10, 18, 28], againstDrawing: 5, pose: tramPose };
const train = { ...reaches(trainLayout.rail), reach: 9, probes: [10, 25, 45, 70], againstDrawing: 0, reverses: true, pose: trainPose };
function trainPose(path, at, out) {
  const { stations, lanes } = trainLayout.rail;
  for (let i = 0; i < stations.length; i++) spot(path, at - stations[i], positions[i]);
  const yaw = angle(positions[lanes.frontJoint], positions[lanes.rearJoint]), c = Math.cos(yaw), s = Math.sin(yaw), bends = (out.bends ??= [0, 0, 0, 0]);
  spot(path, at, middle);
  out.x = middle[0];
  out.z = middle[1];
  out.angle = (360 - (yaw * 180) / Math.PI) % 360;
  for (let i = 0; i < stations.length; i++) bends[i] = (positions[i][0] - out.x) * c - (positions[i][1] - out.z) * s;
}
const middle = [0, 0];

// The ride comes with the first vehicle, behind the scripts of the first
// picture. Until it is here a vehicle stands where the data puts it.
let createRide, ride, spot, coming;
export const rideReady = () => coming ??= import("./simulation/rail-ride.js")
  .then((m) => { ({ createRide, ride, spot } = m); }, () => { coming = null; });

// Each live or replay stream owns its render buffers. A vehicle without rails
// goes by its reports, without discarding the storage.
const raw = { x: 0, z: 0, angle: 0, pace: 0, speed: 0 }, berthed = { mode: "train", x: 0, z: 0, angle: 0 };
export function alignStream(v, vehicle, time, platforms = stationTracks) {
  if (!ride) return void rideReady();
  const isTrain = v.mode === "train", state = (v.ride ??= createRide()), dt = time - (v.lastTime ?? -Infinity), { shown } = state;
  v.lastTime = time;
  const channel = isTrain ? "railOffsets" : "hinges";
  // It keeps its place while nothing moves.
  if (dt >= 0 && dt < 4 && state.revision === revision && state.platforms === platforms && vehicle.x === state.raw.x && vehicle.z === state.raw.z && vehicle.angle === state.raw.angle && state.resting) {
    vehicle.x = shown.x;
    vehicle.z = shown.z;
    vehicle.angle = shown.angle;
    vehicle[channel] = v.rail && !v.track ? shown.bends : undefined;
    return;
  }
  const last = state.raw, moved = dt > 0 && dt < 4 ? Math.hypot(vehicle.x - last.x, vehicle.z - last.z) : 0;
  Object.assign(raw, { x: vehicle.x, z: vehicle.z, angle: vehicle.angle, pace: dt > 0 && dt < 4 ? moved / dt : 0, speed: vehicle.speed });
  const x = shown.x, z = shown.z;
  // The surveyed tracks between the platforms end at the buffers.
  const dock = isTrain && platforms.length ? (out) => {
    Object.assign(berthed, { x: out.x, z: out.z, angle: out.angle });
    const track = alignTrain(berthed, platforms, dt < 5 ? v.track : undefined);
    if (track) {
      Object.assign(out, { x: berthed.x, z: berthed.z, angle: berthed.angle });
      out.bends?.fill(0);
    }
    return (v.track = track);
  } : undefined;
  if (!dock) v.track = undefined;
  state.surveyed = state.platforms !== platforms;
  const on = ride(state, isTrain ? trainRails : tramRails, v, raw, dt, isTrain ? train : tram, dock) || !!v.track;
  Object.assign(last, raw);
  state.platforms = platforms;
  state.resting = dt > 0 && !moved && shown.x === x && shown.z === z;
  v.rail = on ? shown : undefined;
  vehicle.x = shown.x;
  vehicle.z = shown.z;
  vehicle.angle = shown.angle;
  vehicle[channel] = on && !v.track ? shown.bends : undefined;
}
