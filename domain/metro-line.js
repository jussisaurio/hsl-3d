import { train } from "./train.js";

// The rails of M1 and M2 from end to end, four of them: both directions of each
// branch, the same up to Itäkeskus. bake-metro.js lays them from the published
// shapes and the map and says what about them is an estimate, above all every
// height. They arrive in /metro.bin when somebody comes near the line or
// boards. Until then a metro has no body.
// A cover is a tunnel for whoever rides through it, but from outside a house or a
// street of the map over rails that lie on the ground.
export const way = { ground: 0, raised: 1, tunnel: 2, cover: 3 };
const roofed = (kind) => kind === way.tunnel || kind === way.cover;
export const sampleStep = 8;
export const tracks = [];

// Deltas in centimetres: x, z and height of a point every eight metres.
export function packTracks(list) {
  const lines = list.map(({ name, to, x, kind, stops }) => {
    const runs = [];
    kind.forEach((k, i) => { if (!i || k !== kind[i - 1]) runs.push([i, k]); });
    const round = (v) => Math.round(v * 10) / 10;
    return { name, to, count: x.length, runs, stops: stops.map(({ name, s, side, from, to, near, far, pole }) => ({ name, s: round(s), side, from: round(from), to: round(to), near: near && round(near), far: far && round(far), pole: round(pole) })) };
  });
  const head = new TextEncoder().encode(JSON.stringify(lines)), start = 4 + Math.ceil(head.length / 4) * 4;
  const total = list.reduce((sum, { x }) => sum + x.length, 0), bytes = new Uint8Array(start + 12 * list.length + total * 6), view = new DataView(bytes.buffer);
  view.setUint32(0, head.length, true);
  bytes.set(head, 4);
  let at = start;
  for (const track of list) for (const key of ["x", "z", "y"]) {
    let last = Math.round(track[key][0] * 100);
    view.setInt32(at, last, true);
    at += 4;
    for (const v of track[key]) {
      const word = Math.round(v * 100);
      view.setInt16(at, word - last, true);
      last = word;
      at += 2;
    }
  }
  return bytes;
}
export function layTracks(buffer) {
  const view = new DataView(buffer), length = view.getUint32(0, true);
  const lines = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, length)));
  let at = 4 + Math.ceil(length / 4) * 4;
  tracks.length = 0;
  for (const { count, runs, stops, ...line } of lines) {
    const track = { ...line, count, length: (count - 1) * sampleStep, kind: new Uint8Array(count), stations: stops, stops: stops.map(({ s }) => s), mouths: [], blocks: [] };
    for (const key of ["x", "z", "y"]) {
      let sum = view.getInt32(at, true);
      const list = track[key] = new Float32Array(count);
      at += 4;
      for (let i = 0; i < count; i++, at += 2) list[i] = (sum += view.getInt16(at, true)) / 100;
    }
    runs.forEach(([from, kind], i) => {
      track.kind.fill(kind, from, runs[i + 1]?.[0] ?? count);
      // Where it goes into the rock and comes out of it.
      const before = runs[i - 1]?.[1];
      if (i && roofed(kind) !== roofed(before)) track.mouths.push({ s: from * sampleStep, into: roofed(kind), cover: kind === way.cover || before === way.cover });
    });
    for (let i = 0; i < count - 1; i += 32) {
      const end = Math.min(count - 1, i + 32), x = (track.x[i] + track.x[end]) / 2, z = (track.z[i] + track.z[end]) / 2;
      let r = 0;
      for (let k = i; k <= end; k++) r = Math.max(r, Math.hypot(track.x[k] - x, track.z[k] - z));
      track.blocks.push({ from: i, end, x, z, r });
    }
    tracks.push(track);
  }
  return tracks;
}
let loading;
// With the fetch of the caller, who knows where a release keeps its files.
export function loadTracks(load) {
  if (tracks.length) return Promise.resolve(tracks);
  return loading ??= load("/metro.bin").then(async (response) => {
    if (!response.ok) throw Error("Metro line " + response.status);
    return layTracks(await response.arrayBuffer());
  }).catch((error) => { loading = undefined; throw error; });
}

