import { deck } from "./cloud-sky.js";
import test from "node:test";
import assert from "node:assert/strict";
import { observations, sample } from "./weather-state.mjs";
import { fetchStation } from "./fmi-weather.mjs";
import { createWeather } from "./weather-controller.mjs";
const T = await import(process.env.THREE_PATH || "three");
const now = Date.parse("2026-12-18T08:20:00Z");
const cache = {
  station: {
    time: now,
    t2m: -2,
    wd_10min: 90,
    ws_10min: 6,
    n_man: 9,
    vis: 1000,
  },
  grid: { time: now, values: new Uint16Array(128 * 128).fill(200) },
};
const pos = { x: 180, z: 350, y: 6 };
test("Radar, station, preview and replay remain separate", () => {
  const read = (mode, t = 0, online = true) =>
    sample(mode, cache, pos, now + t * 60000, online);
  const live = read("live");
  assert.equal(live.rate, 2);
  assert.equal(live.windX, -6);
  assert.equal(live.mist, 6500 / 7000);
  assert.equal(read("live", 21).rate, null);
  assert.equal(read("live", 31).cover, 0);
  assert.equal(read("live", 0, false).station, null);
  assert.equal(read("live", 0, false).cover, 0);
  assert.equal(read("rain").station, null);
  assert.equal(read("rain").grid, null);
  assert.equal(read("rain").rate, 6);
  assert.equal(read("off").rate, null);
});
test("Fixed FMI request scope and streamed size limit", async (t) => {
  let url;
  t.mock.method(globalThis, "fetch", async (u) => {
    url = new URL(u);
    return new Response(new Uint8Array(128001));
  });
  await assert.rejects(fetchStation({ now }), /format changed/);
  assert.equal(url.host, "opendata.fmi.fi");
  assert.equal(url.searchParams.get("fmisid"), "100971");
  assert.equal(
    Date.parse(url.searchParams.get("endtime")) -
      Date.parse(url.searchParams.get("starttime")),
    1800000,
  );
});
test("One request per channel, old callbacks ignored, retries bounded", () => {
  let t = now;
  const requests = [],
    workers = [];
  const feed = observations(
    () => {
      const worker = {
        postMessage(q) {
          requests.push(q.key);
        },
        terminate() {
          this.dead = true;
        },
      };
      workers.push(worker);
      return worker;
    },
    () => t,
  );
  for (let i = 0; i < 20; i++) feed.due();
  assert.deepEqual(requests, ["grid", "station"]);
  workers[0].onmessage({ data: { key: "station", value: cache.station } });
  workers[0].onmessage({ data: { key: "grid" } });
  t += 300000;
  feed.due();
  assert.equal(requests.length, 2);
  t += 300000;
  feed.due();
  assert.equal(requests.length, 4);
  feed.pause();
  feed.due();
  assert.ok(workers[0].dead);
  workers[0].onmessage({ data: { key: "grid", value: cache.grid } });
  assert.equal(feed.cache.grid, null);
  assert.equal(requests.length, 4);
});
test("Opening costs no requests or scene additions. Preview, hidden, replay and off lifecycle", async () => {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera();
  camera.position.set(pos.x, pos.y, pos.z);
  const doc = new EventTarget();
  let attached,
    loadCount = 0,
    fetches = 0,
    stopped = 0,
    canopy = false,
    indoor = false;
  const weather = createWeather(
    {
      skyNoise: new T.Texture(),
      camera,
      scene,
      renderer: { domElement: { width: 800, height: 600 } },
      heightAt: () => 2,
      roofAt: (x, z, entries, pedestrian) =>
        indoor || (canopy && !pedestrian && x < pos.x + 1) ? 30 : -Infinity,
      daylight: { value: true },
      compact: true,
      wake() {},
      live: () => true,
      attach: (obj) => {
        attached = obj;
      },
    },
    {
      stationCache: stationCache(),
      clock: () => now,
      doc,
      worker: () => ({
        postMessage() {
          fetches++;
        },
        terminate() {
          stopped++;
        },
      }),
      load() {
        loadCount++;
        return import("./precipitation.mjs");
      },
    },
  );
  let updates = 0;
  const ui = weather.subscribe(() => updates++);
  assert.equal(fetches + loadCount + scene.children.length, 0);
  weather.select("snow");
  assert.equal(attached, weather);
  assert.equal(loadCount, 1);
  assert.equal(fetches, 0);
  await import("./precipitation.mjs");
  weather.update(600, { online: false, regional: false });
  // Rain and snow are drawn here, clouds with the sky.
  assert.equal(scene.children.length, 1);
  assert.equal(deck.asked.share, .75);
  assert.ok(scene.children.every((m) => m.visible));
  weather.hide();
  assert.ok(scene.children.every((m) => !m.visible));
  canopy = true;
  weather.update(1150, { online: false, regional: false });
  assert.ok(scene.children.every((m) => m.visible));
  const map = scene.children.find(m => m.material.uniforms.coverMap).material.uniforms.coverMap.value;
  assert.ok(map.image.data.includes(30));
  assert.ok(map.image.data.includes(-1000));
  weather.hide();
  canopy = false;
  indoor = true;
  weather.update(1300, { online: false, regional: false });
  assert.equal(scene.children.filter((m) => m.visible).length, 0);
  weather.hide();
  weather.update(2000, { online: true, regional: true });
  assert.ok(scene.children.every((m) => !m.visible));
  ui.dispose();
  const u = updates;
  weather.select("live");
  assert.equal(fetches, 2);
  weather.update(2500, { online: false, regional: false });
  assert.equal(stopped, 1);
  assert.ok(scene.children.every((m) => !m.visible));
  assert.equal(updates, u);
  weather.select("off");
  assert.equal(attached, null);
  assert.equal(scene.children.length, 0);
});
test("Storm jump lands inside the selected radar pixel and the mapped city", async () => {
  const { strongest } = await import("./weather-state.mjs");
  const grid = { time: now, values: new Uint16Array(16384) };
  grid.values[0] = 3000;
  grid.values[75 * 128 + 67] = 65535;
  const limits = [-3000, 3000, -3000, 3000];
  assert.equal(strongest(grid, limits), null);
  grid.values[75 * 128 + 67] = 200;
  grid.values[74 * 128 + 67] = 120;
  const p = strongest(grid, limits);
  assert.equal(p.code, 200);
  assert.equal(sample("live", { grid }, p, now, true).rate, 2);
});
test("Tab hide terminates live worker, resume respects cooldown, dry sample never loads particles", () => {
  const doc = new EventTarget(),
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera();
  camera.position.set(pos.x, pos.y, pos.z);
  const workers = [];
  let loads = 0;
  const weather = createWeather(
    {
      skyNoise: new T.Texture(),
      camera,
      scene,
      renderer: { domElement: { width: 800, height: 600 } },
      heightAt: () => 2,
      roofAt: () => -Infinity,
      daylight: { value: false },
      compact: false,
      wake() {},
      live: () => true,
      attach() {},
    },
    {
      stationCache: stationCache(),
      clock: () => now,
      doc,
      worker: () => {
        const w = {
          postMessage({ key }) {
            w.onmessage({
              data: {
                key,
                value:
                  key === "station"
                    ? cache.station
                    : { time: now, values: new Uint16Array(16384) },
              },
            });
          },
          terminate() {
            w.stopped = true;
          },
        };
        workers.push(w);
        return w;
      },
      load() {
        loads++;
        return import("./precipitation.mjs");
      },
    },
  );
  weather.select("live");
  weather.update(600, { online: true, regional: false });
  assert.equal(loads, 0);
  assert.equal(scene.children.length, 0);
  doc.hidden = true;
  doc.dispatchEvent(new Event("visibilitychange"));
  assert.ok(workers[0].stopped);
  assert.ok(scene.children.every((m) => !m.visible));
  doc.hidden = false;
  doc.dispatchEvent(new Event("visibilitychange"));
  weather.update(1800, { online: true, regional: false });
  assert.equal(workers.length, 1);
  weather.select("off");
  assert.equal(scene.children.length, 0);
});

