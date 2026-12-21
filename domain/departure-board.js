import { terminus } from "./gtfs.js";
// The board timestamp is in milliseconds. GTFS visit times are Unix
// seconds. A trip can revisit a pole and can run on multiple service days.
export const boardLifetime = 90000;
const futureTolerance = 10000;
export function freshBoardTime(time, now) {
  return (
    Number.isFinite(time) &&
    time <= now + futureTolerance &&
    now < time + boardLifetime
  );
}
export function currentBoard(board, code, now) {
  return (
    Array.isArray(board?.rows) &&
    freshBoardTime(board.time, now) &&
    (!code || code === board.code)
  );
}

export const scheduledTime = (row) => row.scheduledAt ?? row.at;

export function visitKey(row) {
  if (row.tripId && Number.isFinite(row.scheduledAt))
    return JSON.stringify([row.tripId, row.scheduledAt]);
  return JSON.stringify([
    String(row.line),
    row.to || "",
    row.tripId,
    scheduledTime(row),
  ]);
}

// An estimate can move on every poll. Never substitute it for the
// scheduled time of an identified trip in a planner check.
export function matchVisit(rows, target) {
  let match;
  for (const row of rows) {
    if (!row) continue;
    if (target.tripId) {
      if (
        row.tripId !== target.tripId ||
        row.scheduledAt !== target.scheduledAt
      )
        continue;
    } else if (
      String(row.line) !== target.line ||
      (target.to && row.to !== target.to) ||
      scheduledTime(row) !== target.scheduledAt
    )
      continue;
    if (match) return { state: "conflict" };
    match = row;
  }
  return match ? { state: "found", row: match } : { state: "absent" };
}

export function departureSelection(row) {
  return {
    line: String(row.line),
    to: row.to || "",
    tripId: row.tripId,
    scheduledAt: scheduledTime(row),
  };
}

// A delayed earlier service is not the next scheduled departure. A
// circular service can return to this pole with the same trip identifier.
export function laterDeparture(
  rows,
  selected,
  direction = (name) => name || "",
) {
  return rows.find(
    (row) =>
      !row.cancelled &&
      String(row.line) === String(selected.line) &&
      direction(row.to) === direction(selected.to) &&
      scheduledTime(row) > scheduledTime(selected),
  );
}

export function boardSelection({ rows, conflicts }, selected, planned) {
  if (!selected) return { shown: rows.slice(0, 3) };
  const match = matchVisit(rows, selected);
  if (
    match.state === "conflict" ||
    matchVisit(conflicts, selected).state !== "absent"
  )
    return { shown: [], conflict: true };
  const exact = match.row;
  const shown = exact ? [exact] : [];
  if (planned || (exact && !exact.cancelled)) return { shown };
  const later = laterDeparture(rows, selected);
  if (later) shown.push(later);
  return { shown, later, missing: !exact };
}

// All displays consume the same rows. Suppress conflicting visits before
// trimming the board or expiring an individual estimate.
export function departureFrame(board, now, format) {
  let redrawAt = board.time + boardLifetime;
  const rows = [],
    conflicts = [];
  for (const r of board.rows) {
    if (!r || !Number.isFinite(r.at)) continue;
    if (conflictingVisit(board.rows, r)) {
      conflicts.push(r);
      continue;
    }
    const ms = r.at * 1000;
    if (ms + 15000 < now) continue;
    redrawAt = Math.min(redrawAt, ms + 15001);
    const minutes = Math.max(0, Math.ceil((ms - now) / 60000));
    if (r.live && !r.cancelled && minutes)
      redrawAt = Math.min(redrawAt, ms - (minutes - 1) * 60000);
    rows.push({
      ...r,
      minutes,
      cancelledAt: r.cancelled ? format(scheduledTime(r) * 1000) : undefined,
      when: r.cancelled ? "Cancelled" : r.live ? minutes + " min" : format(ms),
    });
  }
  const departures = rows
    .filter((row) => !row.cancelled && row.line)
    .slice(0, 2);
  const led = departures.map(
    (row) => row.line + " " + (row.live ? row.minutes + " MIN" : row.when),
  );
  return {
    rows,
    conflicts,
    redrawAt,
    led,
    next: departures[0],
    time: board.time,
  };
}

function conflictingVisit(rows, row) {
  return (
    row.tripId &&
    Number.isFinite(row.scheduledAt) &&
    matchVisit(rows, row).state === "conflict"
  );
}

// Do not skip a disputed visit and report the resulting longer interval.
// A line can have multiple routes serving the same destination.
export function headway(data, vehicle, now) {
  if (!currentBoard(data, undefined, now)) return;
  const target = terminus(vehicle.to);
  if (!target) return;
  const rows = [];
  for (const row of data.rows) {
    if (
      !row ||
      row.cancelled ||
      !Number.isFinite(row.at) ||
      row.at * 1000 < now ||
      String(row.line) !== String(vehicle.line) ||
      (vehicle.routeId && row.routeId !== vehicle.routeId) ||
      terminus(row.to) !== target
    )
      continue;
    rows.push(row);
  }
  rows.sort((a, b) => a.at - b.at);
  const [a, b] = rows;
  if (
    !b ||
    conflictingVisit(data.rows, a) ||
    conflictingVisit(data.rows, b) ||
    (a.routeId && b.routeId && a.routeId !== b.routeId) ||
    (a.tripId && a.tripId === b.tripId)
  )
    return;
  return {
    seconds: b.at - a.at,
    from: a.at,
    to: b.at,
    source:
      a.live && b.live
        ? "Predicted"
        : a.live || b.live
          ? "Mixed estimate & timetable"
          : "Scheduled",
  };
}
