import { Group } from "three";
import { assetFetch as fetch } from "./asset-url.js";
import { uploadSlot } from "./uploads.js";
import { footing } from "./domain/road-footings.js";
import { scooterGroup } from "./domain/parking.js";
import { footprintGrid, publishFootprints } from "./domain/footprints.js";
import { cycleMatrix, cycleReach, cycles } from "./cycles.js";
import { crowdDressed } from "./crowd.js";
import { props } from "./domain/street-life.js";
import { pedestrian } from "./simulation/pedestrian-state.js";
import { createCyclists, makeCyclists } from "./simulation/cyclists.js";
import { laneSeed, stream } from "./simulation/street-random.js";
import { snowCover } from "./snow.js";
import { surfaceAt } from "./terrain.js";

// Three to six shared scooters side by side, square to the kerb, most of
// them left tidily.
export function scootersAt([x, z, angle, count]) {
  const ux = Math.cos(angle / 1000), uz = Math.sin(angle / 1000), side = Math.sign(count), n = Math.abs(count);
  const random = stream(laneSeed([x, z, angle]));
  random();
  const brand = random() < 0.55 ? 0 : 1;
  return Array.from({ length: n }, (_, i) => {
    const t = (i - (n - 1) / 2) * scooterGroup.pitch, twist = (random() - 0.5) * 0.34, out = (random() - 0.5) * 0.16;
    const fx = uz * side, fz = -ux * side, c = Math.cos(twist), s = Math.sin(twist);
    return {
      x: x / 10 + ux * t + fx * out, z: z / 10 + uz * t + fz * out, dx: fx * c - fz * s, dz: fx * s + fz * c,
      brand: random() < 0.85 ? brand : 1 - brand, look: random(), steer: (random() - 0.5) * 0.5, matrix: null,
    };
  });
}

// Most dress darkly in winter. A few wear something to be seen in.
const coats = [[0.13, 0.165, 0.235], [0.115, 0.12, 0.13], [0.3, 0.33, 0.27], [0.22, 0.3, 0.4], [0.2, 0.21, 0.23], [0.36, 0.24, 0.2], [0.58, 0.09, 0.07], [0.62, 0.72, 0.1]];
// The figure on a bicycle: anybody of the street, with a seat and a bar.
export function riderBody(r) {
  const look = stream(laneSeed([r.look * 1e6, r.pace * 1e3]));
  look();
  return pedestrian({
    ride: r, prop: r.scooter ? props.scooter : props.bicycle, size: 0.94 + 0.09 * look(), skin: look(), hair: look(),
    coat: coats[Math.floor(look() * coats.length)], ground: 0, phase: 0, walk: 0,
    grip: new Float32Array(4),
  });
}
export function seatRider(r) {
  const p = (r.body ??= riderBody(r)), m = (r.matrix ??= new Float32Array(16));
  cycleMatrix(m, r.px, r.pz, r.dx, r.dz);
  p.px = r.px;
  p.pz = r.pz;
  p.y = m[13];
  // Metres of rise per metre along the ground, by direction.
  const rise = m[9] / m[5];
  p.dx = r.dx * rise;
  p.dz = r.dz * rise;
  p.dir = Math.atan2(r.dx, r.dz);
  // They look where they are going to turn.
  p.gaze = -0.9 * r.steer;
  p.grip[1] = r.lean;
  p.grip[2] = r.steer;
  p.grip[3] = r.alpha;
  return p;
}

const radius = cycleReach.far + 40;
const riding = 520; // metres from the street to the camera
export async function streetCycles(fleet, arrive) {
  const { paths, scooters } = await fetch("/cycling.json").then((r) => r.json());
  // Nothing here is urgent, so no frame gets more than a small part of it.
  const tracks = [];
  for (let i = 0; i < paths.length; i += 60) {
    await uploadSlot(32);
    tracks.push(...makeCyclists(paths.slice(i, i + 60)));
  }
  await uploadSlot(32);
  const group = new Group(), batches = cycles(group);
  arrive(group);
  const step = createCyclists(tracks);
  const groups = scooters.map((row) => ({ x: row[0] / 10, z: row[1] / 10, row, parked: null, level: NaN }));
  const solid = footprintGrid();
  for (const { x, z, row } of groups) {
    const angle = row[2] / 1000;
    solid.add({
      x, z, get y() { return surfaceAt(x, z, 0, 0); }, c: Math.cos(angle), s: Math.sin(angle),
      boxes: [{ x: 0, z: 0, halfLength: (Math.abs(row[3]) * scooterGroup.pitch) / 2 + 0.1, halfDepth: scooterGroup.halfLength }],
    });
  }
  publishFootprints("scooters", (x, z) => solid.near(x, z));
  const inactive = [];
  let riders = inactive, last = 0;
  const bodies = [];
  const frame = {};
  return {
    rack: batches.rack,
    begin: batches.begin,
    finish: batches.finish,
    // Moves the riders and returns them for the cars, which yield to them as
    // they do to anybody else on foot.
    step({ x, z, range }, { clock, vehicles }, cars, people) {
      if (!(range < riding)) {
        if (range < riding + radius && !last)
          step({ x, z, radius, cars, vehicles, people, preparing: true });
        riders = inactive;
        return riders;
      }
      Object.assign(frame, { x, z, radius, dt: clock - last, now: clock, cars, vehicles, people, snow: snowCover.value > 0 });
      last = clock;
      return (riders = step(frame));
    },
    // The people on the cycles that are drawn this frame, for the crowd.
    people(eye) {
      let count = 0;
      if (crowdDressed()) for (const r of riders) {
        const reach = r.scooter ? cycleReach.scooters : cycleReach.far, distance = Math.hypot(r.px - eye.x, r.pz - eye.z);
        if (distance > reach) continue;
        const p = seatRider(r);
        p.grip[3] *= Math.min(1, (reach - distance) / 15);
        bodies[count++] = p;
      }
      bodies.length = count;
      return bodies;
    },
    draw(eye) {
      for (const { ride: r } of bodies) {
        if (fleet.hidden(r.px, r.pz)) continue;
        if (batches.ride(r)) fleet.shade(r.matrix, footing.cycle, r.alpha, 0, 1 + Math.min(0.99, r.speed / 26), +r.scooter);
      }
      for (const group of groups) {
        if ((group.x - eye.x) ** 2 + (group.z - eye.z) ** 2 > cycleReach.scooters ** 2 || fleet.hidden(group.x, group.z)) continue;
        // Terrain may still arrive under them.
        const level = surfaceAt(group.x, group.z, 0, 0);
        group.parked ??= scootersAt(group.row);
        if (level !== group.level) {
          group.level = level;
          for (const s of group.parked) s.matrix = cycleMatrix(s.matrix ?? new Float32Array(16), s.x, s.z, s.dx, s.dz);
        }
        batches.park(group.parked);
      }
    },
  };
}
