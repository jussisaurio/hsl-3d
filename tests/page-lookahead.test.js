import { decodeSections } from "../sightlines.js";
import { cabView } from "../cab-view.js";
import { dimensions } from "../vehicle-model.js";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import * as T from "three";
import {
  descentForecast,
  motionForecast,
  pageLookahead,
} from "../page-lookahead.js";
import {
  beginPrediction,
  finishPrediction,
  updateCityDetail,
  disposeCityDetail,
} from "../city-detail.js";
import { gestureWork, deferDetail } from "../uploads.js";
import { sample } from "../timeline.js";

const predict = motionForecast(),
  ride = { id: 1 };
const bend = {
  line: [
    [0, 0],
    [10, 0],
    [10, 50],
  ],
};
assert(!predict(0, 0, 0, ride, bend));
assert(!predict(200, 2, 0, ride, bend));
assert.deepEqual(predict(400, 4, 0, ride, bend), { x: 10, z: 19 });
assert(!predict(600, 2, 0, ride, bend));
assert(!predict(800, 1000, 0, ride, bend));
assert(!predict(1000, 1002, 0, { id: 2 }, bend));

// A rail snap shifts the current eye. Preserve that offset and use the
// turn since the raw heading without advancing the feed's own cursor.
const recorded = Object.freeze({
  cursor: 0,
  railBuffer: { rawX: 10, rawZ: 30, rawAngle: 0 },
  points: [
    { time: 0, x: 10, z: 30, angle: 0 },
    { time: 1, x: 10, z: 20, angle: 0 },
    { time: 2, x: 20, z: 20, angle: 90 },
  ],
});
const bufferedTurn = motionForecast();
bufferedTurn(0, 12, 33, ride);
assert.deepEqual(bufferedTurn(180, 12, 33, ride, null, 0.85, recorded, 0), {
  x: 22,
  z: 23,
  turn: -Math.PI / 2,
});
assert.equal(recorded.cursor, 0);

const diveForecast = descentForecast(),
  view = new T.PerspectiveCamera();
function stepDive(t, angle = 0.8) {
  const d = 250 * Math.exp(-0.48 * t * 0.001);
  view.position.set(0, d * Math.sin(angle), d * Math.cos(angle));
  view.lookAt(0, 0, 0);
  view.updateMatrixWorld();
  return diveForecast(t, 0, 0, d, view, 0.55);
}
assert(!stepDive(0));
assert(!stepDive(180));
const projected = stepDive(360);
assert(Math.abs(projected.distance - 250 * Math.exp(-0.48 * 0.91)) < 1e-6);
assert.equal(projected.x, 0);
assert.equal(projected.z, 0);
assert(
  Math.abs(
    projected.dy + (view.position.y - projected.distance * Math.sin(0.8)),
  ) < 1e-6,
);
assert(!stepDive(540, 0.7));
assert(!stepDive(720, 0.7));
assert(!stepDive(1500, 0.7));
assert(!diveForecast(1680, 0, 0, 100, null, 0.55));
assert(!stepDive(1800, 0.7));

const q = pageLookahead(),
  state = {},
  page = {};
let calls = 0,
  signal,
  done;
function request(p, s, abort) {
  calls++;
  signal = abort;
  return new Promise((resolve) => {
    done = resolve;
  });
}
q.demand(true);
for (let t = 0; t < 900; t += 180) q.update(t, state, page, request);
q.demand(false);
q.update(900, state, page, request);
assert.equal(calls, 0);
q.update(1080, state, page, request);
const adopted = q.take(page);
assert(adopted);
q.discard(state);
assert(!signal.aborted);
done(123);
assert.equal(await adopted, 123);
q.update(1260, state, page, request);
q.update(1440, state, page, request);
q.update(5580, state, {}, request);
assert(signal.aborted);
assert(!q.take(page));
done();
assert.equal(calls, 2);

