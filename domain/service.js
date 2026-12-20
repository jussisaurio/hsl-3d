import { throughCall } from "./rail-network.js";
// Feed poses are mutable and fleet numbers can be reused between trips.
export function serviceIdentity({ id, line, mode, to }) {
  return { id, line, mode, to };
}

export function sameService(a, b) {
  return (
    a.id === b.id && a.line === b.line && a.mode === b.mode && a.to === b.to
  );
}

// Within one vehicle stream, a double-ended ferry reverses its destination
// at the quay. It is still the same crossing service on the same hull.
export function continuesService(mode, previous, next) {
  return (
    previous.line === next.line &&
    (mode === "ferry" ||
      previous.to === next.to ||
      (mode === "train" && throughCall(previous, next)))
  );
}
