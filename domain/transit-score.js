import { serviceOffer, matchesOffer } from "./service.js";

// A pattern lists beats in the order they enter as the service speeds up.
// Its length is the maximum density for this instrument.
export const stepsPerBar = 8;
export const tracks = [
  {
    mode: "bus",
    voice: "drums",
    name: "Drums",
    colour: "#7cc9ff",
    base: 3,
    kmhPerBeat: 10,
    pattern: [0, 4, 2, 6, 7, 3, 5, 1],
  },
  {
    mode: "train",
    voice: "bass",
    name: "Bass",
    colour: "#cba5ff",
    base: 1,
    kmhPerBeat: 14,
    pattern: [0, 5, 3, 6, 2],
  },
  {
    mode: "tram",
    voice: "bells",
    name: "Bells",
    colour: "#75edbc",
    base: 1,
    kmhPerBeat: 9,
    pattern: [2, 6, 1, 4, 7, 3],
  },
  {
    mode: "metro",
    voice: "keys",
    name: "Keys",
    colour: "#ffb371",
    base: 1,
    kmhPerBeat: 20,
    pattern: [0, 5, 3, 7],
  },
  {
    mode: "ferry",
    voice: "horn",
    name: "Horn",
    colour: "#76e3f6",
    base: 1,
    kmhPerBeat: 20,
    pattern: [0, 6],
  },
];
const reportLifetimeSeconds = 9;

// Retain a stopped musician only when it is still the same service.
// Reservoir sampling chooses uniformly among moving replacements.
export function score(
  { vehicles, time, online },
  previous = [],
  random = Math.random,
  arrangement = tracks,
) {
  return arrangement.map((track) => {
    const { mode, pattern, base, kmhPerBeat } = track;
    const old = previous.find((part) => part.track.mode === mode)?.offer;
    let service,
      n = 0;
    for (const v of vehicles) {
      if (
        v.mode !== mode ||
        !Number.isFinite(v.speed) ||
        v.speed < 0 ||
        !(time >= v.time && time - v.time < reportLifetimeSeconds)
      )
        continue;
      if (matchesOffer(old, v, online)) {
        service = v;
        break;
      }
      if (v.speed > 0 && random() * ++n < 1) service = v;
    }
    const speed = service ? Math.round(service.speed * 3.6) : 0;
    return {
      track,
      offer: service && serviceOffer(service, online),
      speed,
      steps: service
        ? pattern.slice(0, base + Math.floor(speed / kmhPerBeat))
        : [],
    };
  });
}