// A skipped scan is neither a second vote nor a veto. A stop, stale
// offer, active demand or eviction must still require two fresh votes.
for (const reason of ["continuous", "stop", "expired", "busy", "discard"]) {
  const guard = pageLookahead();
  let started = 0;
  const read = async () => {
    started++;
    return 1;
  };
  guard.update(0, state, page, read);
  if (reason === "busy") guard.demand(true);
  if (reason === "discard") guard.discard(state);
  guard.update(180, null, null, read, reason !== "stop");
  if (reason === "busy") guard.demand(false);
  assert.equal(started, 0);
  guard.update(reason === "expired" ? 600 : 360, state, page, read);
  assert.equal(started, Number(reason === "continuous"));
}
const key = "9327-4742";
const read = (path) => readFileSync("public" + path);
const project = ([lat, lon]) => [
  (8192 + (lon * 16384) / 360 - 9327) * 1216,
  (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) - 4742) *
    1216,
];
const rows = JSON.parse(read("/replay.json"));
const ticks = 180;
let now = 5000,
  requested,
  early,
  speculative,
  decoded,
  delay = 0;
const jobs = [];
globalThis.createImageBitmap = async () => {
  decoded++;
  return { close() {} };
};
Object.defineProperty(navigator, "onLine", { value: true });
// Across Snellmaninkatu from the recorded tram, two narrow seam pages
// fill the phone view. The camera itself sits inside a much larger page.
{
  const pages = JSON.parse(read("/city/detail/index.json"));
  const sections = await decodeSections(new Response(read("/city/detail/sections.bin")), pages);
  const state = {
    pages, active: new Map(), failed: new Set(), sections,
    sectionsRequested: true, loading: true,
  };
  const entry = {key: "9327-4742", city: [{}], compact: true, detailPhotos: state};
  const camera = new T.PerspectiveCamera(70, 390/844, 0.1, 1500);
  camera.position.set(731.8, 11, 31.4);
  camera.lookAt(740.8, 11, 27);
  camera.updateMatrixWorld();
  const frustum = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
  );
  updateCityDetail(entry, 731.8, 31.4, 5.5, camera, frustum);
  assert.deepEqual([...state.wanted].map(p => p.key).sort(),
    ["17-74620-37935", "17-74621-37935"]);
}
// A buffered quarter-turn near a district wall ranks the same resident
// page twice. The predicted camera only carries a world matrix.
{
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 500);
  camera.position.set(-100, 2, 33);
  camera.updateMatrixWorld();
  const frustum = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
  );
  let scans = 0;
  const page = { get bounds() { scans++; return [-130, 10, -50, 50]; } };
  const entry = {
    key: "9326-4742", x: -1, y: 0, compact: true, city: [{}],
    detailPhotos: {
      pages: [page], active: new Map([[page, { name: "test" }]]), failed: new Set(),
    },
  };
  beginPrediction(6000, -100, 33, 5, ride);
  beginPrediction(6180, -100, 33, 5, ride, null, null, recorded, 0);
  updateCityDetail(entry, -100, 33, 5, camera, frustum);
  assert.equal(scans, 2);
  finishPrediction(6180);
}
globalThis.fetch = async (path, options) => {
  if (path === "/city/walls/index.json") return Response.json({});
  if (!path.startsWith("/city/detail/")) return new Response(read(path));
  if (path.endsWith("sections.bin")) return new Response(read(path));
  if (path.endsWith(".webp")) {
    const id = path.split("/").pop().slice(0, -5);
    requested.push(id);
    if (options.priority !== "low") early.delete(id);
    if (options.priority === "low") {
      early.set(id, now);
      speculative += pairBytes(id);
    }
  }
  if (path.endsWith(".json")) return Response.json(JSON.parse(read(path)));
  if (delay)
    await new Promise((resolve) => jobs.push({ end: now + delay, resolve }));
  const data = new Blob([read(path)]);
  return { ok: true, blob: async () => data };
};
const settle = () => new Promise((resolve) => setImmediate(resolve));
function pairBytes(k) {
  return (
    statSync("public/city/detail/" + k + ".bin").size +
    statSync("public/city/detail/" + k + ".webp").size
  );
}
async function run(id, enabled, flight, { buffered, horizon, seat } = {}) {
  now += 20000;
  requested = [];
  early = new Map();
  speculative = 0;
  decoded = 0;
  let path, stream;
  if (id) {
    const fixes = rows.filter((r) => r[2] === id);
    const [, mode, , , to] = fixes[0];
    const patterns = JSON.parse(
      read("/routes/" + mode + fixes[0][3] + ".json"),
    );
    path = {
      line: (patterns.find((p) => p.to === to) ?? patterns[0]).line.map(
        project,
      ),
    };
    stream = {
      id,
      mode,
      points: fixes.map((r) => {
        const [x, z] = project(r.slice(5));
        return { time: r[0], x, z, angle: r[7], line: r[3] };
      }),
    };
  }
  const fixes = stream?.points;
  const entry = {
    key,
    x: 0,
    y: 0,
    compact: true,
    city: [],
    group: new T.Group(),
  };
  for (let i = 0; i < 8; i++) {
    const geo = new T.BufferGeometry();
    const count = statSync("public/city/" + key + "-" + i + ".bin").size / 20;
    geo.setIndex(new T.BufferAttribute(new Uint32Array(count), 1));
    entry.city.push(new T.Mesh(geo, new T.ShaderMaterial()));
  }
  const camera = new T.PerspectiveCamera(45, 0.5, 0.5, 2000),
    frustum = new T.Frustum();
  const sequence = [],
    lead = [];
  let missing = 0,
    checks = 0,
    cold = 0;
  for (
    let frame = 0;
    frame < (flight?.pitch ? 36 : flight ? 156 : id ? 675 : 145);
    frame++
  ) {
    now += ticks;
    while (jobs.length && jobs[0].end <= now) jobs.shift().resolve();
    if (entry.detailPhotos?.loading && !jobs.length) {
      for (let i = 0; i < 200 && entry.detailPhotos.loading; i++)
        await settle();
      assert(!entry.detailPhotos.loading);
    }
    const time = id ? fixes[0].time + (frame * ticks) / 1000 : undefined;
    if (horizon) stream.points = fixes.filter((p) => p.time <= time + horizon);
    const v = id ? sample(stream, time, false) : null;
    if (id && !v) break;
    const dist = flight?.pitch
      ? 290 *
        Math.exp(
          (-(flight.rate ?? 0.48) *
            Math.min(flight.stop ?? 20, Math.max(0, frame - 10)) *
            ticks) /
            1000,
        )
      : flight
        ? 80
        : 30;
    const offset = flight?.pitch
      ? 0
      : (Math.max(0, frame - 10) * (flight?.rate ?? 0.48) * 80 * ticks) / 1000;
    const x = flight
        ? flight.x + flight.dx * offset
        : id
          ? v.x
          : 100 + Math.max(0, frame - 10) * 7,
      z = flight ? flight.z + flight.dz * offset : id ? v.z : 405;
    if (x < 0 || x > 1216 || z < 0 || z > 1216) continue;
    const h = id ? (v.angle * Math.PI) / 180 : Math.PI / 2;
    camera.position.set(x - 20 * Math.sin(h), 12, z + 20 * Math.cos(h));
    camera.lookAt(x, 4, z);
    if (seat) {
      const cab = cabView(v, dimensions(v.mode)[0], true, () => 0, true);
      const reach = cab.distance * Math.cos(cab.pitch);
      camera.position.set(
        x + Math.sin(cab.yaw) * reach,
        cab.distance * Math.sin(cab.pitch),
        z + Math.cos(cab.yaw) * reach,
      );
      camera.lookAt(x + cab.aim.x, cab.aim.y, z + cab.aim.z);
    }
    if (flight) {
      const reach = dist * Math.cos(flight.pitch || 0);
      camera.position.set(
        x - flight.dx * reach,
        flight.pitch ? 5 + dist * Math.sin(flight.pitch) : 65,
        z - flight.dz * reach,
      );
      camera.lookAt(x, flight.pitch ? 5 : 65, z);
      gestureWork(now);
    }
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(
      new T.Matrix4().multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      ),
    );
    const fastFly =
      (enabled || flight) &&
      beginPrediction(
        now,
        x,
        z,
        dist,
        v,
        path,
        flight ? camera : null,
        buffered ? stream : null,
        time,
      );
    if (!flight || !deferDetail(now) || fastFly) {
      checks++;
      updateCityDetail(entry, x, z, dist, camera, frustum);
    }
    if (enabled) finishPrediction(now);
    const s = entry.detailPhotos;
    for (let i = 0; i < 200 && (!s.pages || s.loading) && !jobs.length; i++)
      await settle();
    await settle();
    assert(s.pages && (!s.loading || jobs.length) && !s.failed.size);
    if (s.sectionsRequested && !s.sections) {
      for (let i = 0; i < 200 && !s.sections; i++)
        await new Promise((resolve) => setTimeout(resolve, 1));
      assert(s.sections);
    }
    for (const p of s.wanted) if (!s.active.has(p)) missing++;
    if (frame === 10) cold = missing;
    assert(s.active.size <= 2);
    for (const p of s.active.keys()) {
      if (early.has(p.key)) {
        speculative -= pairBytes(p.key);
        lead.push(now - early.get(p.key));
        early.delete(p.key);
      }
    }
    sequence.push([...s.active.keys()].map((p) => p.key).join());
  }
  const bytes = requested.reduce((n, k) => n + pairBytes(k), 0);
  disposeCityDetail(entry);
  while (jobs.length) jobs.shift().resolve();
  await settle();
  return {
    sequence,
    unused: speculative,
    checks,
    cold,
    lead,
    requests: requested.length,
    decoded,
    bytes,
    missing,
  };
}
// Live playback is three seconds behind the clock. Simulate a 400 ms
// report delay by withholding every later fix from both samplers.
for (const horizon of [undefined, 2.6])
  for (delay of [0, 540, 1080]) {
    const totals = {
      demand: 0,
      route: 0,
      buffered: 0,
      bytes: 0,
      extra: 0,
      unused: 0,
    };
    for (const id of [
      "40-419",
      "6-925",
      "40-466",
      "40-416",
      "22-1196",
      "6-1082",
      "40-417",
      "40-412",
    ]) {
      const options = { seat: true, horizon };
      const demand = await run(id, false, null, options);
      const route = await run(id, true, null, options);
      const buffered = await run(id, true, null, {
        ...options,
        buffered: true,
      });
      if (!delay) {
        assert.deepEqual(buffered.sequence, demand.sequence);
        assert.equal(buffered.decoded, demand.decoded);
      }
      totals.demand += demand.missing;
      totals.route += route.missing;
      totals.buffered += buffered.missing;
      totals.bytes += demand.bytes;
      totals.extra += buffered.bytes - demand.bytes;
      totals.unused += buffered.unused;
    }
    console.log("Seat", horizon ?? "replay", delay, JSON.stringify(totals));
    assert(totals.unused <= totals.bytes * 0.01);
    assert(totals.extra <= totals.bytes * 0.02);
    if (delay)
      assert(totals.buffered <= totals.route * (horizon ? 0.95 : 0.85));
  }
