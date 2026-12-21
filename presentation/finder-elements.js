import { supportsRide } from "../domain/fleet-assets.js";
import { serviceOffer, resolveOffer, matchesOffer } from "../domain/service.js";
import { sightings } from "../stop-search.js";

export function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

// The same service can appear in both search results and a stop watch.
// Each rendered action owns its offer until its row is retired.
export function createServiceRows({
  state,
  colors,
  board,
  followService,
  hide,
  stale,
}) {
  const offers = new WeakMap();
  function create(v, online, { stop, refresh, watched, destination } = {}) {
    const row = element("div");
    row.className = "service-row";
    const offer = serviceOffer(v, online);
    const { id, mode, line, to } = offer.service;
    const label = element("span", to || mode);
    const followButton = element("button"),
      number = element("b", line);
    offers.set(followButton, offer);
    followButton.dataset.mode = mode;
    followButton.dataset.vehicle = id;
    number.style.color = colors[mode];
    followButton.append(number, label);
    const description =
      mode + " " + line + " to " + (to || mode) + " · Vehicle " + id;
    if (stop) {
      followButton.append(element("em"));
      followButton.title = "Follow " + line + " " + (to || mode);
    } else {
      followButton.setAttribute("aria-label", "Follow " + description);
      label.append(
        element("small", mode[0].toUpperCase() + mode.slice(1) + " · " + id),
      );
    }
    function open(ride) {
      if (!row.isConnected) return;
      const snapshot = state();
      const latest = resolveOffer(offer, snapshot);
      if (
        !latest ||
        (stop &&
          !sightings(stop, snapshot, watched, destination).some(
            (row) => row.v === latest,
          ))
      ) {
        if (stop) return refresh();
        return stale();
      }
      hide();
      if (ride) board(latest);
      else followService(latest);
    }
    followButton.onclick = () => open(false);
    row.append(followButton);
    if (supportsRide(mode)) {
      const ride = element("button", "Ride");
      ride.className = "ride-direct";
      ride.setAttribute("aria-label", "Ride " + description);
      ride.title = stop ? "Passenger seat" : "Passenger seat · Shift + Enter";
      ride.onclick = () => open(true);
      row.append(ride);
    }
    return row;
  }
  return {
    create,
    matches(button, vehicle, online) {
      return matchesOffer(offers.get(button), vehicle, online);
    },
  };
}
