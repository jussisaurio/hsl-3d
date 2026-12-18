export const at = (point) =>
  Date.parse(point.estimated?.time || point.scheduledTime);

// Return the time left after all intervening walks, not just the gap
// between the last vehicle and the next. Keep signed milliseconds so
// rounding never turns a missed connection into a possible one.
export function transfers(legs) {
  let arrival,
    walking = 0;
  return legs.map((leg) => {
    if (leg.mode === "WALK") {
      walking += Math.max(0, at(leg.end) - at(leg.start));
      return null;
    }
    const margin = at(leg.start) - arrival - walking;
    const result = Number.isFinite(margin) ? { margin, walking } : null;
    arrival = at(leg.end);
    walking = 0;
    return result;
  });
}

export function transferLabel({ margin, walking }) {
  const suffix = walking ? " after walking" : "";
  if (margin < 0) return "Transfer no longer fits" + suffix;
  if (!margin) return "No spare time" + suffix;
  const minutes = Math.floor(margin / 60000);
  return (minutes ? minutes + " min" : "Under 1 min") + " to spare" + suffix;
}

// A GTFS trip can recur on successive service days, or visit a pole twice.
// Only the scheduled instant at the requested pole identifies this visit.
export function departureCheck(leg, board, now) {
  const scheduled = Date.parse(leg.start.scheduledTime);
  const trip = leg.trip?.gtfsId;
  if (
    !trip ||
    !Number.isFinite(scheduled) ||
    !Array.isArray(board?.rows) ||
    !Number.isFinite(board.time) ||
    board.time > now + 10000 ||
    now >= board.time + 90000 ||
    (leg.from.stop?.code && leg.from.stop.code !== board.code)
  )
    return { state: "unavailable" };
  const rows = board.rows.filter(
    (row) => row?.tripId === trip && row.scheduledAt * 1000 === scheduled,
  );
  const time = board.time;
  if (!rows.length) return { state: "absent", time };
  if (rows.length !== 1) return { state: "unavailable" };
  const row = rows[0];
  if (row.cancelled === true) return { state: "cancelled", time };
  if (row.live !== true)
    return { state: "scheduled", time, departure: scheduled };
  if (!Number.isFinite(row.at)) return { state: "unavailable" };
  const departure = row.at * 1000;
  return {
    state: "estimated",
    time,
    departure,
    delta: departure - at(leg.start),
  };
}

export function changeLabel(delta) {
  if (!delta) return "Same as plan";
  const seconds = Math.round(Math.abs(delta) / 1000);
  const minutes = Math.floor(seconds / 60);
  const duration = [
    minutes && minutes + " min",
    seconds % 60 && (seconds % 60) + " s",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    (duration || "Under 1 s") +
    (delta > 0 ? " later" : " earlier") +
    " than plan"
  );
}