// Zero delay isolates page selection. At three ticks of transfer time,
// count each wanted but absent page once per tick, including cold demand.
for (delay of [0, 540]) {
  let before = 0,
    after = 0,
    bytes = 0,
    extra = 0,
    hits = 0;
  for (const id of [null, "40-419", "6-925", "40-466", "40-416"]) {
    const base = await run(id, false),
      ahead = await run(id, true);
    if (!delay) assert.deepEqual(ahead.sequence, base.sequence);
    if (!delay) assert.equal(ahead.decoded, base.decoded);
    if (delay)
      console.log(
        id ?? "pan",
        "missing",
        base.missing,
        "→",
        ahead.missing,
        "adopted",
        ahead.lead.length,
      );
    before += base.missing;
    after += ahead.missing;
    extra += ahead.bytes - base.bytes;
    hits += ahead.lead.length;
    bytes += base.bytes;
  }
  assert(hits >= 25);
  assert(extra <= bytes * 0.01);
  if (delay) assert(before > 120 && after < before * 0.55);
  console.log({ delay, before, after, extra, bytes, hits });
}
const flights = [
  { x: 100, z: 405, dx: 1, dz: 0 },
  { x: 1116, z: 405, dx: -1, dz: 0 },
  { x: 220, z: 100, dx: 0, dz: 1 },
  { x: 220, z: 1116, dx: 0, dz: -1 },
];
for (delay of [0, 540]) {
  let before = 0,
    after = 0,
    extra = 0,
    hits = 0,
    bytes = 0;
  for (const flight of flights) {
    const base = await run(null, false, flight),
      ahead = await run(null, true, flight);
    assert.equal(ahead.checks, 78);
    if (!delay) {
      assert.deepEqual(ahead.sequence, base.sequence);
      assert.equal(ahead.decoded, base.decoded);
    }
    console.log(
      "Fly",
      flight.dx,
      flight.dz,
      delay,
      base.missing,
      ahead.missing,
      ahead.lead.length,
      ahead.bytes - base.bytes,
    );
    before += base.missing;
    after += ahead.missing;
    extra += ahead.bytes - base.bytes;
    hits += ahead.lead.length;
    bytes += base.bytes;
  }
  assert(hits >= 30);
  assert(extra <= bytes * 0.01);
  if (delay) assert(before >= 150 && after <= before * 0.55);
  console.log("Fly total", { delay, before, after, extra, bytes, hits });
}
// Keep the slower path above and exercise the new 80 m/s cruise.
delay = 540;
let missing = 0,
  forecastMissing = 0,
  adoptions = 0;
