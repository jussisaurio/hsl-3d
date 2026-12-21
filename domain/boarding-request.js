import { serviceOffer, resolveOffer } from "./service.js";

// A remote ride can join a moving vehicle. An on-foot transfer also
// continues the player's line pass, but still needs a reachable stop.
const actions = new Map([
  ["direct", {}],
  ["hop", { pass: true }],
  ["intro", { pass: true, visit: true }],
  ["walk", { onFoot: true }],
  ["transfer", { onFoot: true, pass: true }],
]);

export function requestBoarding(service, online, origin, now, station) {
  const action = actions.get(origin);
  if (!action) throw Error("Unknown boarding origin");
  if (action.onFoot && !station) throw Error("Street boarding requires a stop");
  return {
    ...serviceOffer(service, online),
    station: action.onFoot ? station : undefined,
    ...action,
    deadline: now + 2000,
  };
}

// Only detail readiness can time out. Service, signal and street access
// must still be valid on the frame that takes ownership of the camera.
export function boardingVehicle(request, sample, reachable) {
  const vehicle = resolveOffer(request, sample);
  if (!vehicle) return;
  if (request.onFoot && reachable(vehicle, sample)?.station !== request.station)
    return;
  return vehicle;
}

export function resolveBoarding(request, sample, now, ready, reachable) {
  const vehicle = boardingVehicle(request, sample, reachable);
  if (!vehicle) return { state: "cancel" };
  if (now < request.deadline && !ready(vehicle)) return { state: "waiting" };
  return {
    state: "commit",
    vehicle,
    pass: !!request.pass,
    visit: !!request.visit,
    onFoot: !!request.onFoot,
  };
}
