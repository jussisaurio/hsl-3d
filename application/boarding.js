import {
  requestBoarding,
  resolveBoarding,
} from "../domain/boarding-request.js";

// Commands only capture identity and pin the feed source. A single sample
// resolves both warm and cold rides, before Session samples the selection.
export function createBoarding({ ready, reachable, prepare, enter }) {
  let request, release;

  function cancel() {
    const dispose = release;
    request = release = undefined;
    dispose?.();
  }

  function begin(vehicle, online, origin, now, station) {
    cancel();
    const next = requestBoarding(vehicle, online, origin, now, station);
    if (!ready(vehicle)) release = prepare(vehicle);
    request = next;
  }

  function sample(feed, now) {
    if (!request) return;
    const result = resolveBoarding(request, feed, now, ready, reachable);
    if (result.state === "waiting") return;
    cancel();
    if (result.state === "commit") enter(result.vehicle, result);
  }

  return {
    begin,
    cancel,
    sample,
    get pending() {
      return !!request;
    },
    get online() {
      return request?.online;
    },
  };
}
