// Feed poses are mutable and fleet numbers can be reused between trips.
export function serviceIdentity({ id, line, mode, to }) {
  return { id, line, mode, to };
}

export function sameService(a, b) {
  return a.id === b.id && a.line === b.line && a.mode === b.mode && a.to === b.to;
}

export function requestBoarding(service, online, hopping, now) {
  return { service: serviceIdentity(service), online, hopping, deadline: now + 2000 };
}

// Only detail readiness can time out. Service identity must still match.
export function resolveBoarding(request, sample, now, ready) {
  if (sample.online !== request.online) return { state: "cancel" };
  const vehicle = sample.vehicles.find(v => sameService(v, request.service));
  if (!vehicle) return { state: "cancel" };
  if (now < request.deadline && !ready(vehicle)) return { state: "waiting" };
  return { state: "commit", vehicle, hopping: request.hopping };
}
