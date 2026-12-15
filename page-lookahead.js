import { sample } from "./timeline.js";

// A vehicle-mounted camera follows reports already in the playback buffer.
// Otherwise extrapolate sustained motion along a matching route or straight.
export function motionForecast() {
  const peek = {},
    pose = {};
  let prev,
    vx = 0,
    vz = 0;
  return (now, x, z, ride, path, lead = 0.85, stream, time) => {
    const last = prev;
    prev = { now, x, z, id: ride?.id };
    const dt = (now - last?.now) / 1000;
    if (!last || dt <= 0 || dt > 0.6 || last.id !== prev.id) {
      vx = vz = 0;
      return;
    }
    const u = (x - last.x) / dt,
      v = (z - last.z) / dt;
    const steady =
      u * vx + v * vz > 0.85 * Math.hypot(u, v) * Math.hypot(vx, vz);
    vx = u;
    vz = v;
    // Keep velocity current for a smooth return to the route fallback.
    // Sampling advances a private cursor. Rail alignment has already shifted
    // the current pose, so translate by the change between raw fixes.
    if (stream) {
      const t = Math.min(time + 2.5, stream.points.at(-1).time);
      peek.points = stream.points;
      peek.cursor = stream.cursor;
      if (
        t - time >= 0.75 &&
        sample(peek, t, false, pose) &&
        pose.line === ride.line
      ) {
        const raw = stream.railBuffer;
        const dx = pose.x - (raw?.rawX ?? ride.x),
          dz = pose.z - (raw?.rawZ ?? ride.z);
        const d = Math.hypot(dx, dz);
        if (d >= 5 && d <= 145 && d <= 60 * (t - time))
          return {
            x: x + dx,
            z: z + dz,
            turn:
              (((raw?.rawAngle ?? ride.angle) - pose.angle) * Math.PI) / 180,
          };
        return;
      }
    }
    const speed = Math.hypot(u, v);
    if (!steady || speed < (ride ? 2 : 12) || speed > (ride ? 60 : 450)) return;
    const length = Math.min(145, speed * (ride ? 2.5 : lead));
    const dx = u / speed,
      dz = v / speed;
    const line = ride && path?.line;
    if (line) {
      let best = 25 ** 2,
        segment,
        sx,
        sz;
      for (let i = 1; i < line.length; i++) {
        const a = line[i - 1],
          b = line[i];
        const ax = b[0] - a[0],
          az = b[1] - a[1];
        const dot = ax * dx + az * dz;
        if (dot <= 0 || dot * dot < 0.36 * (ax * ax + az * az)) continue;
        const t = Math.max(
          0,
          Math.min(
            1,
            ((x - a[0]) * ax + (z - a[1]) * az) / (ax * ax + az * az),
          ),
        );
        const px = a[0] + t * ax,
          pz = a[1] + t * az;
        const d = (px - x) ** 2 + (pz - z) ** 2;
        if (d < best) {
          best = d;
          segment = i;
          sx = px;
          sz = pz;
        }
      }
      if (segment) {
        let remaining = length,
          px = sx,
          pz = sz;
        for (let i = segment; i < line.length; i++) {
          const ax = line[i][0] - px,
            az = line[i][1] - pz;
          const n = Math.hypot(ax, az);
          if (n >= remaining)
            return {
              x: x + px - sx + (ax * remaining) / n,
              z: z + pz - sz + (az * remaining) / n,
            };
          remaining -= n;
          px = line[i][0];
          pz = line[i][1];
        }
        return;
      }
    }
    return { x: x + length * dx, z: z + length * dz };
  };
}

