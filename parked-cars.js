import { assetFetch as fetch } from "./asset-url.js";
import { trafficRange } from "./application/street-frame.js";
import { trafficOpacity, trafficRadius } from "./application/street-traffic.js";
import { localTile, tileSize } from "./domain/grid.js";
import { plotCars, plotTiles } from "./domain/plots.js";
import { baysOf, rack, rackFrame } from "./domain/parking.js";
import { laneSeed, stream } from "./simulation/street-random.js";
import { carDesigns, isTaxi } from "./domain/road-car.js";
import { footprintGrid, publishFootprints } from "./domain/footprints.js";
import { carLook } from "./car-fleet.js";
import { groundVersion, surfaceAt } from "./terrain.js";

const cell = 80, vacancy = 0.17, cycling = 0.045, unloading = 0.24;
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

// Everybody at one stretch of kerb.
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
  for (const space of spaces) {
    const car = parkedAt(space);
    if (car) yield car;
  }
}
// A car seen on a plot in the aerial photographs stands exactly there. Which one
// it is, and which way it faces, is as illustrative as at the kerb.
export function onPlot({ x, z, yaw }) {
  const random = stream(laneSeed([Math.round(x * 10), Math.round(z * 10)])), dx = Math.cos(yaw), dz = Math.sin(yaw);
  random();
  const facing = random() < 0.5 ? -1 : 1;
  return {
    x, z, dx: dx * facing, dz: dz * facing, look: carLook({ shape: random(), paint: random() }, true),
    alpha: 1, level: 3, spin: random() * 6, steer: (random() - 0.5) * 0.3, matrix: null,
  };
}
// The ground a car or a full rack covers, in the frame format that shelters
// and street furniture share.
export function groundOf({ x, z, dx, dz, look }, y = 0) {
  const { half: halfLength, width: halfDepth } = look ? carDesigns[look.kind]
    : { half: rackFrame.halfLength, width: rackFrame.halfDepth };
  return { x, z, y, c: dx, s: dz, boxes: [{ x: 0, z: 0, halfLength, halfDepth }] };
}

export async function kerbside(fleet, cyclesReady) {
  // Fetch in parallel, but publish obstacles only once racks can be drawn.
  const [rows, cycles] = await Promise.all([
    fetch("/parking.json").then((r) => r.json()), cyclesReady,
  ]);
  const cells = new Map();
  for (const row of rows) {
    const k = key(Math.floor(row[0] / 10 / cell), Math.floor(row[1] / 10 / cell));
    if (cells.has(k)) cells.get(k).push(row);
    else cells.set(k, [row]);
  }
  // Expand a street the first time the camera comes near it.
  const cars = new Map(), plots = new Map(), waiting = new Set(plotTiles);
  const solid = footprintGrid(), settled = new Set();
  const settle = (list, car) => { list.push(car); solid.add(groundOf(car, surfaceAt(car.x, car.z, 0, 0))); };
  // The cars of a surveyed tile come with its ground, once the camera is near.
  async function survey(tile) {
    const [column, row] = localTile(tile);
    const response = await fetch("/plots/" + tile + ".bin");
    if (!response.ok) throw Error("Missing plots");
    for (const place of plotCars(await response.arrayBuffer())) {
      const car = onPlot({ ...place, x: place.x + column * tileSize, z: place.z + row * tileSize }), k = key(Math.floor(car.x / cell), Math.floor(car.z / cell));
      if (cars.has(k)) settle(cars.get(k), car);
      else if (plots.has(k)) plots.get(k).push(car);
      else plots.set(k, [car]);
    }
    atX = Infinity;
  }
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
      for (const car of atKerb(row)) settle(list, car);
    for (const car of plots.get(k) ?? []) settle(list, car);
    cars.set(k, list);
    return list;
  }
  // Visit complete blocks in draw order. Only gather publishes the visible
  // list. A zoom during preparation can finish the job synchronously.
  const margin = 120;
  function* blocks(x, z, r) {
    for (let i = Math.floor((x - r) / cell); i <= Math.floor((x + r) / cell); i++)
      for (let j = Math.floor((z - r) / cell); j <= Math.floor((z + r) / cell); j++) {
        const k = key(i, j);
        if (cells.has(k) || plots.has(k) || cars.has(k)) yield resident(k);
      }
  }
  function place(list, x, z, r, version, visible) {
    for (const car of list) {
      if ((car.x - x) ** 2 + (car.z - z) ** 2 >= r * r) continue;
      if (car.ground !== version) fleet.place(car);
      car.ground = version;
      visible?.push(car);
    }
  }
  let pending, startX, startZ;
  function prepare({ x, z, range }) {
    // Only on the first approach, within one parking radius of the car layer.
    const radius = trafficRadius(range), r = radius + margin;
    if (reach || range > trafficRange + radius || (startX !== undefined && !pending)) return;
    if (startX === undefined || (x - startX) ** 2 + (z - startZ) ** 2 > margin ** 2) {
      startX = x;
      startZ = z;
      pending = blocks(x, z, r);
    }
    const until = performance.now() + 2;
    do {
      const { value, done } = pending.next();
      if (done) { pending = undefined; break; }
      place(value, startX, startZ, r, groundVersion());
    } while (performance.now() < until);
  }
  const near = [];
  let atX = Infinity, atZ, reach = 0, ground;
  function gather(x, z, radius) {
    pending = undefined;
    atX = x;
    atZ = z;
    reach = radius;
    ground = groundVersion();
    near.length = 0;
    const r = radius + margin;
    for (const tile of waiting) {
      const [column, row] = localTile(tile);
      if (Math.abs(x / tileSize - column - 0.5) * tileSize > r + tileSize / 2 || Math.abs(z / tileSize - row - 0.5) * tileSize > r + tileSize / 2) continue;
      waiting.delete(tile);
      survey(tile).catch((error) => console.warn("Plots unavailable", tile, error));
    }
    for (const list of blocks(x, z, r)) place(list, x, z, r, ground, near);
  }
  function draw(street, eye) {
    const { x, z } = street, radius = trafficRadius(street.range);
    cycles.begin(eye);
    if (!((x - atX) ** 2 + (z - atZ) ** 2 < 60 ** 2) || Math.abs(radius - reach) > 40 || groundVersion() !== ground)
      gather(x, z, radius);
    for (let i = 0; i < near.length; i++) {
      const car = near[i], opacity = trafficOpacity(car, street, radius);
      if (opacity <= 0.01) continue;
      if (car.look) fleet.park(car, opacity);
      else if (!fleet.hidden(car.x, car.z) && cycles.rack(car)) fleet.shade(car.matrix, 1, 0.42);
    }
    cycles.draw(eye);
    cycles.finish();
  }
  return Object.assign(draw, { prepare });
}
