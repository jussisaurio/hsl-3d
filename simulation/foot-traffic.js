import { laneSeed, stream } from "./street-random.js";
import { forEachFootway } from "../domain/footway.js";
import { tileSize } from "../domain/grid.js";
import { attendance } from "../domain/attendance.js";
import { kauppatori } from "../domain/kauppatori.js";
import { pedestrian } from "./pedestrian-state.js";
import { locate, steer } from "./walk-cycle.js";
import { clearMarketStalls } from "./market.js";
import { clearFootprints, skirtFootprints } from "../domain/footprints.js";

const maxOffset = 1.27;
// Shoulder to shoulder with room for both, in metres.
const beside = 0.76;
const coat = [
  [0.11, 0.16, 0.22],
  [0.36, 0.34, 0.29],
  [0.102, 0.106, 0.13],
  [0.15, 0.235, 0.32],
  [0.36, 0.22, 0.21],
  [0.214, 0.22, 0.237],
  [0.36, 0.45, 0.44],
  [0.718, 0.32, 0.16],
  [0.616, 0.594, 0.526],
  [0.096, 0.28, 0.28],
  [0.77, 0.57, 0.13],
  [0.5, 0.12, 0.17],
];

// The packed lane format is produced by footways in tile-local metres.
// Preparing a replacement must not affect the lifetime of a mounted group.
export function prepareWalkers(entry, lanes) {
  const corridor = { retired: false };
  const people = [];
  const sidewalks = [];
  // Use world millimetres so an unrelated tile or lane insertion cannot
  // move a walker. Attendance, movement and clothing evolve independently.
  function seedAt(...coordinates) {
    return laneSeed(coordinates.map((n) => Math.round(n * 1000)));
  }
  function populate(x, z, u, v, density, raise, market) {
    const originX = market ? x : x + entry.x * tileSize;
    const originZ = market ? z : z + entry.y * tileSize;
    const seed = seedAt(originX, originZ, u - x, v - z, raise);
    const random = stream(seed);
    const look = stream(~seed);
    const length = Math.hypot(u - x, v - z),
      yaw = Math.atan2(u - x, v - z);
    const dx = (u - x) / length, dz = (v - z) / length;
    if (!market) {
      const lane = { x: originX, z: originZ, dx, dz, length, raise, corridor };
      if (entry.key !== kauppatori.tile || !kauppatori.crossesStalls({ ...lane, offset: 0 }))
        sidewalks.push(lane);
    }
    const first = people.length;
    const n = Math.floor((length * density) / 24 + random());
    for (let j = 0; j < n; j++) {
      people.push(
        pedestrian({
          corridor,
          attendance: attendance(seed + j),
          market,
          x: originX,
          z: originZ,
          dx,
          dz,
          yaw,
          length,
          raise,
          start: random() * 2 * length,
          speed: 0.88 + random() * 0.72,
          offset:
            (random() - 0.5) *
            (market ? 0.65 : density > 2 ? maxOffset * 2 : 0.85),
          size: 0.856 + look() * 0.198,
          skin: Math.sqrt(look()),
          hair: look(),
          coat: coat[Math.floor(look() * coat.length)],
        }),
      );
    }
    if (!market) befriend(first, length, density, seed);
  }
  // Some walkers belong together. The head count stays the same: the next
  // one or two take the pace and lane of the first and walk beside them.
  function befriend(first, length, density, seed) {
    const chance = stream(seed ^ 0x51ed270b);
    const room = (density > 2 ? maxOffset : 0.425) - beside / 2;
    for (let i = first; i + 1 < people.length; ) {
      const leader = people[i];
      const size = chance() > 0.27 ? 1 : i + 2 < people.length && chance() < 0.22 ? 3 : 2;
      const pause = chance(), at = chance();
      if (size > 1) {
        const middle = Math.max(-room, Math.min(room, leader.offset));
        const speed = Math.min(leader.speed, 1.3) * 0.94;
        // About half of them stop for a chat on longer lanes.
        const rest = pause < 0.5 && length > 14 ? speed * (9 + 40 * pause) : 0;
        const stop = length * (0.3 + 0.4 * at);
        const start = leader.start + 2;
        for (let k = 0; k < size; k++) {
          const p = people[i + k];
          const behind = k === 2 ? 0.72 : 0;
          p.party = 1 + (seed + i) % 0x3fffffff;
          p.attendance = leader.attendance;
          p.speed = speed;
          p.offset = middle + (k === 2 ? 0 : (k ? 0.5 : -0.5) * beside);
          p.start = start - behind;
          p.rest = rest;
          p.stop = stop - behind;
          p.face = k === 2 ? 0 : k ? -1 : 1;
        }
      }
      i += size;
    }
  }
  // Steering resolves overlapping neighbours in actor order. Canonicalize
  // once at preparation, away from the frame loop.
  const paths = [];
  forEachFootway(lanes, (x, z, u, v, density, raise) => {
    if (
      ![x, z, u, v, density, raise].every(Number.isFinite) ||
      density < 0 ||
      (x === u && z === v)
    )
      throw Error("Invalid walking lane");
    paths.push({ x, z, u, v, density, raise });
  });
  paths.sort(
    (a, b) =>
      a.x - b.x ||
      a.z - b.z ||
      a.u - b.u ||
      a.v - b.v ||
      a.raise - b.raise ||
      b.density - a.density,
  );
  let previous;
  for (const path of paths) {
    const { x, z, u, v, density, raise } = path;
    if (
      previous &&
      previous.x === x &&
      previous.z === z &&
      previous.u === u &&
      previous.v === v &&
      previous.raise === raise
    )
      continue;
    populate(x, z, u, v, density, raise, false);
    previous = path;
  }
  if (entry.key === kauppatori.tile) {
    for (const p of people) p.crosses = kauppatori.crossesStalls(p);
    for (const lane of kauppatori.lanes) populate(...lane, true);
    for (const s of kauppatori.stalls) {
      const seed = seedAt(s.x, s.z);
      const random = stream(seed);
      if (random() < 0.18) continue;
      people.push(
        pedestrian({
          corridor,
          attendance: attendance(seed),
          market: true,
          seller: true,
          locked: true,
          walk: 0,
          dx: 0,
          dz: 0,
          vx: 0,
          vz: 0,
          dt: 0,
          px: s.x,
          pz: s.z,
          ax: s.x,
          az: s.z,
          x: s.x,
          z: s.z,
          length: 0,
          raise: 0,
          yaw: s.heading,
          phase: random(),
          size: 0.88 + random() * 0.17,
          skin: Math.sqrt(random()),
          hair: random(),
          coat: coat[Math.floor(random() * coat.length)],
        }),
      );
    }
  }
  return { entry, people, corridor, sidewalks };
}