import { roadUniforms } from "./road-light.js";
import { filmStrength, surfaceRain } from "./surface-rain.mjs";

test("Liquid fraction, response curve and time-based film smoothing", () => {
  for (const rate of [0, -1, NaN, Infinity])
    assert.equal(filmStrength({ rate, snow: 0 }), 0);
  assert.equal(filmStrength(null), 0);
  const a = filmStrength({ rate: 0.1, snow: 0 });
  const b = filmStrength({ rate: 6, snow: 0 });
  assert.ok(a > 0 && a < b && b < 1);
  assert.equal(filmStrength({ rate: 6, snow: 0.5 }), b / 2);
  assert.equal(filmStrength({ rate: 6, snow: 1 }), 0);
  function level(dt) {
    const next = surfaceRain();
    next(0, 0, pos);
    for (let t = dt; t < 480; t += dt) next(t, 1, pos);
    return next(480, 1, pos);
  }
  assert.ok(Math.abs(level(16) - level(80)) < 1e-8);
  const next = surfaceRain();
  assert.equal(next(0, 1, pos), 1);
  assert.equal(next(10, 0, { ...pos, x: pos.x + 200 }), 0);
  assert.equal(next(3000, 1, pos), 1);
});

test("Weather room scopes the wet pavement uniform to valid local 3D draws", async () => {
  const doc = new EventTarget(),
    camera = new T.PerspectiveCamera();
  camera.position.set(pos.x, pos.y, pos.z);
  const scene = new T.Scene();
  const view = { intersectsSphere: () => true };
  const buses = [{ mode: "bus", x: pos.x, z: pos.z, angle: 0, speed: 10 }];
  let sampleTime = now,
    inside = false;
  const controller = createWeather(
    {
      camera,
      scene,
      skyNoise: new T.Texture(),
      renderer: { domElement: { width: 1024, height: 768 } },
      daylight: { value: true },
      compact: false,
      heightAt: () => 0,
      roofAt: () => (inside ? 99 : -Infinity),
      live: () => true,
      wake() {},
      attach() {},
    },
    {
      stationCache: stationCache(),
      clock: () => sampleTime,
      doc,
      worker: () => ({
        postMessage({ key }) {
          this.onmessage({
            data: {
              key,
              value: key === "grid" ? cache.grid : { ...cache.station, t2m: 6 },
            },
          });
        },
        terminate() {},
      }),
    },
  );
  const film = () => roadUniforms.roadFilm.value;
  controller.select("rain");
  await import("./precipitation.mjs");
  controller.update(600, { online: false, regional: false, view, cars: [], actors: buses });
  const batch = controller.prepareCrowd(600, false);
  const walker = {
    px: 170,
    pz: 350,
    phase: 0.5,
    walk: 1,
    lift: 0.01,
    size: 1,
    attendance: 0.001,
  };
  const add = (extra = {}) =>
    batch.carry({ ...walker, ...extra }, 0, 1, 0, camera.position);
  for (const key of ["locked", "riding", "seated", "market", "seller", "grip"])
    assert.equal(add({ [key]: true }), undefined);
  assert.equal(
    add({ shelters: [{ x: 170, z: 350, c: 1, s: 0 }], raise: 0 }),
    undefined,
  );
  assert.equal(
    batch.carry(walker, 0, 1, 0, { x: 170, y: 1.6, z: 350 }),
    undefined,
  );
  assert.equal(add({ px: 350 }), undefined);
  assert.equal(add({ attendance: 0.01 }), undefined);
  assert.equal(batch.mesh.count, 0);
  assert.equal(add()[0], -1);
  batch.finish();
  assert.ok(batch.mesh.visible);
  assert.equal(batch.mesh.count, 1);
  assert.ok(batch.mesh.instanceMatrix.array.every(Number.isFinite));
  const spray = scene.getObjectByName("Tyre spray");
  assert.ok(spray.visible);
  assert.ok(film() > 0.8);
  controller.hide();
  assert.equal(spray.visible, false);
  assert.equal(film(), 0);
  assert.equal(batch.mesh.visible, false);
  inside = true;
  controller.prepareCrowd(700, false);
  assert.equal(add(), undefined);
  controller.update(700, { online: false, regional: false });
  assert.equal(film(), 0);
  inside = false;
  controller.select("snow");
  assert.equal(controller.prepareCrowd(800, false), undefined);
  controller.update(800, { online: false, regional: false, view, cars: [], actors: buses });
  assert.equal(spray.visible, false);
  assert.equal(film(), 0);
  controller.select("live");
  controller.update(950, { online: true, regional: false, view, cars: [], actors: buses });
  assert.ok(spray.visible);
  controller.hide();
  controller.update(960, { online: true, regional: false });
  assert.ok(film() > 0.6);
  controller.update(980, { online: true, regional: true });
  assert.equal(film(), 0);
  controller.update(1000, { online: false, regional: false });
  assert.equal(film(), 0);
  sampleTime += 21 * 60000;
  controller.update(2200, { online: true, regional: false });
  assert.equal(film(), 0);
  controller.select("off");
  assert.equal(spray.parent, null);
  assert.equal(batch.mesh.parent, null);
  assert.equal(film(), 0);
});

