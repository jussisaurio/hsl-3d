import { coachGrade } from "./cab-view.js";
import { pedestrian } from "./pedestrian-state.js";

// Model space before the vehicle's right-hand traffic mirror has doors on
// negative X. These are the two authored door centres, measured aft.
const step = 12.34 / 9;
const bays = [-4 * step, step];
const duration = 1.65;
const smooth = (t) => {
  t = Math.min(1, Math.max(0, t));
  return t * t * (3 - 2 * t);
};
const dot = (x, z, c, s) => x * c + z * s;

// The display intentionally runs three seconds behind HFP. Only start crossing
// if already-buffered reports cover the *entire* step into the vestibule.
export function stableOpening(v, stream, time) {
  if (
    !stream || !Number.isFinite(time) || !Number.isFinite(v.angle) ||
    stream.pose !== v ||
    v.doors !== 1 ||
    !Number.isFinite(v.speed) ||
    !(v.speed >= 0 && v.speed <= 0.35)
  )
    return false;
  let previous = time;
  for (let i = stream.cursor; i < stream.points.length; i++) {
    const p = stream.points[i];
    if (
      p.line !== v.line || !Number.isFinite(p.time) || !Number.isFinite(p.angle) ||
      !Number.isFinite(p.x) || !Number.isFinite(p.z) ||
      p.doors !== 1 ||
      !Number.isFinite(p.speed) ||
      p.speed < 0 ||
      p.speed > 0.35 ||
      Math.hypot(p.x - v.x, p.z - v.z) > 0.12 ||
      Math.cos(((p.angle - v.angle) * Math.PI) / 180) < 0.99985 ||
      Math.abs(previous - p.time) > 1.5
    )
      return false;
    if (p.time >= time + duration) return true;
    previous = p.time;
  }
  return false;
}
function platform(v, c, s, stops) {
  for (const [x, z, angle, flags, , , lines] of stops) {
    if (flags & 1 || Math.abs(x - v.x) > 11 || Math.abs(z - v.z) > 11) continue;
    const side = dot(x - v.x, z - v.z, c, s);
    // The stop faces the roadway. Reject the pole for the other direction.
    if (
      side >= 1.8 &&
      side < 3.5 &&
      s * Math.cos(angle) - c * Math.sin(angle) > 0.83 &&
      lines.split(" ").includes(v.line)
    )
      return true;
  }
  return false;
}

