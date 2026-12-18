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
    indoor = false;
  const weather = createWeather(
    {
      skyNoise: new T.Texture(),
      camera,
      scene,
      renderer: { domElement: { width: 800, height: 600 } },
      heightAt: () => 2,
      roofAt: () => (indoor ? 30 : -Infinity),
      dimensions: () => [13, 3],
      daylight: { value: true },
      compact: true,
      wake() {},
      live: () => true,
      attach: (obj) => {
        attached = obj;
      },
    },
    {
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
  weather.update(600, null, false, false);
  assert.equal(scene.children.length, 3);
  assert.ok(scene.children.every((m) => m.visible));
  weather.hide();
  assert.ok(scene.children.every((m) => !m.visible));
  indoor = true;
  weather.update(1300, null, false, false);
  assert.equal(scene.children.filter((m) => m.visible).length, 1);
  weather.hide();
  weather.update(2000, null, true, true);
  assert.ok(scene.children.every((m) => !m.visible));
  ui.dispose();
  const u = updates;
  weather.select("live");
  assert.equal(fetches, 2);
  weather.update(2500, null, false, false);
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
      dimensions: () => [13, 3],
      daylight: { value: false },
      compact: false,
      wake() {},
      live: () => true,
      attach() {},
    },
    {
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
  weather.update(600, null, true, false);
  assert.equal(loads, 0);
  assert.equal(scene.children.length, 2);
  doc.hidden = true;
  doc.dispatchEvent(new Event("visibilitychange"));
  assert.ok(workers[0].stopped);
  assert.ok(scene.children.every((m) => !m.visible));
  doc.hidden = false;
  doc.dispatchEvent(new Event("visibilitychange"));
  weather.update(1800, null, true, false);
  assert.equal(workers.length, 1);
  weather.select("off");
  assert.equal(scene.children.length, 0);
});