import { stationCache } from "./station-cache.mjs";

test("City pulse and Weather room share recent Kaisaniemi results without sharing radar", () => {
  const shared = stationCache();
  let time = now;
  const pulse = shared.reserve(time);
  const calls = [];
  const feed = observations(
    () => ({
      postMessage({ key }) {
        calls.push(key);
        this.onmessage({
          data: {
            key,
            value: key === "station" ? { ...cache.station, time } : cache.grid,
          },
        });
      },
      terminate() {},
    }),
    () => time,
    shared,
  );
  feed.due();
  assert.deepEqual(calls, ["grid"]);
  shared.finish(pulse, cache.station, time);
  time += 2500;
  feed.due();
  assert.equal(feed.cache.station, cache.station);
  assert.deepEqual(calls, ["grid"]);
  time += 60000;
  feed.due();
  assert.deepEqual(calls, ["grid", "station"]);
  assert.equal(shared.reserve(time), 0);
  assert.equal(shared.read(time).time, time);
  assert.equal(shared.read(time + 1800001), null);
  feed.pause();
});

test("Closed panels release the station reservation and ignore superseded data", () => {
  const shared = stationCache();
  const first = shared.reserve(now);
  shared.finish(first, null, now);
  assert.equal(shared.reserve(now + 4999), 0);
  const second = shared.reserve(now + 5000);
  assert.ok(second);
  shared.finish(first, cache.station, now + 6000);
  assert.equal(shared.read(now + 6000), null);
  shared.finish(second, cache.station, now + 8000);
  assert.equal(shared.read(now + 8000), cache.station);
});

