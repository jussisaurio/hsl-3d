import { sunHeights, sunTurns } from "./great-hall.js";

// Which of the baked layers light the station hall, see great-hall.js.
const degree = Math.PI / 180;
// The place between two baked values, with the weight of the upper one.
function between(steps, value) {
  let i = 0;
  while (i < steps.length - 2 && value > steps[i + 1]) i++;
  return [i, Math.min(1, Math.max(0, (value - steps[i]) / (steps[i + 1] - steps[i])))];
}

// The four layers around a place of the sun and what each counts, for its direction in the hall.
export function sunLight({ x, y, z }, daylight = true) {
  // The night preset has a reference direction above the horizon, but
  // the hall shader uses only its sky and lamp layers in that mode.
  if (!daylight) return { layers: [0, 0, 0, 0], shares: [0, 0, 0, 0] };
  const turn = Math.atan2(x, z) / degree, height = Math.asin(Math.min(1, y)) / degree;
  const [i, s] = between(sunTurns, turn), [j, t] = between(sunHeights, height), rows = sunHeights.length;
  const layer = (a, b) => 2 + a * rows + b;
  // The window looks south: past its sides no light comes through.
  const fade = Math.min(1, Math.max(0, (88 - Math.abs(turn)) / 24)) * Math.min(1, Math.max(0, (height + 1) / 4));
  return {
    layers: [layer(i, j), layer(i, j + 1), layer(i + 1, j), layer(i + 1, j + 1)],
    shares: [(1 - s) * (1 - t), (1 - s) * t, s * (1 - t), s * t].map((share) => share * fade),
  };
}
// Sky and lamps always, of the sun what counts.
export const layersFor = ({ layers, shares }) => [0, 1, ...layers.filter((_, i) => shares[i] > 0)];

// The light from before stays until the new one is there: two always, four of the sun each.
export const lightRoom = 10;
// Opens layers one after another, each into a place of its own out of `room`. One that is
// neither shown nor wanted gives its place away. `all` says whether every one of a list is
// there, shows them from then on, and else sends for those that are missing. `bring` waits
// for them. On a network failure, retain the previous light and back off.
export function layersOf(count, room, open, clock = () => performance.now()) {
  const places = new Map(), asked = new Set();
  let pending = false, retryAt = 0;
  let line = Promise.resolve(), shown = [], wanted = [];
  const needless = (layer) => !shown.includes(layer) && !wanted.includes(layer);
  function free() {
    for (let place = 0, taken = [...places.values()]; place < room; place++) if (!taken.includes(place)) return place;
    const [layer, place] = [...places].find(([layer]) => needless(layer));
    places.delete(layer);
    asked.delete(layer);
    return place;
  }
  const bring = (list) => {
    wanted = list;
    for (const layer of list) if (layer < count && !asked.has(layer)) {
      asked.add(layer);
      line = line.then(async () => {
        // The sun has moved on meanwhile.
        if (needless(layer)) return void asked.delete(layer);
        const place = free();
        await open(layer, place);
        places.set(layer, place);
      }).catch(error => {
        // A failed download also prevented later jobs in this chain.
        asked.delete(layer);
        throw error;
      });
    }
    return line;
  };
  return {
    bring,
    placeOf: (layer) => places.get(layer),
    // Where the four of the sun stand. One that is not there counts nothing.
    sun: ({ layers, shares }) => ({ places: layers.map((layer) => places.get(layer) ?? 0), shares: shares.map((share, i) => places.has(layers[i]) ? share : 0) }),
    all(list) {
      if (list.every((layer) => places.has(layer))) { shown = wanted = list; return true; }
      wanted = list;
      if (!pending && clock() >= retryAt) {
        pending = true;
        bring(list).catch((error) => {
          line = Promise.resolve();
          retryAt = clock() + 5000;
          console.warn("Light of the station hall unavailable", error);
        }).finally(() => { pending = false; });
      }
      return false;
    },
  };
}
