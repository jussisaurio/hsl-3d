import { sameService, serviceIdentity, currentReport } from "./service.js";

// A remote ride can join a moving vehicle. An on-foot transfer also
// continues the player's line pass, but still needs a reachable stop.
const actions = new Map([
  ["direct", {}],
  ["hop", { pass: true }],
  ["walk", { onFoot: true }],
  ["transfer", { onFoot: true, pass: true }],
]);

export function requestBoarding(service, online, origin, now) {
  const action = actions.get(origin);
  if (!action) throw Error("Unknown boarding origin");
  return {
    service: serviceIdentity(service),
    online,
    ...action,
    deadline: now + 2000,
  };
}

// Only detail readiness can time out. Service, signal and street access
// must still be valid on the frame that takes ownership of the camera.
export function resolveBoarding(request, sample, now, ready, reachable) {
  if (sample.online !== request.online) return { state: "cancel" };
  const vehicle = sample.vehicles.find((v) => sameService(v, request.service));
  if (!currentReport(sample, vehicle)) return { state: "cancel" };
  if (request.onFoot && !reachable(vehicle, sample)) return { state: "cancel" };
  if (now < request.deadline && !ready(vehicle)) return { state: "waiting" };
  return {
    state: "commit",
    vehicle,
    pass: !!request.pass,
    onFoot: !!request.onFoot,
  };
}
