import { isCoach } from "../domain/fleet-assets.js";
import { footprintBlocked } from "../domain/footprints.js";
import { bringsLoad } from "../domain/street-life.js";
import { shelterLayout } from "../domain/shelter.js";
import { insideShelter } from "../domain/street-stop.js";
import { displayedReport } from "../domain/report-window.js";
import {
  sameInstrumentRun,
  instrumentSample,
  stoppedSpeed,
} from "../domain/vehicle-instruments.js";
import { coaches } from "../domain/coach.js";
import { coachMount } from "../domain/coach-grade.js";
import { pedestrian } from "./pedestrian-state.js";
import { enterLane, strideOf } from "./walk-cycle.js";

const duration = 1.65;
const maxPavementGap = 1.58, wander = 3;
// Nobody at a stop is larger. With a woollen hat that is 1.92 m, below a door
// of 1.96 m.
const tallest = 1.045;
const smooth = (t) => {
  t = Math.min(1, Math.max(0, t));
  return t * t * (3 - 2 * t);
};
const dot = (x, z, c, s) => x * c + z * s;

// The display intentionally runs three seconds behind HFP. Only start crossing
// if already-buffered reports cover the *entire* step into the vestibule.
export function stableOpening(v, stream, time) {
  const first = displayedReport(v, stream);
  if (
    !first ||
    stream.pose !== v ||
    !(time >= first.time) ||
    !Number.isFinite(v.angle) ||
    v.doors !== 1 ||
    !stoppedSpeed(v.speed) ||
    // The picture goes its own way between the reports. It has to stand, too.
    v.pace > 0.02
  )
    return false;
  let previous;
  for (let i = stream.cursor; i < stream.points.length; i++) {
    const p = stream.points[i];
    if (
      !p ||
      !sameInstrumentRun(first, p) ||
      !Number.isFinite(p.time) ||
      (previous
        ? !(p.time > previous.time && p.time - previous.time <= 1.5)
        : time - p.time > 1.5) ||
      !Number.isFinite(p.angle) ||
      p.headingKnown === false ||
      !Number.isFinite(p.x) ||
      !Number.isFinite(p.z) ||
      p.doors !== 1 ||
      !stoppedSpeed(p.speed) ||
      // Fixes wander a little while a bus stands, and the picture ignores that.
      Math.hypot(p.x - first.x, p.z - first.z) > wander ||
      Math.cos(((p.angle - first.angle) * Math.PI) / 180) < 0.98
    )
      return false;
    if (p.time >= time + duration) return true;
    previous = p;
  }
  return false;
}

// Use the same path for collision probes and both directions of travel.
// Blend onto the coach's YXZ transform before the leading foot meets the
// sill. At the pavement end, stay on the original walking corridor.
function crossing(v, layout, world, bay, side, along) {
  const { floor, flank, landing } = layout.entrance;
  const mount = coachMount(v, layout, world.height, world.height(v.x, v.z));
  const point = {};
  // Complete the step with 40 cm left for the leading foot.
  const start = Math.min(side, flank + 1.12);
  const rise = start - flank - 0.4;
  return (f, pavement, out) => {
    const lateral = side + (landing - side) * f;
    const aft = bay + along * (1 - smooth(f / 0.33));
    const lift = smooth((start - lateral) / rise);
    mount(lateral, floor, aft, point, lift);
    out.px = v.x + point.x;
    out.pz = v.z + point.z;
    out.y = pavement + lift * (point.y - pavement);
  };
}

function platform(v, c, s, stops, layout) {
  for (const { x, z, angle, mode, code: id, services } of stops) {
    if (
      mode !== v.mode ||
      Math.abs(dot(x - v.x, z - v.z, -s, c)) > layout.length / 2 + 4.6
    )
      continue;
    const gap = dot(x - v.x, z - v.z, c, s) - layout.entrance.flank;
    // The stop faces the roadway. Reject the pole for the other direction.
    if (
      gap >= 0.52 &&
      gap < 2.22 &&
      s * Math.cos(angle) - c * Math.sin(angle) > 0.83 &&
      services.includes(v.line)
    )
      return id;
  }
  return null;
}

