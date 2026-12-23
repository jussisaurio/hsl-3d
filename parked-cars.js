import { assetFetch as fetch } from "./asset-url.js";
import { trafficOpacity, trafficRadius } from "./application/street-traffic.js";
import { baysOf, rack, rackFrame } from "./domain/parking.js";
import { laneSeed, stream } from "./simulation/street-random.js";
import { carDesigns, isTaxi, lorry } from "./domain/road-car.js";
import { footprintGrid, publishFootprints } from "./domain/footprints.js";
import { carLook } from "./car-fleet.js";
import { heightAt } from "./terrain.js";

const cell = 80, vacancy = 0.17, cycling = 0.045, unloading = 0.24, deliveries = 0.1;
const taxiShapes = Array.from({ length: 400 }, (_, i) => (i + 0.5) / 400).filter(isTaxi);
const key = (i, j) => i * 4096 + j;

// The place alone decides who parks there, so a street looks the same on
// every visit. Imperfect parking breaks up the rows.
export function parkedAt({ x, z, dx, dz }) {
  const random = stream(laneSeed([Math.round(x * 10), Math.round(z * 10)]));
  random();
  const use = random();
  if (use < vacancy) return;
  if (use > 1 - cycling) return { x, z, dx, dz, bikes: rack.stands - Math.floor(random() * 3), seed: random(), alpha: 1, matrix: null };
  const along = (random() - 0.5) * 0.5, aside = (random() - 0.5) * 0.12, twist = (random() - 0.5) * 0.03;
  const look = carLook({ shape: random(), paint: random() }, true);
  // Somebody is in and out of a van, with its hazard lights on.
  const hazard = !!carDesigns[look.kind].cargo && random() < unloading;
  return {
    x: x + dx * along - dz * aside, z: z + dz * along + dx * aside,
    dx: dx - dz * twist, dz: dz + dx * twist,
    look, hazard, alpha: 1, level: 3, spin: random() * 6, steer: (random() - 0.5) * 0.3, matrix: null,
  };
}

// Everybody at one stretch of kerb. A lorry on its round takes two spaces.
export function* atKerb(row) {
  const spaces = [...baysOf(row)], random = stream(laneSeed(row.slice(0, 3)));
  random();
  if (row[4]) {
    // The first taxis of a rank have their signs lit. Some are out driving.
    for (const [i, { x, z, dx, dz }] of (row[3] < 0 ? spaces : spaces.reverse()).entries()) {
      if (i > 1 && random() < 0.25) continue;
      const along = (random() - 0.5) * 0.4;
      yield { x: x + dx * along, z: z + dz * along, dx, dz, look: carLook({ shape: taxiShapes[Math.floor(random() * taxiShapes.length)], paint: random() }), waiting: true, alpha: 1, level: 3, spin: random() * 6, steer: 0, matrix: null };
    }
    return;
  }
  const at = spaces.length > 3 && random() < deliveries ? 1 + Math.floor(random() * (spaces.length - 2)) : Infinity;
  for (let i = 0; i < spaces.length; i++) {
    const { x, z, dx, dz } = spaces[i];
    if (i === at - 1) {
      const next = spaces[i + 1];
      yield { x: (x + next.x) / 2, z: (z + next.z) / 2, dx, dz, lorry: true, tone: random(), alpha: 1, matrix: null };
      i++;
      continue;
    }
    const car = parkedAt(spaces[i]);
    if (car) yield car;
  }
}
// The ground a car or a full rack covers, in the frame format that shelters
// and street furniture share.
export function groundOf({ x, z, dx, dz, look, lorry: heavy }, y = 0) {
  const { half: halfLength, width: halfDepth } = heavy ? lorry : look ? carDesigns[look.kind]
    : { half: rackFrame.halfLength, width: rackFrame.halfDepth };
  return { x, z, y, c: dx, s: dz, boxes: [{ x: 0, z: 0, halfLength, halfDepth }] };
}

export async function kerbside(fleet, cycles) {
  const rows = await fetch("/parking.json").then((r) => r.json());
  const cells = new Map();
  for (const row of rows) {
    const k = key(Math.floor(row[0] / 10 / cell), Math.floor(row[1] / 10 / cell));
    if (cells.has(k)) cells.get(k).push(row);
    else cells.set(k, [row]);
  }
  // Expand a street the first time the camera comes near it.
  const cars = new Map();
  const solid = footprintGrid(), settled = new Set();
  // Walkers ask often, so look at the neighbouring blocks only once.
  publishFootprints("parking", (x, z) => {
    const i = Math.floor(x / cell), j = Math.floor(z / cell);
    if (!settled.has(key(i, j))) {
      settled.add(key(i, j));
      for (let u = i - 1; u <= i + 1; u++) for (let v = j - 1; v <= j + 1; v++) resident(key(u, v));
    }
    return solid.near(x, z);
  });
  function resident(k) {
    if (cars.has(k)) return cars.get(k);
    const list = [];
    for (const row of cells.get(k) ?? [])
      for (const car of atKerb(row)) {
        list.push(car);
        solid.add(groundOf(car, heightAt(car.x, car.z)));
      }
    cars.set(k, list);
    return list;
  }
  const near = [];
  let atX = Infinity, atZ, reach = 0, ground = 0;
  // Terrain keeps arriving under a camera that stands still.
  const level = () => (near.length ? heightAt(near[0].x, near[0].z) + heightAt(near.at(-1).x, near.at(-1).z) : 0);
  function gather(x, z, radius) {
    atX = x;
    atZ = z;
    reach = radius;
    near.length = 0;
    const r = radius + 120;
    for (let i = Math.floor((x - r) / cell); i <= Math.floor((x + r) / cell); i++)
      for (let j = Math.floor((z - r) / cell); j <= Math.floor((z + r) / cell); j++)
        for (const car of resident(key(i, j)))
          if ((car.x - x) ** 2 + (car.z - z) ** 2 < r * r) {
            fleet.place(car);
            near.push(car);
          }
    ground = level();
  }
  return function draw(street, eye) {
    const { x, z } = street, radius = trafficRadius(street.range);
    cycles.begin(eye);
    if (!((x - atX) ** 2 + (z - atZ) ** 2 < 60 ** 2) || Math.abs(radius - reach) > 40 || level() !== ground)
      gather(x, z, radius);
    for (let i = 0; i < near.length; i++) {
      const car = near[i], opacity = trafficOpacity(car, street, radius);
      if (opacity <= 0.01) continue;
      if (car.look) fleet.park(car, opacity);
      else if (car.lorry) fleet.unload(car, opacity);
      else if (!fleet.hidden(car.x, car.z) && cycles.rack(car)) fleet.shade(car.matrix, 1, 0.42);
    }
    cycles.draw(eye);
    cycles.finish();
  };
}
