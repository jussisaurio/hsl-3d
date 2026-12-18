import { freshAIS } from "./ais-data.js";

// Reviewed quay centres and seaward bearings in the local scene frame.
// See HARBOR.md and tests/ais-port.test.js for shoreline provenance.
export const berths = [
  ["ES", "EK6", 1419, 1081, -0.59],
  ["ES", "EO2", 1081, 1401, 2.2],
  ["LS", "LJ7", -1318, 2854, 1.08],
  ["LS", "LJ8", -1468, 2788, -2.06],
].map(([area, code, x, z, yaw]) => ({ area, code, x, z, yaw }));

function locateBerth({ portAreaCode, berthCode }, old) {
  return berths.find(({ area, code }) =>
    old
      ? portAreaCode === area && berthCode === code
      : portAreaCode === "FIHEL-" + area &&
        berthCode === "FIHEL-" + area + "-" + code,
  );
}

const hour = 3600000,
  minute = 60000;
const change = Date.parse("2027-01-01T00:00:00+02:00");
const root = "https://meri.digitraffic.fi/api/port-call/";
const ports = new Map(
  Object.entries({
    FIMHQ: "Mariehamn",
    EETLL: "Tallinn",
    DETRV: "Travemünde",
    EEMUG: "Muuga",
    FIKTK: "Kotka",
    SESTO: "Stockholm",
  }),
);
const text = (value) =>
  typeof value === "string" ? value.trim().slice(0, 55) : "";
const stamp = (value) => {
  const ms = Date.parse(value);
  return Number.isFinite(ms) && typeof value === "string" && value.endsWith("Z")
    ? ms
    : null;
};
const id = (value, length) => {
  const n = Number(value);
  return Number.isInteger(n) && n >= 10 ** (length - 1) && n < 10 ** length
    ? n
    : null;
};

// Fintraffic stops updating Portnet at the end of 2026. A visit belongs to
// its arrival day. Never merge both systems' predictions for the same ship.
export function requests(now) {
  const base = Math.floor(now / hour) * hour;
  const since = base - 24 * hour,
    until = base + 12 * hour;
  const iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");
  const jobs = [];
  if (now < change)
    jobs.push({
      version: 1,
      url:
        root +
        "v1/port-calls?locode=FIHEL&etaFrom=" +
        iso(since) +
        "&etaTo=" +
        iso(Math.min(change, until)),
    });
  if (until > change)
    jobs.push({
      version: 2,
      url:
        root +
        "v2/visits?portOfCall=FIHEL&fromDateTime=" +
        iso(Math.max(change, since)) +
        "&toDateTime=" +
        iso(until),
    });
  return jobs;
}

export function parseVisits(payload, version, now) {
  const old = version === 1;
  const sourceTime = old ? stamp(payload?.dataUpdatedTime) : null;
  if (
    old &&
    (!sourceTime || sourceTime > now + minute || now - sourceTime > 30 * minute)
  )
    throw Error("Portnet feed out of date");
  const rows = old ? payload?.portCalls : payload;
  if (!Array.isArray(rows) || rows.length > 600)
    throw Error("Invalid port feed");
  const calls = [];
  for (const raw of rows) {
    if (!raw || (old ? raw.portToVisit : raw.portOfCall) !== "FIHEL") continue;
    if (
      !old &&
      !["Expected to Arrive", "Arrived", "Departed"].includes(raw.status)
    )
      continue;
    const name = text(raw.vesselName);
    if (!name) continue;
    const mmsi = id(raw.mmsi, 9),
      imo = id(old ? raw.imoLloyds : raw.vesselId, 7);
    const from =
      text(raw.previousPortName) ||
      ports.get(raw.prevPort) ||
      text(raw.prevPort ?? raw.previousPortOfCall);
    const to =
      text(raw.nextPortName) ||
      ports.get(raw.nextPort) ||
      text(raw.nextPort ?? raw.nextPortOfCall);
    if (old && !Array.isArray(raw.portAreaDetails)) continue;
    for (const area of old ? raw.portAreaDetails : [raw]) {
      if (!area) continue;
      const eta = stamp(area.eta),
        ata = stamp(area.ata),
        etd = stamp(area.etd),
        atd = stamp(area.atd);
      if (
        !eta ||
        (old && eta >= change) ||
        (!old && eta < change && now < change)
      )
        continue;
      if (ata > now + minute || atd > now + minute || (atd && ata && atd < ata))
        continue;
      const berth = text(area.berthCode).split("-").pop();
      const port = text(area.portAreaName);
      calls.push({
        name,
        mmsi,
        imo,
        from,
        to,
        port,
        berth,
        quay: locateBerth(area, old),
        eta,
        ata,
        etd,
        atd,
        status: raw.status,
      });
    }
  }
  return { sourceTime, calls };
}

