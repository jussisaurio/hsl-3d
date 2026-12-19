import { benchSeed } from "./bench.js";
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
    if (!pages.has(key)) pages.set(key, []);
    // Stable distance ties must be independent of network completion order.
    const rows = pages.get(key);
    const last = previous.get(key);
    const x = Math.round(stop[0] * 100),
      z = Math.round(stop[1] * 100);
    const record = [
      rank - (last?.rank ?? 0),
      x - (last?.x ?? 0),
      z - (last?.z ?? 0),
      Math.round(stop[2] * 10000),
      stop[3],
      stop[4] + " " + stop[5],
      stop[6],
    ];
    if (stop.length === 9)
      record.push(Math.round(stop[7] * 100) - x, Math.round(stop[8] * 100) - z);
    if ((stop[3] & 6) === 6 && ids[stop[4]] && benchSeed(stop[4]))
      record.push(ids[stop[4]]);
    rows.push(record);
    previous.set(key, { x, z, rank });
  });
  return pages;
}
// Source coordinates use centimetres and angles use 1/10000 radians.
export function readStops(rows) {
  let x = 0,
    z = 0,
    rank = 0;
  return rows.map((row) => {
    rank += row[0];
    x += row[1];
    z += row[2];
    const i = row[5].indexOf(" ");
    const stop = [x / 100, z / 100, row[3] / 10000, row[4],
      row[5].slice(0, i), row[5].slice(i + 1), row[6]];
    if (row.length >= 9) stop.push((x + row[7]) / 100, (z + row[8]) / 100);
    if (row[9]) stop.poleId = row[9];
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
    nearby(x, z, radius = 540, fetchMissing = false) {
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
