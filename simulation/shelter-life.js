import { shelterLayout } from "../domain/shelter.js";
import { thigh, shin as shinLength, setLeg } from "../domain/pedestrian-rig.js";
import { benchSeed } from "../domain/street.js";
import { observeArrival } from "./bench.js";
import { pedestrian } from "./pedestrian-state.js";
import { attendance } from "../domain/attendance.js";
const { roof, slab, bench, walker } = shelterLayout;
const cell = (x, z) => Math.floor(x / 12) + 65536 * Math.floor(z / 12);

function occupants(row, { x, z, c, s }) {
  const seats = [];
  const { code, angle } = row;
  let seed = benchSeed(code);
  if (!seed) return [];
  const rank = seed;
  let index = 0;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const probability = rand();
  // A single rider also occupies a proper seat, clear of the divider.
  const positions =
    probability < 0.19
      ? bench.seats
      : [bench.seats[Math.floor(rand() * bench.seats.length)]];
  for (const u of positions) {
    const px = x + u * c - bench.seatZ * s,
      pz = z + u * s + bench.seatZ * c;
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
      y: 0,
      dir: Math.PI - angle,
      phase: rand(),
      size: 0.908 + rand() * 0.13,
      skin: Math.sqrt(rand()),
      hair: rand(),
      choice: rand(),
    });
    person.bench = {
      row,
      c,
      s,
      lines: row.services,
      last: -Infinity,
      pose: { turn: 0, focus: 0, open: 0 },
    };
    seats.push(person);
  }
  return seats;
}

// Each platform owns its obstacle grid and the riders waiting at its poles.
// Rebuilding the label atlas must never reset a rider's arrival reaction.
export function createShelterLife() {
  let previous, prepared,
    grid = new Map(),
    roofs = [],
    seats = [],
    benches = new Map();
  function layout(rows) {
    const nextGrid = new Map(),
      nextRoofs = [],
      nextSeats = [],
      nextBenches = new Map();
    const shelters = (rows ?? [])
      .filter((row) => row.shelter)
      .sort((a, b) => (a.code < b.code ? -1 : a.code > b.code ? 1 : 0));
    for (const row of shelters) {
      const { angle, shelter } = row;
      const { x, z } = shelter;
      const item = {
        x,
        z,
        c: Math.cos(angle),
        s: Math.sin(angle),
        base: -0,
      };
      nextRoofs.push(item);
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++) {
          const key = cell(x, z) + i + j * 65536;
          if (!nextGrid.has(key)) nextGrid.set(key, []);
          nextGrid.get(key).push(item);
        }
      if (!shelter.bench) continue;
      const people = benches.get(row) ?? occupants(row, item);
      nextBenches.set(row, people);
      if (people.length) nextSeats.push({ people, item });
    }
    return {
      rows, grid: nextGrid, roofs: nextRoofs, benches: nextBenches,
      occupied: nextSeats, people: nextSeats.flatMap((bench) => bench.people),
    };
  }
  // The register keeps this exact list until either the query or a page
  // changes. Nothing in the plan is published until we know the heights.
  function prepareShelters(rows) {
    if (!previous && !prepared) prepared = layout(rows);
  }
  function placeShelters(rows, height) {
    if (previous === rows) return;
    const plan = prepared && prepared.rows === rows ? prepared : layout(rows);
    prepared = undefined;
    for (const item of plan.roofs) item.base = height(item.x, item.z);
    // Finish every height lookup before moving anyone already seated.
    for (const { people, item } of plan.occupied)
      for (const person of people) person.y = item.base + slab.top;
    seats = plan.people;
    benches = plan.benches;
    roofs = plan.roofs;
    grid = plan.grid;
    previous = rows;
  }
  function collectSeats(list, coat, x, z, radius, level = 1, world, clock) {
    for (const p of seats) {
      if (p.attendance >= level) continue;
      if ((p.ax - x) ** 2 + (p.az - z) ** 2 > radius * radius) continue;
      p.coat = coat[Math.floor(p.choice * coat.length)];
      if (world?.vehicles) observeArrival(p.bench, p, world, clock);
      list.push(p);
    }
  }
  function skirtShelter(p) {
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
      const reach = roof.halfLength * aligned + roof.halfDepth * cross + 0.4;
      const width = roof.halfLength * cross + roof.halfDepth * aligned + 0.42;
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
  return {
    get canPrepare() { return !previous && !prepared; },
    prepareShelters,
    placeShelters,
    collectSeats,
    skirtShelter,
    get roofs() {
      return roofs;
    },
  };
}

export function sit(p, out) {
  // Bench top 57 cm, floor 7.4 cm. Fix pelvis height independently
  // of stature and solve hip flexion for two different ankle positions.
  const pelvis = (p.seat || bench.top - slab.top) / p.size + 0.099;
  out.lift = pelvis - 0.93;
  for (let leg = 0; leg < 2; leg++) {
    const shin = leg ? -0.268 : 0.096;
    const hip = -Math.acos(
      (pelvis - 0.078 - shinLength * Math.cos(shin)) / thigh,
    );
    setLeg(out.angles, leg, hip, shin - hip, -shin);
  }
}
export function clearShelter(p) {
  if (!p.shelters || p.raise > 0.42) return;
  for (const { x, z, c, s } of p.shelters) {
    const u = (p.px - x) * c + (p.pz - z) * s,
      v = (p.pz - z) * c - (p.px - x) * s;
    const du = walker.halfLength - Math.abs(u),
      dv = walker.halfDepth - Math.abs(v);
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
