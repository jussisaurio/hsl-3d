import { decodeStop, stopFlags, hasShelter } from "./street-stop-codec.js";
import { benchSeed, stopRadius } from "./domain/street.js";
// The street renderer uses a 540 m radius. Start fetching a neighbouring
// page more than a kilometre before the first sign can enter that radius.
const side = 5120,
  lead = 1600;
const column = (x) => Math.floor((x - 200) / side + 0.5);
const row = (z) => Math.floor((z - 450) / side + 0.5);
const path = (i, j) => "/stops/" + i + "_" + j + ".pack";
export function stopPages(stops, ids = {}) {
  const pages = new Map(),
    previous = new Map();
  stops.forEach((source, rank) => {
    const stop = decodeStop(source, rank);
    const key = path(column(stop.x), row(stop.z));
    if (!pages.has(key))
      pages.set(
        key,
        Array.from({ length: 8 }, () => []),
      );
    const [ranks, dx, dz, angles, flags, names, routes, shelters] =
      pages.get(key);
    const last = previous.get(key);
    const x = Math.round(stop.x * 100),
      z = Math.round(stop.z * 100);
    ranks.push(rank - (last?.rank ?? 0));
    dx.push(x - (last?.x ?? 0));
    dz.push(z - (last?.z ?? 0));
    angles.push(Math.round(stop.angle * 10000));
    flags.push(stopFlags(stop));
    names.push(stop.code + " " + stop.name);
    routes.push(stop.lines);
    if (stop.shelter) {
      const shelter = [
        Math.round(stop.shelter.x * 100) - x,
        Math.round(stop.shelter.z * 100) - z,
      ];
      if (stop.shelter.bench && ids[stop.code] && benchSeed(stop.code))
        shelter.push(ids[stop.code]);
      shelters.push(shelter);
    }
    previous.set(key, { x, z, rank });
  });
  return pages;
}

// Pages use delta-coded centimetres and 1/10000 radians. Decode the
// complete page before publishing any records to the street.
export function readStops([
  ranks,
  dx,
  dz,
  angles,
  flags,
  names,
  routes,
  shelters,
]) {
  if (
    ![ranks, dx, dz, angles, flags, names, routes].every(
      (a) => Array.isArray(a) && a.length === names.length,
    ) ||
    !Array.isArray(shelters)
  )
    throw Error("Inconsistent stop page columns");
  let x = 0,
    z = 0,
    rank = 0,
    next = 0;
  const stops = names.map((name, i) => {
    if (
      ![ranks[i], dx[i], dz[i], angles[i]].every(Number.isSafeInteger) ||
      ranks[i] < (i ? 1 : 0)
    )
      throw Error("Invalid stop page delta");
    rank += ranks[i];
    x += dx[i];
    z += dz[i];
    const split = name.indexOf(" ");
    if (split <= 0) throw Error("Missing stop code");
    const shelter = hasShelter(flags[i]) ? shelters[next++] : null;
    if (
      hasShelter(flags[i]) &&
      (!Array.isArray(shelter) ||
        ![2, 3].includes(shelter.length) ||
        !shelter.every(Number.isSafeInteger))
    )
      throw Error("Invalid shelter offsets");
    const [u, w, poleId] = shelter ?? [];
    return decodeStop(
      [
        x / 100,
        z / 100,
        angles[i] / 10000,
        flags[i],
        name.slice(0, split),
        name.slice(split + 1),
        routes[i],
        shelter ? (x + u) / 100 : undefined,
        shelter ? (z + w) / 100 : undefined,
      ],
      rank,
      poleId,
    );
  });
  if (next !== shelters.length) throw Error("Unexpected stop shelter count");
  return stops;
}
export const stopRetryMs = 15000;
export function stopGrid(
  load,
  changed,
  {
    now = () => performance.now(),
    retryMs = stopRetryMs,
    warn = console.warn,
  } = {},
) {
  const pages = new Map();
  const failures = new Map();
  let west,
    east,
    north,
    south,
    retryAt = Infinity;
  // Both the camera window and ride read-ahead request the same pages.
  // retryAt only wakes a stationary camera. Each page owns its deadline.
  async function fetchPage(key) {
    let stops;
    try {
      const rows = await load(key);
      if (Array.isArray(rows) && rows.length === 0) return;
      stops = readStops(rows);
    } catch (error) {
      pages.delete(key);
      const due = now() + retryMs;
      failures.set(key, due);
      retryAt = Math.min(retryAt, due);
      warn("Stop detail unavailable", key, error);
      return;
    }
    pages.set(key, stops);
    changed(stops.length, stops);
  }
  function request(key) {
    if (pages.has(key)) return;
    const due = failures.get(key);
    if (due !== undefined) {
      if (now() < due) {
        retryAt = Math.min(retryAt, due);
        return;
      }
      failures.delete(key);
    }
    pages.set(key, []);
    fetchPage(key);
  }
  return {
    prepare(x, z) {
      const w = column(x - lead),
        e = column(x + lead);
      const n = row(z - lead),
        s = row(z + lead);
      if (
        w === west &&
        e === east &&
        n === north &&
        s === south &&
        (retryAt === Infinity || now() < retryAt)
      )
        return;
      west = w;
      east = e;
      north = n;
      south = s;
      retryAt = Infinity;
      for (let i = w; i <= e; i++)
        for (let j = n; j <= s; j++) request(path(i, j));
    },
    nearby(x, z, radius = stopRadius, fetchMissing = false) {
      const result = [];
      for (let i = column(x - radius); i <= column(x + radius); i++)
        for (let j = row(z - radius); j <= row(z + radius); j++) {
          const key = path(i, j);
          if (fetchMissing) request(key);
          const stops = pages.get(key);
          if (stops) result.push(...stops);
        }
      return result;
    },
  };
}
