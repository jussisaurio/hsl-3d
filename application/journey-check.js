import { boardLifetime, freshBoardTime } from "../domain/departure-board.js";
import { departureCheck, revisedTransfer } from "../domain/journey.js";

// Each check owns one leg. A retry can only replace an observation with
// a valid, at least as recent one. Closing the dialog cancels the request
// but keeps the last board reading until its original expiry.
export function createJourneyCheck({
  leg,
  change,
  request,
  paint,
  upgrade,
  now = Date.now,
}) {
  let pending, reading, status;
  function expire(time) {
    if (!reading || freshBoardTime(reading.time, time)) return false;
    reading = undefined;
    status = "expired";
    return true;
  }
  function publish() {
    paint({
      reading,
      pending: !!pending,
      status,
      transfer: revisedTransfer(change, reading),
    });
  }
  async function check() {
    if (pending) return false;
    const controller = (pending = new AbortController());
    expire(now());
    status = undefined;
    publish();
    let board, failure;
    try {
      board = await request(controller.signal);
    } catch (error) {
      failure = error;
    }
    if (pending !== controller) return false;
    pending = undefined;
    if (failure?.minimum) {
      upgrade(failure.minimum);
      return false;
    }
    const time = now();
    expire(time);
    const result = departureCheck(leg, board, time);
    if (failure) status = failure.message === "429" ? "limited" : "failed";
    else if (result.state === "unavailable") status = "unavailable";
    else if (reading && result.time < reading.time) status = "older";
    else {
      reading = result;
      status = undefined;
    }
    publish();
    return true;
  }
  return {
    check,
    pause() {
      if (!pending) return;
      const controller = pending;
      pending = undefined;
      controller.abort();
      expire(now());
      publish();
    },
    tick(time) {
      if (expire(time)) publish();
      return reading ? reading.time + boardLifetime : Infinity;
    },
    line: leg.route?.shortName || leg.mode,
    get missed() {
      return revisedTransfer(change, reading)?.margin < 0;
    },
    get current() {
      return reading;
    },
  };
}

// A response from a later leg cannot clear a warning on an earlier one.
// Evaluate all legs against the same instant, in itinerary order.
export function journeyProgress({ start, board, checks, first }, now) {
  let next = Infinity;
  for (const check of checks) next = Math.min(next, check.tick(now));
  const departure =
    first?.current?.state === "estimated" ? first.current.departure : board;
  if (start > now) next = Math.min(next, start);
  if (departure > now) next = Math.min(next, departure);
  const cancelled = checks.find(
    (check) => check.current?.state === "cancelled",
  );
  const missed = checks.find((check) => check.missed);
  const message = cancelled
    ? cancelled.line + " cancelled"
    : missed
      ? "Transfer to " + missed.line + " no longer fits the plan"
      : now >= departure
        ? "Boarding time passed"
        : now >= start
          ? "Start time passed"
          : "";
  return { message, next };
}
