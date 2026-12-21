import { sameService } from "../domain/service.js";
import { initialRideView } from "./ride-view.js";

// URL rides wait for the recording. The introductory tram seeks on the
// next frame. Both must still own navigation when the fleet is sampled.
export function createRideEntry(navigation, seek, link) {
  let request = link && { kind: "link", revision: navigation.revision() };

  function loaded(service) {
    if (request?.kind !== "link") return;
    request.ready = true;
    request.service = service;
  }

  function introduce() {
    request = { kind: "intro", revision: navigation.revision() };
  }

  function current() {
    if (request && request.revision !== navigation.revision())
      request = undefined;
    return request;
  }

  // Feed.read treats undefined as automatic, false as recorded and true
  // as live. Resolve ownership once before any pose is sampled.
  function source(now, session, boarding) {
    if (!current()) return boarding.online ?? session.rideSource;
    if (request.kind === "link") return false;
    if (!session.selected && !boarding.pending && !session.steering) {
      request.service = seek(now);
      if (request.service) {
        request.ready = true;
        return false;
      }
    }
    request = undefined;
    return boarding.online ?? session.rideSource;
  }

  function resolve(feed) {
    if (!current()?.ready) return;
    const { kind, service } = request;
    request = undefined;
    const crossing = kind === "link" && link.crossing;
    const vehicle =
      service && !feed.online
        ? feed.vehicles.find((v) =>
            crossing
              ? v.id === service.id && v.mode === service.mode
              : sameService(v, service),
          )
        : undefined;
    if (kind === "intro") return vehicle && { kind, vehicle };
    return {
      kind,
      vehicle,
      update: link.update,
      view: vehicle && initialRideView(vehicle.mode, link.view, crossing),
    };
  }

  return {
    loaded,
    introduce,
    source,
    resolve,
    get pending() {
      return !!current();
    },
  };
}
