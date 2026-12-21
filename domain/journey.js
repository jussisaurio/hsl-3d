import { currentBoard, matchVisit } from "./departure-board.js";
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

// A planner stop link and an explicit board check must refer to the
// same scheduled visit even after an estimate has changed.
export function boardingVisit(leg) {
  const scheduledAt = Date.parse(leg.start.scheduledTime) / 1000;
  if (!Number.isFinite(scheduledAt)) return;
  return {
    scheduledAt,
    tripId: leg.trip?.gtfsId,
    line: String(leg.route?.shortName ?? ""),
    to: leg.headsign || "",
  };
}

export const tightTransfer = 120000;
export function revisedTransfer(change, reading) {
  if (change && reading?.state === "estimated")
    return { ...change, margin: change.margin + reading.delta };
}

// A GTFS trip can recur on successive service days, or visit a pole twice.
// Only the scheduled instant at the requested pole identifies this visit.
export function departureCheck(leg, board, now) {
  const visit = boardingVisit(leg);
  if (!visit?.tripId || !currentBoard(board, leg.from.stop?.code, now))
    return { state: "unavailable" };
  const match = matchVisit(board.rows, visit);
  const time = board.time;
  if (match.state === "absent") return { state: "absent", time };
  if (match.state !== "found") return { state: "unavailable" };
  const row = match.row;
  if (row.cancelled === true) return { state: "cancelled", time };
  if (row.live !== true)
    return { state: "scheduled", time, departure: visit.scheduledAt * 1000 };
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

// Compile the whole response before mounting any departure checks or
// advisory subscriptions. A missing line number does not imply walking.
export function itinerary({ legs, duration }) {
  if (!Array.isArray(legs) || !Number.isFinite(duration) || duration < 0)
    throw Error("Invalid itinerary");
  if (!legs.length) return null;
  const changes = transfers(legs);
  const steps = legs.map((leg, index) => {
    const walk = leg.mode === "WALK";
    const start = at(leg.start),
      end = at(leg.end);
    if (
      !leg.mode ||
      !leg.from ||
      !leg.to ||
      !Number.isFinite(start) ||
      !Number.isFinite(end) ||
      (walk && !Number.isFinite(leg.distance))
    )
      throw Error("Invalid journey leg");
    return {
      leg,
      start,
      end,
      walk,
      line: walk ? null : leg.route?.shortName || leg.mode,
      change: changes[index],
    };
  });
  const rides = steps.filter((step) => !step.walk);
  return {
    duration,
    steps,
    start: steps[0].start,
    end: steps.at(-1).end,
    firstRide: rides[0],
    lines: rides.map((step) => step.line),
  };
}
