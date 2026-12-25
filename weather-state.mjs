import { latitude, longitude } from "./domain/grid.js";
import { destination } from "./radar-cell.mjs";
import { intensity } from "./fmi-weather.mjs";
import { findShowers, previewShower, rateIn } from "./showers.mjs";
const minute = 60000,
  cap = (x) => Math.max(0, Math.min(1, x));
const demos = {
  rain: { t2m: 8, ws_10min: 5, wd_10min: 242, rate: 6, vis: 3000, n_man: 8 },
  snow: { t2m: -5, ws_10min: 2, wd_10min: 55, rate: 2, vis: 3400, n_man: 6, cover: 0.64 },
  // Sea fog, with a clear sky above it.
  fog: { t2m: 4, ws_10min: 2, wd_10min: 190, rate: 0, vis: 170, n_man: 1 },
  // One snow shower that crosses the bay, sun beside it.
  shower: { t2m: -1, ws_10min: 5, wd_10min: 232, vis: 30000, n_man: 3 },
  // Lying snow under a clear sky, for the ?aurora link.
  frost: { t2m: -14, ws_10min: 1, wd_10min: 20, rate: 0, vis: 30000, n_man: 0, cover: 0 },
};
const fresh = (item, age, now) =>
  item && item.time <= now && now - item.time <= age * minute ? item : null;
// The radar brings a new picture every five minutes. Look again only then, or
// after a longer way.
let looked = {};
function near(grid, { x, z }) {
  if (looked.grid !== grid || Math.hypot(looked.x - x, looked.z - z) > 1500)
    looked = { grid, x, z, found: findShowers(grid, x, z) };
  return looked.found;
}
export function sample(mode, cache, pos, now, online) {
  const live = mode === "live" && online;
  let demo = demos[mode], showers = [];
  const station = live ? fresh(cache.station, 30, now) : null;
  const grid = live ? fresh(cache.grid, 20, now) : null;
  const lat = latitude(pos.z), lon = longitude(pos.x);
  if (mode === "shower") {
    const from = (demo.wd_10min * Math.PI) / 180;
    showers = [previewShower(now, -Math.sin(from) * demo.ws_10min, Math.cos(from) * demo.ws_10min)];
    demo = { ...demo, rate: rateIn(showers, pos.x, pos.z) };
  }
  const rate = demo?.rate ?? intensity(grid, lat, lon, now);
  if (live) showers = near(grid, pos);
  const reading = demo || station;
  const vis = reading?.vis;
  // Below a kilometre it is fog, unless snow or rain takes the view. Fog lies
  // on the ground, so it gets a top, and the rest of the air stays clear.
  const fog = vis < 1000 && !rate && !(reading.ri_10min > 0) ? 3.9 / Math.max(80, vis) : 0;
  // Who stands in it cannot count the clouds.
  const cloud = fog && reading.n_man === 9 ? null : reading?.n_man;
  const haze = Number.isFinite(vis) ? cap((7500 - vis) / 7000) : 0, mist = fog ? 0.12 : haze;
  const overcast = cloud === 9 ? 1 : cap((cloud ?? 0) / 8);
  const cover = demo?.cover ?? Math.max(
    overcast * overcast * 0.87,
    mist * 0.74,
    rate ? Math.min(0.99, 0.48 + Math.sqrt(rate) * 0.24) : 0,
  );
  const direction = reading?.wd_10min,
    velocity = reading?.ws_10min;
  const wind =
    Number.isFinite(direction) && Number.isFinite(velocity) ? velocity : 0;
  const angle = ((direction || 0) * Math.PI) / 180;
  return {
    mode,
    grid,
    station,
    rate,
    demo,
    lat,
    lon,
    online,
    cover,
    // Share of the sky under cloud as observed, null when nobody has looked.
    cloud: Number.isFinite(cloud) ? overcast : null,
    mist,
    fog,
    // The same view as an even haze, for a screen that cannot draw the bank.
    haze,
    showers,
    windX: -Math.sin(angle) * wind,
    windZ: Math.cos(angle) * wind,
  };
}
export function observations(createWorker, clock = Date.now, shared) {
  const cache = { grid: null, station: null },
    channels = { grid: 5, station: 10 },
    pending = new Set();
  const next = { grid: 0, station: 0 },
    errors = { grid: 0, station: 0 };
  let worker, ticket;
  function release(reading) {
    if (ticket) shared.finish(ticket, reading, clock());
    ticket = 0;
  }
  function pause(cancelled = true) {
    // A hidden tab can terminate a request before the first sample.
    // Retry cancelled work after a short cooldown, preserving failure backoff.
    if (cancelled)
      for (const key of pending)
        next[key] = Math.min(next[key], clock() + 15000);
    release(null);
    worker?.terminate();
    worker = null;
    pending.clear();
  }
  function due() {
    const now = clock();
    for (const key of ["grid", "station"]) {
      if (cache[key]?.time > now) {
        cache[key] = null;
        next[key] = 0;
      }
    }
    const latest = shared?.read(now);
    if (latest && (!cache.station || latest.time > cache.station.time))
      cache.station = latest;
    for (const key of ["grid", "station"]) {
      if (pending.has(key) || now < next[key]) continue;
      if (shared && key === "station") {
        ticket = shared.reserve(now);
        if (!ticket) continue;
      }
      next[key] = now + channels[key] * minute * Math.min(4, 2 ** errors[key]);
      if (!worker) {
        try {
          worker = createWorker();
        } catch {
          release(null);
          errors[key]++;
          continue;
        }
        const current = worker;
        worker.onmessage = ({ data }) => {
          if (current !== worker || !pending.delete(data.key)) return;
          if (data.key === "station") release(data.value);
          if (
            data.value &&
            data.value.time <= clock() &&
            (!cache[data.key] || cache[data.key].time <= data.value.time)
          )
            cache[data.key] = data.value;
          if (data.value || data.repeat) errors[data.key] = 0;
          else {
            const k = data.key;
            errors[k]++;
            next[k] =
              clock() + channels[k] * minute * Math.min(4, 2 ** errors[k]);
          }
        };
        worker.onerror = () => {
          if (current === worker) pause(false);
        };
      }
      pending.add(key);
      worker.postMessage({ key, time: cache[key]?.time });
    }
  }
  return { cache, due, pause, pending };
}

// A single bounded scan when the panel receives a new grid. Skip missing
// data, faint echoes and cells outside the detailed city.
export function strongest(grid, limits) {
  if (!grid || !limits) return null;
  let found = null;
  for (let cell = 0; cell < grid.values.length; cell++) {
    const code = grid.values[cell];
    if (code === 65535 || code < 10 || (found && code <= found.code)) continue;
    const point = destination(cell, limits);
    if (point) found = { ...point, code, time: grid.time };
  }
  return found;
}