// An estimate that passes its announced time does not become an event.
export function timeline(calls, now) {
  const events = [],
    seen = new Set();
  for (const call of calls) {
    for (const arrival of [true, false]) {
      const actual = arrival ? call.ata : call.atd;
      if (
        !actual &&
        (call.atd ||
          call.status === "Departed" ||
          (arrival && call.status === "Arrived"))
      )
        continue;
      const time = actual ?? (arrival ? call.eta : call.etd);
      if (
        !time ||
        (actual && time > now) ||
        time < now - (actual ? 90 : 15) * minute ||
        time > now + 6 * hour
      )
        continue;
      if (!arrival && !actual && time < (call.ata ?? call.eta)) continue;
      const key = [call.imo ?? call.mmsi ?? call.name, arrival, time].join("/");
      if (seen.has(key)) continue;
      seen.add(key);
      events.push({ call, time, arrival, actual: !!actual });
    }
  }
  return events.sort((a, b) => a.time - b.time);
}

// A match means the same ship is visible now, never that a berth or
// scheduled movement is confirmed. Never link by spelling or proximity.
export function matchesAIS(call, track, now) {
  return (
    !!call.mmsi &&
    track?.fix?.mmsi === call.mmsi &&
    freshAIS(track.fix, now / 1000) &&
    (!call.imo || !track.meta?.imo || call.imo === track.meta.imo)
  );
}
export function modelFor(call, models, now) {
  return models.find((t) => t.visible && matchesAIS(call, t, now));
}

export function boardReader(request = fetch, clock = Date.now) {
  let next = 0,
    cache;
  return async (signal) => {
    const now = clock();
    if (now < next) return cache;
    next = now + 120000;
    const calls = [];
    let sourceTime = null;
    try {
      for (const { version, url } of requests(now)) {
        const r = await request(url, {
          cache: "no-store",
          signal: AbortSignal.any([signal, AbortSignal.timeout(10500)]),
          headers: { "Digitraffic-User": "jussisaurio/hsl-3d" },
          credentials: "omit",
          referrerPolicy: "no-referrer",
          redirect: "error",
        });
        if (r.status === 429) {
          const retry = r.headers.get("Retry-After");
          next = Math.max(
            next,
            Number.isFinite(+retry)
              ? now + Number(retry) * 1000
              : Date.parse(retry) || 0,
          );
        }
        if (!r.ok || Number(r.headers.get("age")) > 300)
          throw Error("Port calls unavailable");
        const result = parseVisits(await r.json(), version, now);
        signal.throwIfAborted();
        sourceTime = result.sourceTime ?? sourceTime;
        calls.push(...result.calls);
      }
      cache = { calls, checked: clock(), sourceTime };
      return cache;
    } catch (error) {
      if (signal.aborted) next = Math.min(next, clock() + 5000);
      throw error;
    }
  };
}
export const readBoard = boardReader(
  (url, options) => fetch(url, options),
  () => Date.now(),
);
export function freshBoard(board, now) {
  return (
    !!board &&
    now >= board.checked &&
    now - board.checked < 5 * minute &&
    (board.sourceTime == null ||
      (board.sourceTime <= now + minute &&
        now - board.sourceTime <= 30 * minute))
  );
}
