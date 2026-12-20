import { benchSeed } from "./domain/street.js";
import { observeArrival } from "./simulation/bench.js";
import { pedestrian } from "./simulation/pedestrian-state.js";
import { attendance } from "./crowd-hours.js";
// Fixed geometry in the same local axes as stops.js. Rebuild only with
// the stop batches. Keep the chosen side independent of gait and camera.
export const shelterRoofs = [];
const grid = new Map(),
  seats = [];
const cell = (x, z) => Math.floor(x / 12) + 65536 * Math.floor(z / 12);
export function placeShelters(rows, height) {
  grid.clear();
  shelterRoofs.length = 0;
  seats.length = 0;
  for (const row of rows) {
    const { angle, code, shelter } = row;
    if (!shelter) continue;
    const { x, z } = shelter;
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const item = { x, z, c, s, base: height(x, z) };
    shelterRoofs.push(item);
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const key = cell(x, z) + i + j * 65536;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(item);
      }
    if (!shelter.bench) continue;
    let seed = benchSeed(code);
    if (!seed) continue;
    const rank = seed;
    let index = 0;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const probability = rand();
    for (const u of probability < 0.19
      ? [-0.194, 1.008]
      : [0.121 + rand() * 0.687]) {
      const px = x + u * c - 0.174 * s,
        pz = z + u * s + 0.174 * c;
      const person = pedestrian({
        attendance: attendance(rank + index++),
        seated: true,
        locked: true,
        walk: 0,
        dx: 0,
        dz: 0,
        vx: 0,
        vz: 0,
        dt: 0,
        px,
        pz,
        ax: px,
        az: pz,
        raise: 0,
        ground: 0,
        y: item.base + 0.074,
        dir: Math.PI - angle,
        phase: rand(),
        size: 0.908 + rand() * 0.13,
        skin: Math.sqrt(rand()),
        hair: rand(),
        choice: rand(),
      });
      // Seated people have no carried prop. Reuse its four instance lanes.
      person.grip = new Float32Array(4);
      person.bench = { row, c, s, lines: row.services, last: -Infinity };
      seats.push(person);
    }
  }
}
export function collectSeats(list, coat, eye, x, z, radius, level = 1, world, clock) {
  for (const p of seats) {
    if (p.attendance >= level) continue;
    if ((p.ax - x) ** 2 + (p.az - z) ** 2 > radius * radius) continue;
    p.distance = (p.ax - eye.x) ** 2 + (p.az - eye.z) ** 2 + (p.y - eye.y) ** 2;
    p.coat = coat[Math.floor(p.choice * coat.length)];
    if (world?.vehicles && p.distance < 55 ** 2)
      observeArrival(p.bench, p, world, clock);
    list.push(p);
  }
}
export function sit(p) {
  // Bench top 57 cm, floor 7.4 cm. Fix pelvis height independently
  // of stature and solve hip flexion for two different ankle positions.
  const pelvis = (0.57 - 0.074) / p.size + 0.099;
  p.lift = pelvis - 0.93;
  for (let leg = 0; leg < 2; leg++) {
    const shin = leg ? -0.268 : 0.096;
    const hip = -Math.acos((pelvis - 0.078 - 0.411 * Math.cos(shin)) / 0.441);
    const i = leg * 3;
    p.angles[i] = hip;
    p.angles[i + 1] = shin - hip;
    p.angles[i + 2] = -shin;
  }
}
export function skirtShelter(p) {
  const nearby = grid.get(cell(p.ax, p.az));
  p.shelters = nearby;
  if (!nearby || p.raise > 0.42) return;
  for (const { x, z, c, s } of nearby) {
    const u = p.ax - x,
      v = p.az - z;
    if (u * u + v * v > 100) continue;
    const along = u * p.dx + v * p.dz,
      side = u * p.dz - v * p.dx;
    const aligned = Math.abs(p.dx * c + p.dz * s),
      cross = Math.abs(p.dz * c - p.dx * s);
    const reach = 2.1 * aligned + 0.71 * cross + 0.4;
    const width = 2.1 * cross + 0.71 * aligned + 0.42;
    const gap = width - Math.abs(side);
    if (gap <= 0) continue;
    const t = Math.max(
      0,
      Math.min(1, 1 - (Math.abs(along) - reach) / (2.3 + gap * 1.35)),
    );
    const shift = (side < -0.0001 ? -1 : 1) * gap * t * t * (3 - 2 * t);
    p.ax += p.dz * shift;
    p.az -= p.dx * shift;
  }
  if (!p.dt) {
    p.px = p.ax;
    p.pz = p.az;
  }
}
export function clearShelter(p) {
  if (!p.shelters || p.raise > 0.42) return;
  for (const { x, z, c, s } of p.shelters) {
    const u = (p.px - x) * c + (p.pz - z) * s,
      v = (p.pz - z) * c - (p.px - x) * s;
    const du = 2.41 - Math.abs(u),
      dv = 1.03 - Math.abs(v);
    if (du <= 0 || dv <= 0) continue;
    if (du < dv) {
      p.px += Math.sign(u) * du * c;
      p.pz += Math.sign(u) * du * s;
    } else {
      p.px -= Math.sign(v || 1) * dv * s;
      p.pz += Math.sign(v || 1) * dv * c;
    }
  }
}