function safe(p, v, path, list, world) {
  const posts = world.obstacles(p.px, p.pz, 4, true);
  const probe = {};
  for (let i = 0; i <= 8; i++) {
    path(i / 8, 0, probe);
    const { px: x, pz: z } = probe;
    if (
      footprintBlocked(x, z, 0.4) ||
      Number.isFinite(world.roof(x, z)) ||
      Number.isFinite(world.roof(x + 0.4, z)) ||
      Number.isFinite(world.roof(x - 0.4, z)) ||
      Number.isFinite(world.roof(x, z + 0.4)) ||
      Number.isFinite(world.roof(x, z - 0.4))
    )
      return false;
    for (let j = 0; j < posts.length; j += 3)
      if (
        (x - p.px - posts[j]) ** 2 + (z - p.pz - posts[j + 1]) ** 2 <
        (posts[j + 2] + 0.42) ** 2
      )
        return false;
    for (const stop of world.stops) {
      const { x: u, z: w } = stop;
      if ((x - u) ** 2 + (z - w) ** 2 < 0.77 ** 2) return false;
      if (insideShelter(stop, x, z, shelterLayout.transfer)) return false;
    }
    for (const q of list)
      if (q !== p && (q.px - x) ** 2 + (q.pz - z) ** 2 < 0.78 ** 2)
        return false;
    for (const other of world.vehicles) {
      if (other === v || !isCoach(other.mode))
        continue;
      if (Math.abs(x - other.x) > 48 || Math.abs(z - other.z) > 48) continue;
      const a = (other.angle * Math.PI) / 180,
        dc = Math.cos(a),
        ds = Math.sin(a);
      const ahead = dot(x - other.x, z - other.z, ds, -dc);
      const layout =
        (other.mode === "bus" && world.busLayout) || coaches[other.mode];
      const half = layout.length / 2 + 0.6;
      if (
        ahead > -half &&
        ahead < half + duration * Math.max(0, other.speed || 0) &&
        Math.abs(dot(x - other.x, z - other.z, dc, ds)) <
          layout.width / 2 + 0.68
      )
        return false;
    }
    for (const car of world.cars) {
      const u = x - car.x,
        w = z - car.z;
      if (Math.abs(u) > 38 || Math.abs(w) > 38) continue;
      const ahead = dot(u, w, car.dx, car.dz);
      const half = (car.half || 2.6) + 0.58;
      if (
        ahead > -half &&
        ahead < half + duration * Math.max(0, car.speed || 0) + 3.5 &&
        Math.abs(dot(u, w, -car.dz, car.dx)) < 1.64
      )
        return false;
    }
  }
  return true;
}
export function candidate(v, list, world, used, released) {
  const layout = world.busLayout ?? coaches.bus;
  const angle = (v.angle * Math.PI) / 180,
    c = Math.cos(angle),
    s = Math.sin(angle);
  const origin = platform(v, c, s, world.stops, layout);
  if (!world.cars || !origin) return;
  for (const p of list) {
    if (
      used?.has(p) ||
      released?.includes(p) ||
      (p.locked && !p.boards) ||
      p.market ||
      // Nobody lets go of a hand or lifts a pram in at the front door.
      p.mate ||
      bringsLoad(p.prop) ||
      p.route ||
      p.seated ||
      p.riding ||
      p.size > tallest ||
      p.raise > 0.18 ||
      !p.dt ||
      !(p.length || p.boards) ||
      Math.abs(p.px - v.x) > layout.length / 2 + 1.6 ||
      Math.abs(p.pz - v.z) > layout.length / 2 + 1.6
    )
      continue;
    const side = dot(p.px - v.x, p.pz - v.z, c, s);
    const gap = side - layout.entrance.flank;
    // A sidewalk walker already alongside the bus. Never cross a traffic
    // lane, traverse a shelter, or pull in a walker from the far side.
    if (
      gap < 0.76 ||
      gap > maxPavementGap ||
      Math.abs(dot(p.dx, p.dz, c, s)) > 0.35
    )
      continue;
    for (const bay of layout.doors) {
      const along = dot(p.px - v.x, p.pz - v.z, -s, c) - bay;
      if (
        Math.abs(along) > Math.min(0.88, (gap - 0.32) * 0.84) ||
        along * dot(p.vx, p.vz, -s, c) > 0.17
      )
        continue;
      const path = crossing(v, layout, world, bay, side, along);
      if (!safe(p, v, path, list, world)) continue;
      const body = pedestrian({
        ...p,
        locked: true,
        ground: 0,
        vehicleMode: v.mode,
        vehicleId: v.id,
      });
      body.dir = p.dir + p.lean;
      return {
        v,
        layout,
        service: instrumentSample(v),
        origin,
        originX: v.x,
        originZ: v.z,
        p,
        body,
        side,
        along,
        bay,
        angle: body.dir,
        start: world.time,
        phase: p.phase,
        pace: p.walk,
        floor: world.height(p.px, p.pz) + p.raise,
      };
    }
  }
}