function collectWalkers(
  actors,
  people,
  x,
  z,
  radius,
  time,
  daylight,
  level,
  used,
  shelters,
) {
  for (const p of people) {
    if (p.attendance >= level || used?.has(p)) continue;
    if (
      Math.abs(p.x - x) > radius + p.length + Math.abs(p.offset) ||
      Math.abs(p.z - z) > radius + p.length + Math.abs(p.offset)
    )
      continue;
    if (daylight ? p.crosses : p.market) continue;
    if (p.seller) {
      p.dir = p.yaw + 0.38 * Math.sin(time * 0.93 + p.phase * 42);
      p.avoidX = p.avoidZ = 0;
    } else {
      locate(p, time);
      if (!p.market) {
        skirtFootprints(p);
        shelters?.skirtShelter(p);
      }
    }
    const dx = p.ax - x,
      dz = p.az - z;
    if (dx * dx + dz * dz > radius * radius) {
      p.time = undefined;
      continue;
    }
    actors.push(p);
  }
}

// A frame borrows the actor array until the next sample. Frustum, camera,
// vehicle filters and instance limits are exclusively presentation inputs.
export function createFootTraffic(stations = new Map()) {
  const paths = new Map();
  let ordered;
  const actors = [];
  function walkers(entry, lanes, prepared) {
    const current = paths.get(entry);
    const group = lanes
      ? (prepared ?? prepareWalkers(entry, lanes))
      : undefined;
    if (current === group) return group;
    if (group && group.entry !== entry)
      throw Error("Walking lanes belong to a different tile");
    if (group?.corridor.retired)
      throw Error("Cannot publish retired walking lanes");
    ordered = undefined;
    if (current) current.corridor.retired = true;
    if (group) {
      group.station = stations.get(entry.key);
      paths.set(entry, group);
    } else paths.delete(entry);
    return group;
  }
  function groups() {
    return ordered ??= [...paths.values()].sort(
      (a, b) => a.entry.x - b.entry.x || a.entry.y - b.entry.y,
    );
  }
  function* nearbySidewalks(x, z, reach) {
    const extent = reach + tileSize / 2;
    for (const { entry, sidewalks } of groups()) {
      if (Math.abs((entry.x + 0.5) * tileSize - x) > extent ||
          Math.abs((entry.y + 0.5) * tileSize - z) > extent) continue;
      yield* sidewalks;
    }
  }
  function sample(x, z, radius, time, daylight, level, platform) {
    actors.length = 0;
    if (!(radius > 0)) return actors;
    const transfers = platform?.transfers;
    for (const group of groups()) {
      const tile = group.entry;
      if (group.station?.near(x, z, radius)) {
        group.riders ??= group.station.create(coat);
        for (const p of group.riders) {
          if (p.attendance >= level || !group.station.sample(p, time)) continue;
          if ((p.ax - x) ** 2 + (p.az - z) ** 2 <= radius * radius)
            actors.push(p);
        }
      }
      // Footway endpoints are inside their tile. Include lateral offsets.
      const reach = radius + tileSize / 2 + maxOffset;
      if (
        Math.abs((tile.x + 0.5) * tileSize - x) > reach ||
        Math.abs((tile.y + 0.5) * tileSize - z) > reach
      )
        continue;
      collectWalkers(
        actors,
        group.people,
        x,
        z,
        radius,
        time,
        daylight,
        level,
        transfers?.used,
        platform?.shelters,
      );
    }
    if (transfers?.released.length)
      collectWalkers(
        actors,
        transfers.released,
        x,
        z,
        radius,
        time,
        daylight,
        level,
        transfers.used,
        platform.shelters,
      );
    platform?.shelters?.collectSeats(
      actors,
      coat,
      x,
      z,
      radius,
      level,
      platform,
      time,
    );
    steer(actors);
    clearFootprints(actors);
    clearMarketStalls(actors);
    return actors;
  }
  return { walkers, sample, nearbySidewalks };
}
