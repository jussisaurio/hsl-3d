import { pickRide } from "../domain/ride-candidates.js";
import {
  boardingVehicle,
  requestBoarding,
  resolveBoarding,
} from "../domain/boarding-request.js";

// Commands only capture identity and pin the feed source. A single sample
// resolves both warm and cold rides, before Session samples the selection.
export function createBoarding({ ready, reachable, prepare, enter, supersede }) {
  let request, release;

  function cancel() {
    const dispose = release;
    request = release = undefined;
    dispose?.();
  }

  function begin(service, feed, origin, now, station) {
    const next = requestBoarding(service, feed.online, origin, now, station);
    // Validate before touching navigation, the existing lease or cabin assets.
    const vehicle = boardingVehicle(next, feed, reachable);
    if (!vehicle) return false;
    cancel();
    supersede?.();
    if (!ready(vehicle)) release = prepare(vehicle);
    request = next;
    return true;
  }

  function surprise(feed, current, now) {
    // The full city index includes distant rides outside the idle draw list.
    const vehicle = pickRide(feed.vehicles, Math.floor(feed.time), current);
    return !!vehicle && begin(vehicle, feed, "direct", now);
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
    surprise,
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