import { cameraCell, destination, worldX, worldZ } from "./radar-cell.mjs";

test("Every radar square maps back to its own sample including the grid edges", () => {
  for (let id = 0; id < 16384; id++) {
    const point = destination(id, [-1e5, 1e5, -1e5, 1e5]);
    assert.equal(cameraCell(point.x, point.z), id);
  }
  assert.equal(destination(0, [-3000, 3000, -3000, 3000]), null);
  assert.equal(destination(-1, [-3000, 3000, -3000, 3000]), null);
});

test("A jump resamples before the next frame, without polling FMI again", async () => {
  const values = new Uint16Array(16384);
  values[75 * 128 + 67] = 600;
  const camera = { position: { x: worldX(67.5), z: worldZ(75.5), y: 4 } };
  const worker = {
    postMessage() {
      requests++;
    },
    terminate() {},
  };
  let requests = 0,
    rate;
  const weather = createWeather(
    {
      camera,
      scene: new T.Scene(),
      skyNoise: new T.Texture(),
      renderer: { domElement: { width: 320, height: 500 } },
      heightAt: () => 0,
      roofAt: () => -Infinity,
      daylight: { value: 1 },
      compact: true,
      wake() {},
      attach() {},
      live: () => true,
    },
    {
      worker: () => worker,
      doc: new EventTarget(),
      stationCache: stationCache(),
      clock: () => now,
      status: (s) => (rate = s.rate),
    },
  );
  weather.select("live");
  worker.onmessage({ data: { key: "grid", value: { time: now, values } } });
  worker.onmessage({ data: { key: "station", value: { time: now, t2m: 9 } } });
  weather.update(600, { online: true, regional: false });
  await import("./precipitation.mjs");
  weather.update(620, { online: true, regional: false });
  assert.equal(rate, 6);
  assert.ok(roadUniforms.roadFilm.value > 0);
  weather.hide();
  camera.position.x = worldX(69.5);
  weather.update(636, { online: true, regional: false });
  assert.equal(rate, null);
  assert.equal(roadUniforms.roadFilm.value, 0);
  camera.position.x = worldX(67.5);
  weather.update(652, { online: true, regional: false });
  assert.equal(rate, 6);
  assert.ok(roadUniforms.roadFilm.value > 0);
  weather.select("off");
  assert.equal(requests, 2);
});
