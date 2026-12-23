import { assetFetch as fetch } from "./asset-url.js";
import { trafficOpacity, trafficRadius } from "./application/street-traffic.js";
import { baysOf } from "./domain/parking.js";
import { laneSeed, stream } from "./simulation/street-random.js";
import { bicycles, rack } from "./bicycles.js";
import { carDesigns } from "./domain/road-car.js";
import { footprintGrid, publishFootprints } from "./domain/footprints.js";
import { carLook } from "./car-fleet.js";
import { heightAt } from "./terrain.js";

const cell = 80, vacancy = 0.17, cycling = 0.045;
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
  return {
    x: x + dx * along - dz * aside, z: z + dz * along + dx * aside,
    dx: dx - dz * twist, dz: dz + dx * twist,
    look, alpha: 1, level: 3, spin: random() * 6, steer: (random() - 0.5) * 0.3, matrix: null,
  };
}

// The ground a car or a full rack covers, in the frame format that shelters
// and street furniture share.
export function groundOf({ x, z, dx, dz, look }, y = 0) {
  const { half: halfLength, width: halfDepth } = look ? carDesigns[look.kind] : { half: 2.45, width: 0.85 };
  return { x, z, y, c: dx, s: dz, boxes: [{ x: 0, z: 0, halfLength, halfDepth }] };
}

export async function kerbside(fleet) {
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
      for (const space of baysOf(row)) {
        const car = parkedAt(space);
        if (!car) continue;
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
  const racks = bicycles(fleet.group);
  return function draw(street, eye) {
    const { x, z } = street, radius = trafficRadius(street.range);
    racks.begin(eye);
    if (!((x - atX) ** 2 + (z - atZ) ** 2 < 60 ** 2) || Math.abs(radius - reach) > 40 || level() !== ground)
      gather(x, z, radius);
    for (let i = 0; i < near.length; i++) {
      const car = near[i], opacity = trafficOpacity(car, street, radius);
      if (opacity <= 0.01) continue;
      if (car.look) fleet.park(car, opacity);
      else if (!fleet.hidden(car.x, car.z) && racks.add(car)) fleet.shade(car, 0.42);
    }
    racks.finish();
  };
}