// Use a real walking corridor at the *new* stop. Intersect the line out
// of the door with an existing sidewalk, leaving room to turn either way.
// Never infer a pavement from the pole alone.
function exitLane(r, list, world, nearbySidewalks) {
  const { v, bay, layout } = r;
  const a = (v.angle * Math.PI) / 180,
    c = Math.cos(a),
    s = Math.sin(a);
  const stop = platform(v, c, s, world.stops, layout);
  if (!nearbySidewalks || !stop || stop === r.origin || !world.cars) return;
  const x = v.x - bay * s,
    z = v.z + bay * c;
  for (const lane of nearbySidewalks(x, z, layout.entrance.flank + maxPavementGap)) {
    if (
      lane.corridor.retired ||
      !(lane.length >= 6 && lane.raise <= 0.18) ||
      Math.abs(dot(lane.dx, lane.dz, c, s)) > 0.2
    )
      continue;
    const cross = c * lane.dz - s * lane.dx;
    const side = ((lane.x - x) * lane.dz - (lane.z - z) * lane.dx) / cross;
    const gap = side - layout.entrance.flank;
    if (!(gap >= 0.82 && gap <= maxPavementGap)) continue;
    const px = x + c * side,
      pz = z + s * side;
    const at = dot(px - lane.x, pz - lane.z, lane.dx, lane.dz);
    if (!(at >= 1 && at <= lane.length - 1)) continue;
    const direction = at < lane.length / 2 ? 1 : -1;
    const dx = lane.dx * direction,
      dz = lane.dz * direction;
    // Leave the curb in the direction with more space. Reject lanes
    // angled back into the bus and walkers approaching the landing.
    if (dot(dx, dz, c, s) < -0.06) continue;
    const floor = world.height(px, pz) + lane.raise;
    if (Math.abs(floor - world.height(v.x, v.z)) > 0.46) continue;
    if (
      list.some((q) => {
        if (Math.abs(q.px - px) > 6 || Math.abs(q.pz - pz) > 6) return false;
        const vx = q.vx || 0,
          vz = q.vz || 0;
        const t = Math.max(
          0,
          Math.min(
            duration,
            ((px - q.px) * vx + (pz - q.pz) * vz) / (vx * vx + vz * vz || 1),
          ),
        );
        return (
          (q.px + vx * t - px) ** 2 + (q.pz + vz * t - pz) ** 2 < 0.85 ** 2
        );
      })
    )
      continue;
    const path = crossing(v, layout, world, bay, side, 0);
    if (!safe({ px, pz }, v, path, list, world)) continue;
    return {
      start: world.time,
      phase: r.body.phase,
      along: 0,
      side,
      floor,
      x: direction > 0 ? lane.x : lane.x + lane.dx * lane.length,
      z: direction > 0 ? lane.z : lane.z + lane.dz * lane.length,
      dx,
      dz,
      corridor: lane.corridor,
      yaw: Math.atan2(dx, dz),
      length: lane.length,
      at: direction > 0 ? at : lane.length - at,
      raise: lane.raise,
    };
  }
}
function rejoin(q, lane, clock) {
  q.locked = false;
  q.vehicleMode = q.vehicleId = undefined;
  q.corridor = lane.corridor;
  q.ground = 1;
  q.attendance = 0;
  q.x = lane.x;
  q.z = lane.z;
  q.dx = lane.dx;
  q.dz = lane.dz;
  q.length = lane.length;
  q.offset = 0;
  q.raise = lane.raise;
  q.dir = q.yaw = lane.yaw;
  q.speed = 1.16;
  q.party = 0;
  q.tour = undefined;
  q.dwell = 0;
  q.rest = q.face = q.haste = q.run = 0;
  q.chase = undefined;
  enterLane(q, lane.at, clock);
  // Anchor the landing to the sidewalk even if the buffered vehicle
  // drifts a few centimetres or a frame was skipped during the step.
  q.lastAx = q.ax = q.px = lane.x + lane.at * lane.dx;
  q.lastAz = q.az = q.pz = lane.z + lane.at * lane.dz;
  q.time = clock;
}

