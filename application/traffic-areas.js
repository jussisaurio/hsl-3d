import { awayFrom } from "../domain/traffic-area.js";
// Which areas of the traffic are in memory. An area comes well before the
// first of its cars can be seen and leaves when the camera is far away.
export const areaReach = Object.freeze({ load: 1250, drop: 2100, step: 100, retry: 15000 });

// `load(keys)` gives the cars and the rows of these areas, in the same order.
// `changed(areas)` gets everything that is in memory, always in one order.
export function trafficAreas(index, load, changed) {
  const areas = new Map();
  let atX = Infinity, atZ = 0, told = false;
  function publish() {
    told = true;
    changed([...areas].filter(([, area]) => area.cars).sort(([a], [b]) => (a < b ? -1 : 1)).map(([, area]) => area));
  }
  async function fetchAreas(keys) {
    const pending = keys.map((key) => {
      const area = { rows: null, cars: null };
      areas.set(key, area);
      return area;
    });
    // Nothing is published for an area that left before it arrived.
    const wanted = (i) => areas.get(keys[i]) === pending[i];
    try {
      const loaded = await load(keys);
      pending.forEach((area, i) => Object.assign(area, loaded[i]));
      if (pending.some((_, i) => wanted(i))) publish();
    } catch {
      pending.forEach((_, i) => { if (wanted(i)) areas.delete(keys[i]); });
      setTimeout(() => { atX = Infinity; }, areaReach.retry);
    }
  }
  return function visit(x, z) {
    if ((x - atX) ** 2 + (z - atZ) ** 2 < areaReach.step ** 2) return;
    atX = x;
    atZ = z;
    let dropped = false;
    for (const [key, area] of areas)
      if (awayFrom(index[key], x, z) > areaReach.drop) {
        areas.delete(key);
        dropped ||= !!area.cars;
      }
    if (dropped) publish();
    // Give the first forecast one step of headroom. Otherwise the first
    // pinch can immediately replace the worker and its entire population.
    const loadRadius = told ? areaReach.load : areaReach.load + areaReach.step;
    const missing = Object.keys(index).filter((key) => !areas.has(key) && awayFrom(index[key], x, z) < loadRadius);
    if (missing.length) fetchAreas(missing);
    // No traffic here is an answer, too. Parked cars and bicycles wait for it.
    else if (!told && !areas.size) publish();
  };
}

// The cars of all areas as one list. Positions in it are the ids that the
// solver, its worker and the renderer share.
export function population(lists) {
  const cars = lists.flat();
  cars.forEach((car, id) => { car.id = id; });
  return cars;
}
