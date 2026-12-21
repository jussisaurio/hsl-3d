import {
  boardLifetime,
  currentBoard,
  headway,
} from "../domain/departure-board.js";
import { gtfsRoute, gtfsStop } from "../domain/gtfs.js";
import { displayedReport } from "../domain/report-window.js";
import { sameService, serviceIdentity } from "../domain/service.js";

// This is an explicit one-shot reading, never a subscription. Snapshot the
// mutable pose and bind it to the route and pole from that exact report.
export function headwayTarget(vehicle, stream) {
  const point = vehicle && displayedReport(vehicle, stream);
  if (!gtfsStop(point?.nextStop)) return;
  return {
    ...serviceIdentity(vehicle),
    routeId: gtfsRoute(point.routeId),
    stop: point.nextStop,
  };
}
function sameTarget(a, b) {
  return (
    a === b ||
    !!(
      a &&
      b &&
      sameService(a, b) &&
      a.stop === b.stop &&
      a.routeId === b.routeId
    )
  );
}

const cooldown = 5000;
const feedbackLifetime = 20000;
export function createHeadwayCheck({
  request,
  resolve,
  paint,
  now = Date.now,
}) {
  let target,
    pending,
    reading,
    feedback,
    retryAt = 0;

  function clear() {
    const job = pending;
    pending = target = reading = feedback = undefined;
    job?.abort();
  }
  function show(time) {
    if (
      reading &&
      (time >= reading.until || !currentBoard(reading.data, undefined, time))
    )
      reading = undefined;
    if (feedback && time >= feedback.until) feedback = undefined;
    if (retryAt > time + cooldown) retryAt = 0;
    paint({
      stop: target?.stop,
      enabled: !!target && !pending && time >= retryAt,
      pending: !!pending,
      reading,
      status: feedback?.status,
    });
  }
  function sync(next) {
    if (!sameTarget(target, next)) {
      clear();
      target = next;
    }
    show(now());
  }

  async function check() {
    const latest = resolve();
    // A click belongs to the displayed stop, even if the feed advanced
    // between the last UI refresh and the input event.
    if (!sameTarget(target, latest)) return sync(latest);
    const time = now();
    if (!target || pending || (retryAt > time && retryAt <= time + cooldown))
      return;
    const job = (pending = new AbortController());
    retryAt = time + cooldown;
    feedback = undefined;
    show(time);
    let data, failure;
    try {
      data = await request(target.stop, job.signal);
    } catch (error) {
      failure = error?.minimum
        ? "update"
        : error?.message === "429"
          ? "limited"
          : "failed";
    }
    if (pending !== job) return;
    pending = undefined;
    const current = resolve();
    if (!sameTarget(current, target)) return sync(current);
    const received = now();
    if (!currentBoard(data, undefined, received)) failure ??= "failed";
    else if (
      reading &&
      currentBoard(reading.data, undefined, received) &&
      data.time < reading.data.time
    )
      failure = "older";
    if (failure)
      feedback = { status: failure, until: received + feedbackLifetime };
    else {
      const result = headway(data, target, received);
      const until = Math.min(
        data.time + boardLifetime,
        result ? result.from * 1000 + 1 : received + 30000,
      );
      reading = { data, result, until };
    }
    show(received);
  }
  return { check, sync, clear };
}
