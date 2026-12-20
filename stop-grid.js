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
  stops.forEach((stop, rank) => {
    const key = path(column(stop[0]), row(stop[1]));
    if (!pages.has(key)) pages.set(key, Array.from({length:8}, () => []));
    // Stable distance ties must be independent of network completion order.
    const columns = pages.get(key);
    const last = previous.get(key);
    const x = Math.round(stop[0] * 100),
      z = Math.round(stop[1] * 100);
    // Group like values so gzip can reuse names and complete line lists
    // without carrying unrelated angle and coordinate bytes in each match.
    columns[0].push(rank - (last?.rank ?? 0));
    columns[1].push(x - (last?.x ?? 0));
    columns[2].push(z - (last?.z ?? 0));
    columns[3].push(Math.round(stop[2] * 10000));
    columns[4].push(stop[3]);
    columns[5].push(stop[4] + " " + stop[5]);
    columns[6].push(stop[6]);
    if (stop[3] & 2) {
      const shelter = [Math.round(stop[7] * 100) - x, Math.round(stop[8] * 100) - z];
      if ((stop[3] & 4) && ids[stop[4]] && benchSeed(stop[4]))
        shelter.push(ids[stop[4]]);
      columns[7].push(shelter);
    }
    previous.set(key, { x, z, rank });
  });
  return pages;
}
// Source coordinates use centimetres and angles use 1/10000 radians.
export function readStops([ranks, dx, dz, angles, flags, names, routes, shelters]) {
  let x = 0, z = 0, rank = 0, next = 0;
  return names.map((name, i) => {
    rank += ranks[i];
    x += dx[i];
    z += dz[i];
    const split = name.indexOf(" ");
    const stop = [x / 100, z / 100, angles[i] / 10000, flags[i],
      name.slice(0, split), name.slice(split + 1), routes[i]];
    if (flags[i] & 2) {
      const shelter = shelters[next++];
      stop.push((x + shelter[0]) / 100, (z + shelter[1]) / 100);
      if (shelter[2]) stop.poleId = shelter[2];
    }
    stop.rank = rank;
    return stop;
  });
}
export function stopGrid(load, changed) {
  const pages = new Map();
  let west,
    east,
    north,
    south,
    retryAt = Infinity;
  function request(key) {
    if (pages.has(key)) return;
    pages.set(key, []);
    load(key)
      .then((rows) => {
        if (!rows.length) return;
        const stops = readStops(rows);
        pages.set(key, stops);
        changed(stops.length);
      })
      .catch((error) => {
        console.warn("Stop detail unavailable", key, error);
        pages.delete(key);
        retryAt = Math.min(retryAt, performance.now() + 15000);
      });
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
        (retryAt === Infinity || performance.now() < retryAt)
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
