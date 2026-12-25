import { cabinLens, roofLens } from "../domain/projection.js";
import {
  vehicleProfiles,
  vehicleFamilies,
  interiorReady,
} from "../domain/fleet-assets.js";
import { cabinRange } from "../domain/fleet-detail.js";

// A requested seat survives streaming. The active mount may temporarily
// be outside, where projection and clearance must match the exterior.
const windscreen = { family: "coach", view: "windscreen", sheltered: true };
const roof = { family: "rail", view: "roof", fixed: true, lens: roofLens };
const deck = { family: "ferry", view: "deck", fixed: true };

function inside(fallback, view, sheltered = true) {
  return { family: fallback.family, view, interior: true, sheltered, fixed: true, lens: cabinLens, fallback };
}
const follow = { orbit: true };
const chase = { bearing: "chase", label: "Chase", title: "Follow from behind" };
const exterior = { follow, chase };
function seats(
  fallback,
  passenger,
  operator,
  {
    role = "Driver",
    caption = "Simulated driver",
    title = "Take a passenger seat",
    radio = false,
    sheltered = true,
  } = {},
) {
  return {
    passenger: {
      title,
      mount: inside(fallback, passenger, sheltered),
      caption: "Passenger",
      stops: true,
    },
    operator: {
      label: role,
      mount: inside(fallback, operator, sheltered),
      caption,
      radio,
      stops: true,
    },
  };
}
const coach = {
  ...exterior,
  alongside: {
    bearing: "side",
    label: "Side",
    title: "Travel alongside at street level",
  },
  front: { toggle: "alongside", bearing: "front" },
  cab: {
    label: "Cab",
    title: "Look through the windscreen · Simulated driver",
    mount: windscreen,
    caption: "Simulated driver",
    radio: true,
  },
  ...seats(windscreen, "passenger", "driver", { radio: true }),
};
const rail = {
  ...exterior,
  alongside: {
    mount: roof,
    label: "Roof",
    title: "Follow the overhead wire from the train roof",
  },
  railSide: { toggle: "alongside", mount: { family: "rail", view: "side", fixed: true, lens: roofLens } },
  cab: {
    label: "Window",
    title: "Look out of the passenger window",
    wide: true,
    mount: inside(roof, "window"),
    caption: "Simulated carriage",
    stops: true,
  },
  ...seats(roof, "seat", "driver", {
    title: "Ride in the passenger compartment",
  }),
};
// Aboard only, and only while the train is out of its tunnel.
const metroRoof = { ...roof, family: "metro" };
const metro = {
  follow,
  cab: { ...rail.cab, stops: false, mount: inside(metroRoof, "window") },
  passenger: { ...rail.passenger, stops: false, mount: inside(metroRoof, "seat") },
};
const ferry = {
  ...exterior,
  alongside: {
    mount: deck,
    stops: true,
    label: "Deck",
    title: "Look forward from the upper deck",
  },
  ...seats(deck, "bench", "bridge", { role: "Captain", caption: "Bridge", sheltered: false }),
};

// Keep old recording URLs stable. In particular, "seat" was the driver's
// seat on street vehicles and a passenger seat on trains and ferries.
function catalog(views, aliases = {}) {
  const links = new Map(Object.keys(views).map((name) => [name, name]));
  for (const [alias, name] of Object.entries(aliases)) {
    if (!links.has(name) || links.has(alias))
      throw Error("Invalid ride alias " + alias);
    links.set(alias, name);
  }
  return { views, links };
}
const catalogs = {
  coach: catalog(coach, { seat: "operator", driver: "cab", side: "alongside" }),
  rail: catalog(rail, {
    seat: "passenger",
    window: "cab",
    side: "railSide",
    roof: "alongside",
  }),
  ferry: catalog(ferry, { seat: "passenger", deck: "alongside" }),
  metro: catalog(metro, { seat: "passenger" }),
};
function catalogFor(mode) {
  return catalogs[vehicleProfiles[mode]?.family];
}
export function rideView(mode, name) {
  const options = catalogFor(mode)?.views;
  return options && Object.hasOwn(options, name) ? options[name] : undefined;
}

export function initialRideView(mode, view, crossing = false) {
  const links = catalogFor(mode)?.links;
  return (
    links?.get(view) ??
    links?.get(crossing ? "chase" : "alongside") ??
    links?.get("follow")
  );
}

// Toggle buttons return to orbit. Seat selectors are idempotent and never
// release the camera. Alternate recording angles share a toggle.
export function rideActions({ mode, view, seated, inside, buried }, folded = false) {
  const views = buried ? { follow } : catalogFor(mode)?.views;
  const active = rideView(mode, view)?.toggle ?? view;
  function toggle(target, pressed, label) {
    const option = views?.[target];
    if (!option) return;
    return {
      pressed,
      label: pressed ? "Orbit" : (label ?? option.label),
      title: pressed ? "Return to orbit" : option.title,
      target: pressed ? "follow" : target,
      wide: option.wide,
    };
  }
  function select(target) {
    const option = views?.[target];
    if (!inside || !option) return;
    const pressed = target === view;
    return {
      pressed,
      label: option.label ?? option.caption,
      target: pressed ? undefined : target,
    };
  }
  return {
    chase: toggle("chase", active === "chase"),
    alongside: toggle("alongside", active === "alongside"),
    cab: toggle("cab", active === "cab"),
    seat: toggle("passenger", seated, folded ? "Ride" : "Seat"),
    passenger: select("passenger"),
    operator: select("operator"),
  };
}

export function activeMount(request, distance, ready) {
  const mount = request?.mount;
  if (!mount?.interior) return mount;
  return distance < cabinRange &&
    interiorReady(vehicleFamilies[mount.family], ready)
    ? mount
    : mount.fallback;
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
