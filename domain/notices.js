import { at as journeyTime } from "./journey.js";
import { gtfsStop } from "./stop-id.js";
// Match stop-specific advisories only at the corresponding visit. A
// boarding-pole closure 20 minutes after departure does not affect that leg.
export function legContexts(leg) {
  const transit = {
    from: journeyTime(leg.start),
    to: journeyTime(leg.end),
    stops: [],
    route: leg.route?.gtfsId,
    agency: leg.route?.agency?.gtfsId,
    pattern: leg.trip?.pattern?.code,
    trip: leg.trip?.gtfsId,
  };
  const contexts = [transit];
  for (const [stop, at] of [
    [leg.from.stop?.gtfsId, transit.from],
    [leg.to.stop?.gtfsId, transit.to],
  ])
    if (stop) contexts.push({ ...transit, stops: [stop], from: at, to: at });
  return contexts;
}
export function boardContexts(id, rows, now) {
  const ref = gtfsStop(id);
  if (!ref) return [];
  const stops = [ref];
  const general = { stops, from: now, to: now, current: true };
  return [
    general,
    ...rows.map((row) => ({
      stops,
      route: row.routeId,
      agency: row.agencyId,
      pattern: row.pattern,
      trip: row.tripId,
      from: row.at * 1000,
      to: row.at * 1000,
    })),
  ];
}
function matches(s, c) {
  if (s.stop && !c.stops.includes(s.stop)) return false;
  for (const key of ["agency", "route", "trip", "pattern"])
    if (s[key] && s[key] !== c[key]) return false;
  return !!(s.stop || s.agency || s.route || s.trip || s.pattern);
}
// Match all constraints of a compound selector against the SAME service.
// Treat intervals as [from,to). A stop or route warning is advisory, never
// a statement that a specific vehicle has been canceled or is detouring.
export function applicable(rows, now, contexts = null) {
  const found = [];
  for (const row of rows) {
    let period;
    for (const p of row.periods) {
      const start = p.from ?? -Infinity,
        end = p.to ?? Infinity;
      if (end <= now) continue;
      if (
        contexts &&
        !contexts.some(
          (c) =>
            c.to >= Math.max(now, start) &&
            c.from < end &&
            row.scopes.some((s) => matches(s, c)),
        )
      )
        continue;
      if (!period || start < (period.from ?? -Infinity)) period = p;
    }
    if (period) found.push({ row, period, upcoming: period.from > now });
  }
  const rank = { SEVERE: 0, WARNING: 1, INFO: 2 };
  return found.sort(
    (a, b) =>
      a.upcoming - b.upcoming ||
      (a.upcoming ? a.period.from - b.period.from : 0) ||
      (rank[a.row.severity] ?? 3) - (rank[b.row.severity] ?? 3) ||
      a.row.title.localeCompare(b.row.title),
  );
}

export const noticeLifetime = 120000;
export function freshNotices(data, now) {
  return (
    Number.isFinite(data?.time) &&
    data.time <= now + 10000 &&
    now < data.time + noticeLifetime
  );
}

// Validate the complete translated snapshot before it reaches any viewer.
// An invalid period would otherwise stop the shared wake-up timer.
export function validNotices(data, now) {
  return (
    freshNotices(data, now) &&
    Array.isArray(data.rows) &&
    data.rows.every(
      (row) =>
        row?.id &&
        typeof row.title === "string" &&
        (row.effect == null || typeof row.effect === "string") &&
        Array.isArray(row.lines) &&
        Array.isArray(row.codes) &&
        Array.isArray(row.scopes) &&
        row.scopes.every((scope) => scope && typeof scope === "object") &&
        Array.isArray(row.periods) &&
        row.periods.length > 0 &&
        row.periods.every(
          (p) =>
            p &&
            (p.from == null || Number.isFinite(p.from)) &&
            (p.to == null || Number.isFinite(p.to)) &&
            (p.from == null || p.to == null || p.from < p.to),
        ),
    )
  );
}

export function nextNoticeChange(data, now) {
  let wake = data.time + noticeLifetime;
  for (const row of data.rows)
    for (const p of row.periods) {
      if (p.from > now) wake = Math.min(wake, p.from);
      if (p.to > now) wake = Math.min(wake, p.to);
    }
  return wake;
}