// A smooth curve through the points.
function curve(list, i, f) {
  const n = list.length - 1, a = list[i > 0 ? i - 1 : 0], b = list[i], c = list[i < n ? i + 1 : n], d = list[i + 1 < n ? i + 2 : n];
  return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
}
export function trackPoint(track, s, out) {
  const u = Math.min(track.count - 1.0001, Math.max(0, s / sampleStep)), i = Math.floor(u);
  out[0] = curve(track.x, i, u - i);
  out[1] = curve(track.z, i, u - i);
  return out;
}
export function railHeight(track, s) {
  const u = Math.min(track.count - 1.0001, Math.max(0, s / sampleStep)), i = Math.floor(u);
  return curve(track.y, i, u - i);
}
export const wayAt = (track, s) => track.kind[Math.min(track.count - 1, Math.max(0, Math.floor(s / sampleStep)))];
// The first station whose stop is not behind.
export const nextStation = (track, s) => track.stations.find((station) => station.s > s - 3);

// Finds the track that a report belongs to, and the place on it. The report
// itself is untouched. `held` is the track of the report before: where two of
// them share their rails, a train stays on the one it came on.
const { anchors, stations: joints } = train.rail;
const spot = [0, 0], a = [0, 0], b = [0, 0];
const place = { track: null, s: 0 };
// `near` is the place on it a moment ago, which spares the search.
export function locate(v, held, near) {
  const h = (v.angle * Math.PI) / 180, fx = Math.sin(h), fz = -Math.cos(h);
  let best = 30;
  place.track = null;
  // The two directions lie up to fifty metres apart below the centre, and
  // reports stray by twenty. Only one that is almost on the other track may
  // have a wrong heading.
  function search(track, from, end, own) {
    for (let i = from; i < end; i++) {
      const x = track.x[i], z = track.z[i], u = track.x[i + 1] - x, w = track.z[i + 1] - z, d2 = u * u + w * w;
      const t = Math.min(1, Math.max(0, ((v.x - x) * u + (v.z - z) * w) / d2));
      const gap = Math.hypot(v.x - x - t * u, v.z - z - t * w) + (u * fx + w * fz < 0 ? 26 : 0) + own;
      if (gap < best) {
        best = gap;
        place.track = track;
        place.s = (i + t) * sampleStep;
      }
    }
  }
  if (held && near >= 0) {
    const i = Math.floor(near / sampleStep);
    search(held, Math.max(0, i - 4), Math.min(held.count - 1, i + 9), 0);
  }
  if (best > 4) for (const track of tracks) {
    const own = track === held ? -1 : v.to && track.to !== v.to ? 0.01 : 0;
    for (const block of track.blocks)
      if (Math.hypot(v.x - block.x, v.z - block.z) < block.r + 31) search(track, block.from, block.end, own);
  }
  const { track, s } = place;
  if (track && s >= anchors.tail && s <= track.length - anchors.tail) return place;
}
export function bodyPose(track, s, out) {
  trackPoint(track, s, spot);
  trackPoint(track, s + anchors.tail / 2, a);
  trackPoint(track, s - anchors.tail / 2, b);
  const yaw = Math.atan2(b[0] - a[0], b[1] - a[1]), c = Math.cos(yaw), n = Math.sin(yaw);
  out.x = spot[0];
  out.z = spot[1];
  out.y = railHeight(track, s);
  out.yaw = yaw;
  for (let i = 0; i < joints.length; i++) {
    trackPoint(track, s - joints[i], a);
    out.offsets[i] = (a[0] - out.x) * c - (a[1] - out.z) * n;
    out.grades[i] = railHeight(track, s - joints[i]) - out.y;
  }
  return out;
}
export function surfacePose(v, out) {
  const at = locate(v);
  return !!at && !!bodyPose(at.track, at.s, out);
}