export function advance(r, world) {
  const { v, body: q, bay, layout } = r;
  const { along, side, floor, phase, start } = r.exit ?? r;
  const angle = (v.angle * Math.PI) / 180;
  const t = Math.max(0, Math.min(1, (world.time - start) / duration));
  const travel = r.exit ? Math.max(0, (t - 0.22) / 0.78) : t;
  const progress = travel * travel * (3 - 2 * travel);
  const f = r.exit ? 1 - progress : progress;
  const yaw = -angle - Math.PI / 2;
  const delta = yaw - r.angle;
  q.dir =
    r.angle + Math.atan2(Math.sin(delta), Math.cos(delta)) * smooth(t / 0.36);
  if (r.exit) {
    const turn = r.exit.yaw - yaw - Math.PI;
    q.dir =
      yaw +
      Math.PI * smooth(t / 0.32) +
      Math.atan2(Math.sin(turn), Math.cos(turn)) * smooth((t - 0.72) / 0.28);
  }
  crossing(v, layout, world, bay, side, along)(f, floor, q);
  q.walk =
    (1 - smooth((t - 0.72) / 0.28)) *
    (r.pace + (0.79 - r.pace) * smooth(t / 0.35));

  if (r.exit) q.walk = smooth((t - 0.16) / 0.27);
  q.phase =
    (phase +
      (progress * (side - layout.entrance.landing)) / strideOf(q)) %
    1;
  q.ax = q.px;
  q.az = q.pz;
  return q;
}

export function transfers() {
  const released = [],
    aboard = new Map();
  let next = 0,
    used = new WeakSet(),
    live = false;

  // Run even when the street is offscreen. The local pose list may omit
  // a valid stream, so consult its latest report before expiring a rider.
  function begin(world) {
    if (!world.online) {
      if (live) {
        live = false;
        used = new WeakSet();
        aboard.clear();
        released.length = next = 0;
      }
      return;
    }
    live = true;
    for (let i = released.length - 1; i >= 0; i--) {
      if (released[i].corridor?.retired) released.splice(i, 1);
    }
    for (const [v, r] of aboard) {
      // A tile can retire while the passenger is crossing the threshold.
      if (r.exit?.corridor.retired) r.exit = undefined;
      const stream = world.history(v.id, true);
      if (
        stream?.pose !== v ||
        !sameInstrumentRun(r.service, v) ||
        world.time < (r.exit?.start ?? r.start) - 0.2 ||
        world.time - Math.max(v.time, stream.points.at(-1)?.time ?? -Infinity) >
          12
      ) {
        aboard.delete(v);
        used.delete(r.p);
      }
    }
  }

  function step(list, world, nearbySidewalks) {
    if (!live) return;
    if (world.open.length && (world.time >= next || world.time < next - 1)) {
      next = world.time + 0.22;
      for (const v of world.open) {
        const rider = aboard.get(v);
        if (rider) {
          if (
            !rider.exit &&
            world.time - rider.start >= duration &&
            (v.x - rider.originX) ** 2 + (v.z - rider.originZ) ** 2 > 45 ** 2 &&
            stableOpening(v, world.history(v.id, true), world.time)
          ) {
            rider.exit = exitLane(rider, list, world, nearbySidewalks);
          }
          continue;
        }
        if (aboard.size >= 8 || released.length + aboard.size >= 16) continue;
        if (
          !world.vehicles.includes(v) ||
          !stableOpening(v, world.history(v.id, true), world.time)
        )
          continue;
        const r = candidate(v, list, world, used, released);
        if (!r) continue;
        aboard.set(v, r);
        used.add(r.p);
        list.splice(list.indexOf(r.p), 1);
      }
    }
    for (const [v, r] of aboard) {
      if (!world.vehicles.includes(v)) continue;
      const body = advance(r, world);
      if (r.exit && world.time - r.exit.start >= duration) {
        rejoin(body, r.exit, world.clock);
        released.push(body);
        aboard.delete(v);
      }
      list.push(body);
    }
  }
  return {
    begin,
    step,
    released,
    get used() {
      return used;
    },
  };
}
