import { intensity } from "./fmi-weather.mjs";
const minute = 60000,
  cap = (x) => Math.max(0, Math.min(1, x));
const demos = {
  rain: { t2m: 8, ws_10min: 5, wd_10min: 242, rate: 6, vis: 3000, n_man: 8 },
  snow: { t2m: -5, ws_10min: 2, wd_10min: 55, rate: 2, vis: 1600, n_man: 8 },
};
const fresh = (item, age, now) =>
  item && item.time <= now && now - item.time <= age * minute ? item : null;
export function sample(mode, cache, pos, now, online) {
  const live = mode === "live" && online,
    demo = demos[mode];
  const station = live ? fresh(cache.station, 30, now) : null;
  const grid = live ? fresh(cache.grid, 20, now) : null;
  const lat =
    (Math.atan(Math.sinh(Math.PI * (1 - (4742 + pos.z / 1216) / 8192))) * 180) /
    Math.PI;
  const lon = ((pos.x / 1216 + 9327 - 8192) * 360) / 16384;
  const rate = demo?.rate ?? intensity(grid, lat, lon, now);
  const reading = demo || station;
  const vis = reading?.vis,
    cloud = reading?.n_man;
  const mist = Number.isFinite(vis) ? cap((7500 - vis) / 7000) : 0;
  const overcast = cloud === 9 ? 1 : cap((cloud ?? 0) / 8);
  const cover = Math.max(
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
    mist,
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
  for (let row = 0; row < 128; row++) {
    const lat = 60.7 - ((row + 0.5) * 0.9) / 128;
    const z =
      (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
        4742) *
      1216;
    if (z < limits[2] + 250 || z > limits[3] - 250) continue;
    for (let col = 0; col < 128; col++) {
      const code = grid.values[row * 128 + col];
      if (code === 65535 || code < 10 || (found && code <= found.code))
        continue;
      const lon = 24 + ((col + 0.5) * 1.8) / 128;
      const x = ((lon / 360) * 16384 + 8192 - 9327) * 1216;
      if (x < limits[0] + 250 || x > limits[1] - 250) continue;
      found = { x, z, code, time: grid.time };
    }
  }
  return found;
}
