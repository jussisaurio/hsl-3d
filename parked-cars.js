import { assetFetch as fetch } from "./asset-url.js";
import { trafficRange } from "./application/street-frame.js";
import { trafficOpacity, trafficRadius } from "./application/street-traffic.js";
import { localTile, tileSize } from "./domain/grid.js";
import { plotCars, plotTiles } from "./domain/plots.js";
import { bay, baysOf, rack, rackFrame } from "./domain/parking.js";
import { laneSeed, stream } from "./simulation/street-random.js";
import { carDesigns, isTaxi } from "./domain/road-car.js";
import { footprintGrid, publishFootprints } from "./domain/footprints.js";
import { carLook, parkingHorizon } from "./car-fleet.js";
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
  let longest = 0;
  for (const row of rows) {
    const k = key(Math.floor(row[0] / 10 / cell), Math.floor(row[1] / 10 / cell));
    let block = cells.get(k);
    if (!block) cells.set(k, block = { rows: [], length: 0 });
    block.rows.push(row);
    // A row starts here but the last bay can lie several blocks away.
    // Include a metre for imperfect parking and a further ten for the
    // walker's footprint query and its grid cell.
    const length = (Math.abs(row[3]) - 1) * bay.pitch + 1;
    block.length = Math.max(block.length, length);
    longest = Math.max(longest, length);
  }
  const neighbours = Math.ceil((longest + 10) / cell);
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
      for (let u = -neighbours; u <= neighbours; u++) for (let v = -neighbours; v <= neighbours; v++) {
        const k = key(i + u, j + v), gap = (Math.max(Math.abs(u), Math.abs(v)) - 1) * cell;
        if (gap < (cells.get(k)?.length ?? 0) + 10) resident(k);
      }
    }
    return solid.near(x, z);
  });
  function resident(k) {
    if (cars.has(k)) return cars.get(k);
    const list = [];
    for (const row of cells.get(k)?.rows ?? [])
      for (const car of atKerb(row)) settle(list, car);
    for (const car of plots.get(k) ?? []) settle(list, car);
    cars.set(k, list);
    return list;
  }
  // Cache blocks in submission order, even those not yet expanded. A
  // zoom can change which ones are in sight without moving the focus.
  const margin = 120, near = [];
  let atX = Infinity, atZ, reach = 0, count = 0, cursor = 0, started = false;
  function gather(x, z, radius) {
    atX = x;
    atZ = z;
    reach = radius;
    count = cursor = 0;
    // A cut can put the first bay outside the search area while the
    // far end of the same rank reaches into the picture.
    const r = radius + margin, search = r + longest;
    for (let i = Math.floor((x - search) / cell); i <= Math.floor((x + search) / cell); i++)
      for (let j = Math.floor((z - search) / cell); j <= Math.floor((z + search) / cell); j++) {
        const k = key(i, j), block = cells.get(k);
        if (!block && !plots.has(k) && !cars.get(k)?.length) continue;
        const extent = cell * Math.SQRT1_2 + (block?.length ?? 0);
        const cx = (i + 0.5) * cell, cz = (j + 0.5) * cell;
        if ((cx - x) ** 2 + (cz - z) ** 2 >= (r + extent) ** 2) continue;
        const b = near[count++] ??= {};
        b.x = cx;
        b.z = cz;
        b.radius = extent;
        b.key = k;
      }
  }
  function place(car, version) {
    if (car.ground === version) return;
    fleet.place(car);
    car.ground = version;
  }
  function prepare({ x, z, range }, until = performance.now() + 2) {
    const radius = trafficRadius(range);
    if (started || range > trafficRange + radius) return;
    if (!reach || cursor < count && (x - atX) ** 2 + (z - atZ) ** 2 > margin ** 2) gather(x, z, radius);
    const version = groundVersion();
    while (cursor < count && performance.now() < until) {
      for (const car of resident(near[cursor++].key))
        if ((car.x - atX) ** 2 + (car.z - atZ) ** 2 < (radius + margin) ** 2) place(car, version);
    }
  }
  function surveys(x, z, r) {
    for (const tile of waiting) {
      const [column, row] = localTile(tile);
      if (Math.abs(x / tileSize - column - 0.5) * tileSize > r + tileSize / 2 || Math.abs(z / tileSize - row - 0.5) * tileSize > r + tileSize / 2) continue;
      waiting.delete(tile);
      survey(tile).catch((error) => console.warn("Plots unavailable", tile, error));
    }
  }
  function draw(street, eye) {
    const { x, z } = street, radius = trafficRadius(street.range);
    cycles.begin(eye);
    const changed = (x - atX) ** 2 + (z - atZ) ** 2 >= 60 ** 2 || Math.abs(radius - reach) > 40;
    if (changed) gather(x, z, radius);
    if (changed || !started) surveys(x, z, radius + margin);
    started = true;
    // Even on the highest ground (see visibility.js), a car beyond this
    // horizontal distance is fully faded. Racks disappear much sooner.
    const limit = eye ? parkingHorizon ** 2 - Math.max(0, eye.y - 121) ** 2 : Infinity;
    const horizontal = Math.sqrt(Math.max(0, limit)), version = groundVersion();
    for (let i = 0; i < count && limit > 0; i++) {
      const b = near[i];
      if (eye && (b.x - eye.x) ** 2 + (b.z - eye.z) ** 2 >= (horizontal + b.radius) ** 2) continue;
      if ((b.x - x) ** 2 + (b.z - z) ** 2 >= (radius + b.radius) ** 2) continue;
      if (fleet.hidden?.(b.x, b.z, b.radius)) continue;
      const list = resident(b.key);
      for (let j = 0; j < list.length; j++) {
        const car = list[j];
        if (eye && (car.x - eye.x) ** 2 + (car.z - eye.z) ** 2 >= limit) continue;
        const opacity = trafficOpacity(car, street, radius);
        if (opacity <= 0.01) continue;
        place(car, version);
        if (car.look) fleet.park(car, opacity);
        else if (!fleet.hidden(car.x, car.z) && cycles.rack(car)) fleet.shade(car.matrix, 1, 0.42);
      }
    }
    cycles.draw(eye);
    cycles.finish();
  }
  return Object.assign(draw, { prepare });
}
