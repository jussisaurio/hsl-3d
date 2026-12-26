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
export function sunLight({ x, y, z }) {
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

// Opens layers one after another. `all` says whether every one of a list is there, and
// sends for those that are not. `bring` waits for them. One that fails is not asked for again.
export function layersOf(count, open) {
  const there = new Set(), asked = new Set();
  let line = Promise.resolve();
  const bring = (list) => {
    for (const layer of list) if (layer < count && !asked.has(layer)) {
      asked.add(layer);
      line = line.then(() => open(layer)).then(() => there.add(layer));
    }
    return line;
  };
  return {
    bring,
    all(list) {
      if (list.every((layer) => there.has(layer))) return true;
      bring(list).catch((error) => { line = Promise.resolve(); console.warn("Light of the station hall unavailable", error); });
      return false;
    },
  };
}
