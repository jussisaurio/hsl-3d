const dayMS = 86400000;
const helsinkiHour = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  hourCycle: "h23",
});
// GTFS defines seconds from local noon minus 12 hours, including on DST days.
export function serviceStart(day) {
  const noon = Date.parse(day + "T12:00:00Z");
  const offset = Number(helsinkiHour.format(noon)) - 12;
  return noon - (12 + offset) * 3600000;
}

function distance(a, b, c, d) {
  const x = (d - b) * 111320 * Math.cos(((a + c) * Math.PI) / 360);
  return Math.sqrt(x * x + ((c - a) * 111320) ** 2);
}
const foot = (d) => Math.ceil((d * 1.25) / 1.35);
export async function decode(bytes) {
  const buffer = await new Response(
    new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  const a = new Int32Array(buffer);
  if (a[0] < 4 || a[0] % 4 || a[0] >= buffer.byteLength)
    throw Error("Invalid timetable header");
  const data = JSON.parse(
    new TextDecoder().decode(new Uint8Array(buffer, 4, a[0])),
  );
  let i = a[0] / 4 + 1;
  function block(stride) {
    const n = a[i++],
      start = i;
    if (!Number.isInteger(n) || n < 0 || n % stride || start + n > a.length)
      throw Error("Invalid trip data");
    i += n;
    return a.subarray(start, i);
  }
  data.patterns = data.lines.map((line) => ({ line, parts: block(4) }));
  data.groups = Array.from({ length: data.groupCount }, () => block(2));
  if (i !== a.length) throw Error("Unrecognized timetable trailer");
  return data;
}
function lowerBound(a, t) {
  let lo = 0,
    hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < t) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
export function transferLinks(stops, minima, transfer) {
  const n = stops.length;
  const buckets = new Map(),
    edges = [],
    cell = (x, y) => x * 100000 + y;
  // ~550 x 557 m cells. At most the eight adjacent cells can contain
  // other platforms within this 350 m approximation to a transfer walk.
  const sx = stops.map((s) => Math.floor(100 * s[4])),
    sy = stops.map((s) => Math.floor(200 * s[3]));
  for (let i = 0; i < n; i++) {
    const key = cell(sx[i], sy[i]);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(i);
  }
  for (let i = 0; i < n; i++) {
    const links = [],
      a = stops[i];
    for (let x = sx[i] - 1; x <= sx[i] + 1; x++)
      for (let y = sy[i] - 1; y <= sy[i] + 1; y++) {
        const bucket = buckets.get(cell(x, y));
        if (!bucket) continue;
        for (const j of bucket) {
          const b = stops[j],
            d = distance(a[3], a[4], b[3], b[4]);
          if (d > 350) continue;
          const length = i === j || !transfer ? d : transfer(i, j, d);
          if (length > 350) continue;
          let seconds = i === j ? 60 : foot(length) + 60;
          for (const [from, to, min] of minima)
            if (a[0] === from && b[0] === to) seconds = Math.max(seconds, min);
          links.push(j, seconds);
        }
      }
    edges[i] = Uint16Array.from(links);
  }
  return edges;
}
export function reachEngine(data, shore) {
  if (data.format !== 2) throw Error("Unsupported timetable format");
  const {
    stops,
    patterns,
    calendar,
    groups,
    masks,
    minima,
    start,
    end,
    maxTime,
  } = data;
  const n = stops.length,
    day0 = Date.parse(start + "T00:00:00Z");
  const bases = calendar.map((_, i) =>
    serviceStart(new Date(day0 + i * dayMS).toISOString().slice(0, 10)),
  );
  // Each route pattern has identical stop order, dwell and run times, and
  // permissions. Later departures of the same pattern can never overtake.
  const edges = transferLinks(stops, minima, shore?.transfer);
  let dayKey, departures, boardAt, reversedEdges;
  // Reverse the directed minimum-transfer rules, including when two
  // platforms have different minima depending on the direction of travel.
  function transpose() {
    const links = Array.from({ length: n }, () => []);
    for (let i = 0; i < n; i++) {
      const e = edges[i];
      for (let j = 0; j < e.length; j += 2) links[e[j]].push(i, e[j + 1]);
    }
    return links.map((row) => Uint16Array.from(row));
  }
  function prepare(ts, reverse) {
    const active = [];
    for (let i = 0; i < bases.length; i++)
      if (bases[i] <= ts + 3600000 && bases[i] + maxTime * 1000 >= ts)
        active.push(i);
    const key = (reverse ? "back:" : "") + active.join(",");
    if (key === dayKey) return;
    dayKey = key;
    departures = new Map();
    boardAt = Array.from({ length: n }, () => []);
    for (const i of active) {
      for (const group of masks[calendar[i]]) {
        const batch = groups[group];
        for (let j = 0; j < batch.length; j += 2) {
          const idx = batch[j + 1];
          let starts = departures.get(idx);
          if (!starts) {
            starts = [];
            departures.set(idx, starts);
            const parts = patterns[idx].parts;
            for (
              let k = reverse ? 4 : 0;
              k < parts.length - (reverse ? 0 : 4);
              k += 4
            )
              if (parts[k + 3] & (reverse ? 2 : 1))
                boardAt[parts[k]].push(idx, k);
          }
          starts.push((reverse ? -1 : 1) * (bases[i] / 1000 + batch[j]));
        }
      }
    }
    for (const starts of departures.values()) starts.sort((a, b) => a - b);
  }
  // Include any spill from the preceding (unknown) service day. On clock
  // changes its GTFS start can be 23 or 25 hours before this feed begins.
  const previous = serviceStart(
    new Date(day0 - dayMS).toISOString().slice(0, 10),
  );
  const first = Math.max(bases[0], previous + maxTime * 1000),
    last =
      serviceStart(
        new Date(day0 + bases.length * dayMS).toISOString().slice(0, 10),
      ) - 3600000;
  function compute({
    lat,
    lon,
    at = Date.now(),
    minutes = 60,
    meetup = false,
    reverse = false,
  }) {
    if (!(
      Number.isFinite(lat) &&
      Number.isFinite(lon) &&
      lat >= 59.5 &&
      lat <= 61 &&
      lon >= 23 &&
      lon <= 27
    ))
      throw Error("Invalid map position");
    const windowStart = reverse ? at - 3600000 : at;
    if (reverse && meetup) throw Error("Meetup requires a departure");
    if (!Number.isFinite(at) || windowStart < first || windowStart >= last)
      throw Error("Timetable outside coverage");
    if (![10, 20, 30, 60].includes(minutes)) throw Error("Invalid horizon");
    // Negate time and exchange arrival/drop-off with departure/pickup.
    // The earliest reachable label is now the latest feasible departure.
    prepare(windowStart, reverse);
    const sign = reverse ? -1 : 1;
    const transfers = reverse ? (reversedEdges ??= transpose()) : edges;
    const origin = shore?.origin(lat, lon);
    function walk(from, to, d, path) {
      if (!shore) return d;
      return shore.walk(
        from === undefined ? origin : shore.points[from],
        shore.points[to],
        d,
        from === undefined ? 850 : 350,
        path,
      );
    }
    const sec = Math.ceil((sign * at) / 1000),
      limit = Math.floor((sign * at) / 1000) + minutes * 60;
    const arrivals = new Int16Array(n).fill(-1),
      // Walking cannot be chained. A quicker direct walk is still a valid
      // destination but does not replace a ride for transfer purposes.
      alighted = new Int16Array(n).fill(32767),
      ready = new Float64Array(n).fill(Infinity);
    const paths = new Array(n),
      boarding = new Array(n),
      queue = [],
      queued = new Uint8Array(n);
    function offer(i, t, path) {
      if (t > limit || ready[i] <= t) return;
      ready[i] = t;
      boarding[i] = path;
      if (!queued[i]) {
        queue.push(i);
        queued[i] = 1;
      }
    }
    for (let i = 0; i < n; i++) {
      const s = stops[i],
        d = distance(lat, lon, s[3], s[4]);
      if (d > 850) continue;
      const t = foot(walk(undefined, i, d));
      if (t <= limit - sec) {
        arrivals[i] = t;
        paths[i] = null;
        offer(i, sec + t, null);
      }
    }
    for (let q = 0; q < queue.length; q++) {
      const i = queue[q],
        entries = boardAt[i],
        time = ready[i],
        prior = boarding[i];
      queued[i] = 0;
      for (let j = 0; j < entries.length; j += 2) {
        const idx = entries[j],
          k = entries[j + 1],
          pattern = patterns[idx],
          p = pattern.parts;
        const starts = departures.get(idx),
          departureOffset = reverse ? -p[k + 1] : p[k + 2];
        const base = starts[lowerBound(starts, time - departureOffset)];
        if (base === undefined || base + departureOffset > limit) continue;
        for (let u = k + 4 * sign; u >= 0 && u < p.length; u += 4 * sign) {
          const at = base + (reverse ? -p[u + 2] : p[u + 1]),
            stop = p[u];
          if (at > limit) break;
          if (!(p[u + 3] & (reverse ? 1 : 2)) || alighted[stop] <= at - sec)
            continue;
          alighted[stop] = at - sec;
          const path = {
            line: pattern.line,
            from: i,
            to: stop,
            departure: (base + departureOffset) * 1000,
            arrival: at * 1000,
            prior,
          };
          if (arrivals[stop] < 0 || arrivals[stop] > at - sec) {
            arrivals[stop] = at - sec;
            paths[stop] = path;
          }
          const e = transfers[stop];
          for (let l = 0; l < e.length; l += 2)
            offer(e[l], at + e[l + 1], path);
        }
      }
    }
    // A meeting can end with one platform transfer. Reuse the earliest
    // board-ready path including the minimum change allowance. Never feed
    // these final walks back into routing or chain them to another walk.
    if (meetup)
      for (let i = 0; i < n; i++) {
        if (!boarding[i] || (arrivals[i] >= 0 && arrivals[i] <= ready[i] - sec))
          continue;
        arrivals[i] = ready[i] - sec;
        paths[i] = boarding[i];
      }
    return {
      arrivals,
      offshore: !!shore && !origin,
      approach(i) {
        const points = [];
        if (shore && paths[i] === null) {
          const stop = stops[i];
          walk(undefined, i, distance(lat, lon, stop[3], stop[4]), points);
        }
        return points;
      },
      route(i) {
        if (!Number.isInteger(i) || i < 0 || i >= n || paths[i] === undefined)
          return null;
        const legs = [];
        if (reverse) {
          let previous;
          for (let p = paths[i]; p; p = p.prior) {
            const from = p.to,
              to = p.from;
            const points = [];
            let walkSeconds = 0;
            if (previous) {
              const a = stops[previous.to],
                b = stops[from];
              walkSeconds = foot(
                walk(
                  previous.to,
                  from,
                  distance(a[3], a[4], b[3], b[4]),
                  points,
                ),
              );
            }
            const leg = {
              line: p.line,
              from,
              to,
              departure: -p.arrival,
              arrival: -p.departure,
              walkSeconds,
              points,
            };
            legs.push(leg);
            previous = leg;
          }
          if (previous) {
            const a = stops[previous.to],
              points = [];
            const walkSeconds = foot(
              walk(
                undefined,
                previous.to,
                distance(lat, lon, a[3], a[4]),
                points,
              ),
            );
            if (walkSeconds)
              legs.push({
                finish: true,
                from: previous.to,
                to: -1,
                points: points.reverse(),
                walkSeconds,
                arrival: previous.arrival + walkSeconds * 1000,
              });
          }
          return legs;
        }
        for (let p = paths[i]; p; p = p.prior) {
          const { line, from, to, departure, arrival } = p;
          const a = p.prior ? stops[p.prior.to] : [0, "", "", lat, lon];
          const b = stops[from];
          const points = [];
          const walkSeconds = foot(
            walk(p.prior?.to, from, distance(a[3], a[4], b[3], b[4]), points),
          );
          legs.push({
            line,
            from,
            to,
            departure,
            arrival,
            walkSeconds,
            points,
          });
        }
        legs.reverse();
        if (meetup && paths[i] && paths[i].to !== i) {
          const from = paths[i].to;
          const a = stops[from],
            b = stops[i],
            points = [];
          walk(from, i, distance(a[3], a[4], b[3], b[4]), points);
          legs.push({
            finish: true,
            from,
            to: i,
            points,
            arrival: ready[i] * 1000,
            walkSeconds: ready[i] - paths[i].arrival / 1000,
          });
        }
        return legs;
      },
    };
  }
  return { first, last, stops, start, end, version: data.version, compute };
}
