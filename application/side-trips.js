import { serviceIdentity, resolveOffer } from "../domain/service.js";
import { supportsRide } from "../domain/fleet-assets.js";

// Capture printed facts at the command boundary. Live poses are mutable
// and may already describe a different service when the artwork loads.
function capture(request, observed, feed) {
  if (request.kind !== "ticket" || !observed) return request;
  const { speed, delay } = observed;
  return {
    ...request,
    ticket: {
      vehicle: { ...serviceIdentity(observed), speed, delay },
      online: feed.online,
      time: feed.time,
    },
  };
}

// One lazy panel per map. Opening a cached panel is still a new navigation
// intent, even on keyboard and deep-link paths with no pointer event.
export function createSideTrips({
  navigation,
  boarding,
  search,
  session,
  transit,
  trigger,
  load,
  adapters,
  dismissForeground,
  board,
  follow,
  failed,
}) {
  let panel, opening;
  function close() {
    if (navigation.pending && navigation.revision() === opening)
      navigation.cancel();
    panel?.close();
  }

  async function checkJourney(request) {
    const intent = navigation.revision();
    const finder = await search.load();
    if (!request.current() || intent !== navigation.revision()) return;
    return finder.checkJourney({ ...request, onInspect: close });
  }
  function ride(offer) {
    const vehicle = resolveOffer(offer, transit.serviceState());
    if (!vehicle) return false;
    if (supportsRide(vehicle.mode)) return board(vehicle);
    follow(vehicle);
    return true;
  }
  function open(request = { kind: "menu" }) {
    const snapshot = capture(request, session.observed, transit.current);
    boarding.cancel();
    dismissForeground();
    if (panel) navigation.cancel();
    if (panel?.active && request.kind !== "ticket") return close();
    search.finder?.clear();
    search.hide();
    if (panel) return panel.open(snapshot);
    return navigation.open(
      () => {
        opening = navigation.revision();
        return load();
      },
      ({ excursions }) => {
        panel = excursions({ ...adapters(), checkJourney, ride });
        panel.open(snapshot);
      },
      failed,
      trigger,
    );
  }
  return {
    open,
    close,
    get active() {
      return !!panel?.active;
    },
    get quiet() {
      return !!panel?.quiet;
    },
    get water() {
      return panel?.water;
    },
    frame(now) {
      if (panel?.active) panel.frame(now);
    },
  };
}