function safe(p, v, c, s, bay, side, along, list, world) {
  const posts = world.obstacles(p.px, p.pz, 4, true);
  for (let i = 0; i <= 8; i++) {
    const f = i / 8;
    const lateral = side + (0.68 - side) * f;
    const aft = bay + along * (1 - smooth(f / 0.33));
    const x = v.x + lateral * c - aft * s,
      z = v.z + lateral * s + aft * c;
    if (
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
    for (const [u, w, a, flags, , , , sx, sz] of world.stops) {
      if ((x - u) ** 2 + (z - w) ** 2 < 0.77 ** 2) return false;
      if (flags & 2 && Math.abs(x - sx) < 3 && Math.abs(z - sz) < 3) {
        const cos = Math.cos(a),
          sin = Math.sin(a);
        if (
          Math.abs(dot(x - sx, z - sz, cos, sin)) < 2.43 &&
          Math.abs(dot(x - sx, z - sz, -sin, cos)) < 1.13
        )
          return false;
      }
    }
    for (const q of list)
      if (q !== p && (q.px - x) ** 2 + (q.pz - z) ** 2 < 0.78 ** 2)
        return false;
    for (const other of world.vehicles) {
      if (other === v || (other.mode !== "tram" && other.mode !== "bus"))
        continue;
      if (Math.abs(x - other.x) > 48 || Math.abs(z - other.z) > 48) continue;
      const a = (other.angle * Math.PI) / 180,
        dc = Math.cos(a),
        ds = Math.sin(a);
      const ahead = dot(x - other.x, z - other.z, ds, -dc);
      const half = other.mode === "tram" ? 15 : 7;
      if (
        ahead > -half &&
        ahead < half + duration * Math.max(0, other.speed || 0) &&
        Math.abs(dot(x - other.x, z - other.z, dc, ds)) < 1.88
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
export function candidate(v, list, world, used) {
  const angle = (v.angle * Math.PI) / 180,
    c = Math.cos(angle),
    s = Math.sin(angle);
  if (!world.cars || !platform(v, c, s, world.stops)) return;
  for (const p of list) {
    if (
      used?.has(p) ||
      p.locked ||
      p.market ||
      p.route ||
      p.seated ||
      p.riding ||
      p.size > 0.972 ||
      p.raise > 0.18 ||
      !p.dt ||
      !p.length ||
      Math.abs(p.px - v.x) > 8 ||
      Math.abs(p.pz - v.z) > 8
    )
      continue;
    const side = dot(p.px - v.x, p.pz - v.z, c, s);
    // A sidewalk walker already alongside the bus. Never cross a traffic
    // lane, traverse a shelter, or pull in a walker from the far side.
    if (side < 2.04 || side > 2.86 || Math.abs(dot(p.dx, p.dz, c, s)) > 0.35)
      continue;
    for (const bay of bays) {
      const along = dot(p.px - v.x, p.pz - v.z, -s, c) - bay;
      if (
        Math.abs(along) > Math.min(0.88, (side - 1.6) * 0.84) ||
        along * dot(p.vx, p.vz, -s, c) > 0.17
      )
        continue;
      if (!safe(p, v, c, s, bay, side, along, list, world)) continue;
      const body = pedestrian({ ...p, locked: true, ground: 0 });
      body.dir = p.dir + p.lean;
      return {
        v,
        line: v.line,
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

export function advance(r, world) {
  const { v, body: q, bay, along, side } = r;
  const angle = (v.angle * Math.PI) / 180,
    c = Math.cos(angle),
    s = Math.sin(angle);
  const t = Math.max(0, Math.min(1, (world.time - r.start) / duration));
  const f = t * t * (3 - 2 * t);
  const lateral = side + (0.68 - side) * f,
    aft = bay + along * (1 - smooth(f / 0.33));
  const yaw = -angle - Math.PI / 2;
  const delta = yaw - r.angle;
  q.dir =
    r.angle + Math.atan2(Math.sin(delta), Math.cos(delta)) * smooth(t / 0.36);
  const grade = coachGrade(
    v,
    -angle,
    12.8,
    world.height,
    world.height(v.x, v.z),
  );
  const floor =
    grade.level +
    0.651 +
    lateral * Math.sin(grade.bank) -
    aft * Math.sin(grade.slope);
  // Raise before the leading foot reaches the yellow sill.
  const lift = smooth(
    (Math.min(side, 2.4) - lateral) / Math.min(0.78, side - 1.68),
  );
  q.y = r.floor + (floor - r.floor) * lift;
  const x = v.x + lateral * c - aft * s,
    z = v.z + lateral * s + aft * c;
  q.walk =
    (1 - smooth((t - 0.72) / 0.28)) *
    (r.pace + (0.79 - r.pace) * smooth(t / 0.35));

  q.phase = (r.phase + (f * (side - 0.68)) / (1.27 * q.size)) % 1;
  q.ax = q.px = x;
  q.az = q.pz = z;
  return q;
}

export function transfers() {
  const aboard = new Map(),
    used = new WeakSet();
  let next = 0;
  function update(list, eye, world) {
    if (!world.live) {
      aboard.clear();
      return;
    }
    if (world.open.length && (world.time >= next || world.time < next - 1)) {
      next = world.time + 0.22;
      for (const v of world.open) {
        if (aboard.size >= 8) break;
        if (
          aboard.has(v) ||
          !world.vehicles.includes(v) ||
          !stableOpening(v, world.history(v.id, true), world.time)
        )
          continue;
        const r = candidate(v, list, world, used);
        if (!r) continue;
        aboard.set(v, r);
        used.add(r.p);
        list.splice(list.indexOf(r.p), 1);
      }
    }
    for (const [v, r] of aboard) {
      if (
        world.history(v.id, true)?.pose !== v ||
        r.line !== v.line ||
        world.time - v.time > 12 ||
        !world.vehicles.includes(v) ||
        (v.x - eye.x) ** 2 + (v.z - eye.z) ** 2 > 140 ** 2 ||
        world.time < r.start - 0.2
      ) {
        aboard.delete(v);
        continue;
      }
      // The street list is distance-sorted and already capped. Preserve
      // the nearby rider when another walker enters a full batch.
      const body = advance(r, world);
      body.distance = (body.px - eye.x) ** 2 + (body.pz - eye.z) ** 2;
      const last = list.at(-1);
      if (list.length === world.capacity) {
        if (last.distance <= body.distance) continue;
        list.pop();
      }
      let i = list.length;
      while (i && list[i - 1].distance > body.distance) i--;
      for (let j = list.length; j > i; j--) list[j] = list[j - 1];
      list[i] = body;
    }
  }
  update.used = used;
  return update;
}
