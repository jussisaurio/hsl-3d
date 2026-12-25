import { central } from "./domain/rail-network.js";
import { departures, formation, validId } from "./rail-data.js";
const base = "https://rata.digitraffic.fi/api/v1/";
const station =
  "live-trains/station/" + central.code + "?arrived_trains=0&arriving_trains=0&departed_trains=0&departing_trains=16&include_nonstopping=false&train_categories=Commuter,Long-distance";
export const refreshMs = 35000;
export const expireMs = 90000;
// Only compare consecutive, fresh boards. A ring train can have
// two visits to the same station on completely different tracks.
function compareTrack(current, previous) {
  if (current.track && previous?.track) {
    if (current.track !== previous.track) current.was = previous.track;
    else if (previous.was) current.was = previous.was;
  }
}
function compareTracks(rows, before) {
  for (const row of rows) {
    const old = before.find(
      (r) => r.key === row.key && r.scheduled === row.scheduled,
    );
    if (!old) continue;
    compareTrack(row, old);
    const visits = new Map(
      old.arrivals.map((c) => [c.code + "/" + c.scheduled, c]),
    );
    for (const call of row.arrivals) {
      if (call.scheduled !== null)
        compareTrack(call, visits.get(call.code + "/" + call.scheduled));
    }
  }
}
export function createRailFeed(request = fetch, now = Date.now) {
  let snapshot,
    stationAfter = 0,
    stockAfter = 0,
    limitedUntil = 0;
  const trains = new Map();
  function wait(until) {
    const delay = Math.max(until, limitedUntil) - now();
    if (delay > 0) throw Object.assign(Error("Please wait"), { retry: delay });
  }
  async function get(path, signal) {
    const ctrl = new AbortController();
    const abort = () => ctrl.abort();
    signal?.throwIfAborted();
    signal?.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(abort, 10000);
    try {
      const response = await request(base + path, {
        headers: { "Digitraffic-User": "jussisaurio/hsl-3d" },
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        signal: ctrl.signal,
      });
      if (response.status === 429) {
        const retry = Number(response.headers.get("retry-after"));
        limitedUntil =
          now() + Math.max(Number.isFinite(retry) ? retry : 0, 60) * 1000;
        wait(limitedUntil);
      }
      if (response.status === 404 && path !== station) return null;
      if (!response.ok) throw Error("Rail data unavailable");
      const result = await response.json();
      ctrl.signal.throwIfAborted();
      return result;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }
  return {
    async board(signal) {
      if (snapshot && now() - snapshot.received < refreshMs) return snapshot;
      wait(stationAfter);
      stationAfter = now() + 5000;
      try {
        const rows = departures(await get(station, signal), now());
        if (snapshot && now() - snapshot.received < expireMs)
          compareTracks(rows, snapshot.rows);
        snapshot = { rows, received: now() };
        stationAfter = now() + refreshMs;
        return snapshot;
      } catch (error) {
        if (!signal?.aborted) stationAfter = now() + refreshMs;
        throw error;
      }
    },
    async composition(row, signal) {
      if (row.cancelled || !validId(row.date, row.number)) return;
      const path = "compositions/" + row.date + "/" + row.number;
      const cached = trains.get(path);
      if (cached?.scheduled === row.scheduled && cached.until > now())
        return cached.result;
      wait(stockAfter);
      stockAfter = now() + 3000;
      const result = formation(await get(path, signal), row);
      if (trains.size >= 24) trains.delete(trains.keys().next().value);
      trains.set(path, {
        result,
        scheduled: row.scheduled,
        until: now() + 180000,
      });
      return result;
    },
  };
}
// The board on the screen and the one in the hall ask only once.
export const railFeed = createRailFeed();