for (const path of flights) {
  const flight = { ...path, rate: 1 };
  const base = await run(null, false, flight),
    ahead = await run(null, true, flight);
  assert(ahead.checks === base.checks && ahead.checks > 70);
  assert(ahead.bytes <= base.bytes * 1.01);
  missing += base.missing;
  forecastMissing += ahead.missing;
  adoptions += ahead.lead.length;
}
console.log("Cruise", { missing, forecastMissing, adoptions });
assert(adoptions >= 25 && forecastMissing <= missing * 0.55);

// Flat ground. At the original orbit pitch W reduces the eye-to-target
// distance exponentially, while the horizontal map focus stays fixed.
for (const [stop, rate] of [
  [20, 0.48],
  [6, 0.48],
  [9, 0.48],
  [12, 0.48],
  [4, 1],
  [5, 1],
  [6, 1],
])
  for (delay of stop === 20 ? [0, 540] : [540]) {
    let before = 0,
      after = 0,
      extra = 0,
      hits = 0,
      bytes = 0,
      wasted = 0,
      cold = 0;
    for (const [x, z] of [
      [150, 430],
      [220, 520],
      [550, 450],
      [440, 850],
      [915, 314],
      [723, 632],
    ]) {
      for (const pitch of [0.55, 0.85, 1.15])
        for (const { dx, dz } of flights) {
          const dive = { x, z, pitch, dx, dz, stop, rate };
          const base = await run(null, false, dive),
            ahead = await run(null, true, dive);
          if (!delay) {
            assert.deepEqual(ahead.sequence, base.sequence);
            assert.equal(ahead.decoded, base.decoded);
          }
          before += base.missing;
          after += ahead.missing;
          extra += ahead.bytes - base.bytes;
          hits += ahead.lead.length;
          bytes += base.bytes;
          assert.equal(ahead.cold, base.cold);
          cold += base.cold;
          if (ahead.bytes > base.bytes) wasted++;
          if (
            delay &&
            process.env.SHOW_DIVES &&
            (ahead.lead.length || ahead.bytes > base.bytes)
          )
            console.log(
              "dive",
              x,
              z,
              pitch,
              dx,
              dz,
              base.missing,
              ahead.missing,
              ahead.bytes - base.bytes,
              ahead.lead.join(),
            );
        }
    }
    assert(extra <= bytes * 0.01);
    assert(after <= before);
    if (stop === 20 && delay) {
      assert(hits >= 9 && before - cold > 300);
      assert(after - cold <= (before - cold) * 0.95);
    }
    console.log(
      "Dive total",
      JSON.stringify({
        stop,
        rate,
        delay,
        before,
        after,
        cold,
        extra,
        bytes,
        hits,
        wasted,
      }),
    );
  }
Object.defineProperty(navigator, "connection", { value: { saveData: true } });
assert.equal((await run(null, true)).lead.length, 0);
navigator.connection.saveData = false;
navigator.connection.downlink = 2;
assert.equal((await run(null, true)).lead.length, 0);
