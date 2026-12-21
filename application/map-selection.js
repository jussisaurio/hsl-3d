import { matchesOffer, resolveOffer } from "../domain/service.js";

// Capture one press, not a reference to a reusable hit box. A cancelled
// action must not fall through to the empty-map gesture and clear a ride.
export function createMapSelection({ session, navigation, feed }) {
  function capture(target) {
    return {
      target,
      revision: navigation.revision(),
      selection: session.selection,
    };
  }
  function resolve(press) {
    if (
      !press ||
      session.chasing ||
      press.revision !== navigation.revision() ||
      press.selection !== session.selection
    )
      return;
    const { target } = press;
    if (!target) return { kind: "background" };
    switch (target.kind) {
      case "pole":
        return target;
      case "vehicle": {
        const vehicle = resolveOffer(target.offer, feed());
        return vehicle ? { kind: "vehicle", vehicle } : { kind: "unavailable" };
      }
      case "route-stop": {
        // The finder validates again after each of its lazy loads. A
        // second selection of the same fleet number is a separate visit.
        const current = () =>
          press.selection === session.selection &&
          !!session.observed &&
          matchesOffer(target.offer, session.observed, session.online);
        if (current()) return { ...target, current };
      }
    }
  }
  return { capture, resolve };
}