// A dive can leave the map focus stationary while the eye and the
// visible foreground move. Only project sustained, straight descents.
// Fly speed scales with distance, so equal time steps shrink the
// remaining range geometrically rather than by a fixed number of metres.
export function descentForecast() {
  // Alternate snapshots so sustained flight creates no pose objects.
  const a = {},
    b = {},
    forecast = {};
  let prev;
  return (now, x, z, distance, camera, lead) => {
    if (!camera) {
      prev = undefined;
      return;
    }
    const m = camera.matrixWorld.elements,
      eye = camera.position;
    const last = prev;
    prev = last === a ? b : a;
    prev.now = now;
    prev.x = x;
    prev.z = z;
    prev.distance = distance;
    prev.eyeX = eye.x;
    prev.eyeY = eye.y;
    prev.eyeZ = eye.z;
    prev.backX = m[8];
    prev.backY = m[9];
    prev.backZ = m[10];
    prev.down = false;
    if (!last) return;
    const dt = (now - last.now) * 0.001;
    if (
      dt <= 0 ||
      dt > 0.6 ||
      distance >= last.distance ||
      eye.y >= last.eyeY ||
      m[8] * last.backX + m[9] * last.backY + m[10] * last.backZ < 0.9999
    )
      return;
    const dx = eye.x - last.eyeX,
      dy = eye.y - last.eyeY,
      dz = eye.z - last.eyeZ;
    const step = Math.hypot(dx, dy, dz);
    const rate = Math.log(distance / last.distance) / dt;
    if (
      rate < -1.2 ||
      rate > -0.08 ||
      step / dt > last.distance * 1.1 ||
      -(m[8] * dx + m[9] * dy + m[10] * dz) < 0.98 * step
    )
      return;
    prev.down = true;
    if (!last.down) return;
    const k = Math.min(
      145 / step,
      (distance * Math.expm1(rate * lead)) / (distance - last.distance),
    );
    forecast.fast = rate < -0.75;
    forecast.x = x + (x - last.x) * k;
    forecast.z = z + (z - last.z) * k;
    forecast.distance = distance + (distance - last.distance) * k;
    forecast.dx = dx * k;
    forecast.dy = dy * k;
    forecast.dz = dz * k;
    return forecast;
  };
}

// A single speculative pair across all tiles. No decode or texture
// allocation until demand adopts it. Limit waste after a wrong turn.
export function pageLookahead() {
  let pending,
    candidate,
    blockedUntil = 0,
    busy = 0;
  function cancel(now) {
    pending.controller.abort();
    pending = null;
    blockedUntil = now + 10000;
  }
  return {
    demand(start) {
      busy += start ? 1 : -1;
    },
    take(page) {
      if (pending?.page !== page) return;
      const task = pending.task;
      pending = null;
      return task;
    },
    discard(state) {
      if (pending?.state === state) cancel(performance.now());
      if (candidate?.state === state) candidate = null;
    },
    update(now, state, page, read, deferred = false, fast = false) {
      if (
        pending &&
        (now - pending.time > 25000 ||
          (now - pending.time > 4000 && !pending.ready))
      )
        cancel(now);
      // Continuous gestures defer alternate detail scans. Absence of a
      // scan cannot confirm or reject a page. A stopped camera, reversal
      // or demand still clears the candidate on the intervening tick.
      if (deferred && !busy && candidate && now - candidate.time <= 550) {
        if (!candidate.confirmed || !fast) return;
        ({ state, page } = candidate);
      }
      if (!page || busy || pending || now < blockedUntil) {
        candidate = null;
        return;
      }
      if (candidate?.page !== page || now - candidate.time > 550) {
        candidate = { page, state, time: now };
        return;
      }
      // A quick dive can end within one scan. Require continued descent
      // on the intervening tile tick before starting a speculative fetch.
      if (fast && !candidate.confirmed) {
        candidate.confirmed = true;
        candidate.time = now;
        return;
      }
      candidate = null;
      const controller = new AbortController();
      const request = (pending = { state, page, controller, time: now });
      request.task = read(page, state, controller.signal)
        .then((result) => {
          request.ready = true;
          return result;
        })
        .catch(() => {
          if (pending === request) cancel(performance.now());
          // Demand can retry normally even if it adopted this request.
          return null;
        });
    },
  };
}
