import {
  vehicleProfiles,
  vehicleFamilies,
  interiorReady,
} from "../domain/fleet-assets.js";
import { cabinRange } from "../domain/fleet-detail.js";

// A requested seat survives streaming. The active mount may temporarily
// be outside, where projection and clearance must match the exterior.
const windscreen = { family: "coach", view: "windscreen" };
const roof = { family: "rail", view: "roof" };
const deck = { family: "ferry", view: "deck" };

function inside(fallback, view) {
  return { family: fallback.family, view, interior: true, fallback };
}
const follow = {};
const chase = { button: "chase", bearing: "chase" };
const side = { button: "alongside", bearing: "side" };
const exterior = { follow, chase };
function seats(fallback, passenger, operator, caption = "Simulated driver") {
  return {
    passenger: {
      button: "passenger",
      mount: inside(fallback, passenger),
      caption: "Passenger",
      stops: true,
    },
    operator: {
      button: "operator",
      mount: inside(fallback, operator),
      caption,
      radio: fallback.family === "coach",
      stops: true,
    },
  };
}
const coach = {
  ...exterior,
  alongside: side,
  front: { button: "alongside", bearing: "front" },
  cab: {
    button: "cab",
    mount: windscreen,
    caption: "Simulated driver",
    radio: true,
  },
  ...seats(windscreen, "passenger", "driver"),
};
const rail = {
  ...exterior,
  alongside: { button: "alongside", mount: roof },
  railSide: { button: "alongside", mount: { family: "rail", view: "side" } },
  cab: {
    button: "cab",
    mount: inside(roof, "window"),
    caption: "Simulated carriage",
    stops: true,
  },
  ...seats(roof, "seat", "driver"),
};
const ferry = {
  ...exterior,
  alongside: { button: "alongside", mount: deck, stops: true },
  ...seats(deck, "bench", "bridge", "Bridge"),
};
const views = { coach, rail, ferry, marker: { follow } };
export function rideView(mode, name) {
  const options = views[vehicleProfiles[mode]?.family];
  return options && Object.hasOwn(options, name) ? options[name] : undefined;
}

export function activeMount(request, distance, ready) {
  const mount = request?.mount;
  if (!mount?.interior) return mount;
  return distance < cabinRange &&
    interiorReady(vehicleFamilies[mount.family], ready)
    ? mount
    : mount.fallback;
}

export function initialRideView(mode, view, crossing = false) {
  const family = vehicleProfiles[mode]?.family;
  const coach = family === "coach";
  if (view === "operator" || (coach && view === "seat")) return "operator";
  if (view === "seat" || view === "passenger") return "passenger";
  if (coach && view === "front") return "front";
  if (family === "rail" && view === "side") return "railSide";
  if ((family === "rail" && view === "window") || (coach && view === "driver"))
    return "cab";
  return crossing && view !== "deck" ? "chase" : "alongside";
}

// A shutter request belongs to a single selection and seat. A fleet ID
// can recur after switching feeds or boarding the same service again.
export function postcardRequest({ ride, request, v, frame }) {
  if (!ride || !request?.mount?.interior || !v) return;
  return { ride, request, frame };
}
export function postcardState(ticket, current) {
  if (
    !ticket ||
    !current.v ||
    ticket.ride !== current.ride ||
    ticket.request !== current.request
  )
    return "cancel";
  return ticket.frame === current.frame ? "wait" : "capture";
}
