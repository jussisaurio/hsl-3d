import { Group } from "three";
import { assetFetch as fetch } from "./asset-url.js";
import { uploadSlot } from "./uploads.js";
import { footing } from "./domain/road-footings.js";
import { scooterGroup } from "./domain/parking.js";
import { footprintGrid, publishFootprints } from "./domain/footprints.js";
import { cycleMatrix, cycleReach, cycles } from "./cycles.js";
import { createCyclists, makeCyclists } from "./simulation/cyclists.js";
import { laneSeed, stream } from "./simulation/street-random.js";
import { snowCover } from "./snow.js";
import { heightAt } from "./terrain.js";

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

const riding = 520; // metres from the street to the camera
export async function streetCycles(fleet, primed) {
  const { paths, scooters } = await fetch("/cycling.json").then((r) => r.json());
  // Nothing here is urgent, so no frame gets more than a small part of it.
  const tracks = [];
  for (let i = 0; i < paths.length; i += 60) {
    await uploadSlot(32);
    tracks.push(...makeCyclists(paths.slice(i, i + 60)));
  }
  await uploadSlot(32);
  const group = new Group(), batches = cycles(group);
  await primed(group);
  fleet.group.add(group);
  const step = createCyclists(tracks);
  const groups = scooters.map((row) => ({ x: row[0] / 10, z: row[1] / 10, row, parked: null, level: NaN }));
  const solid = footprintGrid();
  for (const { x, z, row } of groups) {
    const angle = row[2] / 1000;
    solid.add({
      x, z, get y() { return heightAt(x, z); }, c: Math.cos(angle), s: Math.sin(angle),
      boxes: [{ x: 0, z: 0, halfLength: (Math.abs(row[3]) * scooterGroup.pitch) / 2 + 0.1, halfDepth: scooterGroup.halfLength }],
    });
  }
  publishFootprints("scooters", (x, z) => solid.near(x, z));
  let riders = [], last = 0;
  const frame = {};
  return {
    rack: batches.rack,
    begin: batches.begin,
    finish: batches.finish,
    // Moves the riders and returns them for the cars, which yield to them as
    // they do to anybody else on foot.
    step({ x, z, range }, { clock, vehicles }, cars, people) {
      if (!(range < riding)) {
        riders = [];
        return riders;
      }
      Object.assign(frame, { x, z, radius: cycleReach.far + 40, dt: clock - last, now: clock, cars, vehicles, people, snow: snowCover.value > 0 });
      last = clock;
      return (riders = step(frame));
    },
    draw(eye) {
      for (const r of riders) {
        if (fleet.hidden(r.px, r.pz)) continue;
        const matrix = batches.ride(r);
        if (matrix) fleet.shade(matrix, footing.cycle, r.alpha, 0, 1 + Math.min(0.99, r.speed / 26));
      }
      for (const group of groups) {
        if ((group.x - eye.x) ** 2 + (group.z - eye.z) ** 2 > cycleReach.scooters ** 2 || fleet.hidden(group.x, group.z)) continue;
        // Terrain may still arrive under them.
        const level = heightAt(group.x, group.z);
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
