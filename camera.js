import { passageCeiling } from "./passage.js";

// Intersect the pointer ray with the ground for a unit camera distance.
// Near the horizon fall back to a bounded offset to avoid large camera jumps.
export function groundOffset(px, py, w, h, yaw, el, fov) {
  const scale = (2 * Math.tan((fov * Math.PI) / 360)) / h;
  const u = (px - w / 2) * scale,
    v = (py - h / 2) * scale;
  const depth = Math.max(0.15, Math.sin(el) + v * Math.cos(el));
  const right = (u * Math.sin(el)) / depth,
    forward = v / depth;
  return [
    right * Math.cos(yaw) + forward * Math.sin(yaw),
    forward * Math.cos(yaw) - right * Math.sin(yaw),
  ];
}

export function wheelInput(mac) {
  let last = -Infinity,
    mode;
  return (e, looking = false) => {
    const dt = e.timeStamp - last;
    last = e.timeStamp;
    if (e.ctrlKey) mode = "pinch";
    else if (e.altKey) mode = "orbit";
    else if (dt > 140 || !mode || mode === "pinch") {
      // macOS trackpads emit pixel deltas, including native momentum.
      // Keep classification stable through the whole scroll burst.
      const stepped =
        e.deltaMode !== 0 ||
        (!e.deltaX &&
          Math.abs(e.deltaY) >= 100 &&
          (e.deltaY % 100 === 0 || e.deltaY % 120 === 0));
      mode = mac && !stepped ? "pan" : "wheel";
    }
    // Horizontal pixel deltas also identify precision touchpads when
    // the browser masks the platform or the first delta looked stepped.
    if (looking && (mode === "pan" ||
        (mode === "wheel" && e.deltaMode === 0 && e.deltaX))) mode = "look";
    return mode;
  };
}

// Compare successive two-contact frames. Cross/dot keeps twists continuous
// through the atan2 branch cut, and translation moves only the midpoint.
export function twoFingerMotion(a, b, c, d) {
  const ax = b.clientX - a.clientX,
    ay = b.clientY - a.clientY;
  const bx = d.clientX - c.clientX,
    by = d.clientY - c.clientY;
  const before = Math.hypot(ax, ay),
    after = Math.hypot(bx, by);
  if (Math.min(before, after) < 2) return null;
  return {
    rotation: Math.atan2(ax * by - ay * bx, ax * bx + ay * by),
    scale: before / after,
    startX: (a.clientX + b.clientX) / 2,
    startY: (a.clientY + b.clientY) / 2,
    endX: (c.clientX + d.clientX) / 2,
    endY: (c.clientY + d.clientY) / 2,
  };
}

// Use the same footprint for sweeping and final roof clearance. The map
// stores roof heights in 2 m cells, so a fast drag must test intermediate
// points as well as the destination.
export function roofFloor(x, z, roof, eyeY, walkGround) {
  if (eyeY !== undefined) {
    const cap = passageCeiling(x, z);
    // A long downhill sweep must use local terrain at the arch, not
    // the walker's eye height at the top of the hill. Fly keeps its Y.
    if (cap > -Infinity && (walkGround ? walkGround(x, z) + 1.7 : eyeY) <= cap)
      return -Infinity;
  }
  let floor = -Infinity;
  const reach = walkGround ? 1.5 : 2;
  for (let a = -reach; a <= reach; a += reach)
    for (let b = -reach; b <= reach; b += reach) {
      const h = roof(x + a, z + b, !!walkGround && !a && !b);
      if (h) floor = Math.max(floor, h + 5);
    }
  return floor;
}

export function slideEye(eye, endX, endZ, roof, entrance, occupied, walkGround) {
  let x = eye.x,
    z = eye.z;
  const dx = endX - x,
    dz = endZ - z;
  const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / 0.75);
  // A cut to a distant destination has no continuous path.
  if (!steps || steps > 256) return null;
  const ceiling = eye.y + 0.001;
  const clear = (a, b) =>
    roofFloor(a, b, roof, eye.y, walkGround) <= ceiling &&
    (!entrance || entrance(a, b) <= ceiling) &&
    (!occupied || !occupied(a,b));
  if (!clear(x, z)) return null;
  const sx = dx / steps,
    sz = dz / steps;
  let blocked = false;
  for (let i = 0; i < steps; i++) {
    if (clear(x + sx, z + sz)) {
      x += sx;
      z += sz;
      continue;
    }
    blocked = true;
    // Keep the tangential component of a diagonal drag.
    if (sx && clear(x + sx, z)) x += sx;
    else if (sz && clear(x, z + sz)) z += sz;
    else break;
  }
  return blocked ? { x, z } : null;
}

// Clear intervening roofs when tracking a vehicle. Ease the descent so
// crossing a row of courtyards doesn't repeatedly drop the camera.
export function clearView(
  x,
  z,
  yaw,
  pitch,
  distance,
  following,
  roof,
  previous,
  seconds,
  ground = () => 0,
) {
  if (distance > 600) return { angle: pitch, range: distance, lift: 0 };
  const dx = Math.sin(yaw),
    dz = Math.cos(yaw);
  let angle = pitch;
  if (following) {
    for (let d = 4; d < distance * Math.cos(pitch); d += 1.5) {
      const a = x + dx * d,
        b = z + dz * d;
      // Only solid obstacles require the three-metre sightline buffer.
      const rise = ground(a, b);
      if (rise > 0)
        angle = Math.max(
          angle,
          Math.min(Math.atan2(rise + 0.12, d), Math.acos(d / distance)),
        );
      const h = roof(a, b);
      if (h)
        angle = Math.max(
          angle,
          Math.min(Math.atan2(h + 3, d), Math.acos(d / distance)),
        );
    }
  }
  const decay = Math.exp(-seconds * 4);
  if (following)
    angle = Math.max(
      angle,
      (previous.orbit ?? previous.angle) * decay + pitch * (1 - decay),
    );
  // Keep the eye outside solid geometry even in free orbit. Lifting
  // vertically keeps the ground point centered when directly over a roof.
  const offset = distance * Math.cos(angle);
  const ex = x + dx * offset,
    ez = z + dz * offset;
  const floor = Math.max(0, roofFloor(ex, ez, roof), ground(ex, ez) + 1.4);
  const y = distance * Math.sin(angle);
  const lift = Math.max(0, floor - y, previous.lift * decay);
  return {
    orbit: angle,
    angle: Math.atan2(y + lift, offset),
    range: Math.hypot(y + lift, offset),
    lift,
  };
}

// Prefer an unobstructed view down the roadway. Penalising changes from
// the previous angle keeps the shoulder stable on avenues with two rows.
export function chaseBearing(heading, current, range, obstacles, obstructed) {
  const candidates = obstructed
    ? [0.095, -0.08, 0.24, -0.24, 0.47, -0.43, 0.68, -0.65]
    : [0.095, -0.095, 0, 0.048, -0.048, 0.15, -0.15];
  let best = Infinity,
    chosen = heading;
  for (const offset of candidates) {
    const angle = heading + offset,
      s = Math.sin(angle),
      c = Math.cos(angle);
    const change = 1 - Math.cos(angle - current);
    let cost = change * 4 + Math.abs(offset - 0.095) * 0.39;
    if (obstructed) {
      for (let t = 4; t <= range + 1.5; t += 1.5) {
        if (obstructed(s * t, c * t)) {
          cost += 90 + (range - t);
          break;
        }
      }
    }
    for (let i = 0; i < obstacles.length; i += 3) {
      const x = obstacles[i],
        z = obstacles[i + 1],
        r = obstacles[i + 2];
      const depth = x * s + z * c;
      if (depth < 1 || depth > range + r) continue;
      const lateral = Math.abs(c * x - s * z);
      // Near the eye, even a thin post can cover the entire cab.
      // Let distant lamp posts pass naturally across the scene.
      const clearance =
        r < 0.15 ? Math.min(4, 1.3 + 0.44 * (range - depth)) : 1.07 * r + 0.79;
      const overlap = Math.max(0, clearance - lateral);
      cost += overlap ** 2 * Math.min(1, depth / 12);
    }
    if (cost < best) {
      best = cost;
      chosen = angle;
    }
  }
  return chosen;
}

// A horizontal drag at a street preset must leave its pitch unchanged.
// Keep the eye above the pavement at the minimum 30 m orbit radius.
export function orbitPitch(current, delta) {
  return Math.min(1.5707, Math.max(0.05, current + delta));
}

// Keep an elevated subject centred through a rotation. Ease back to the
// ground as the user navigates away or pulls out to a neighbourhood view.
export function landmarkAim(target, x, z, range) {
  if (!target) return 0;
  const t = Math.min(
    1,
    Math.max(
      0,
      (Math.hypot(x - target.x, z - target.z) - 8) / 42,
      (range - 90) / 120,
    ),
  );
  return Math.min(0.82 * range, target.height) * (1 - t * t * (3 - 2 * t));
}

// Street labels share the 2 m roof grid used for camera clearance.
// Require a sustained obstruction so a grazing ray past one roof cell
// or a stop pole never suppresses a visible vehicle's line number.
export function hiddenByBuilding(eye, x, y, z, roof) {
  const dx = x - eye.x,
    dz = z - eye.z,
    dy = y - eye.y;
  const length = Math.hypot(dx, dz);
  if (length < 9) return false;
  const step = 1.6 / length;
  let blocked = false;
  for (let t = 3 / length; t < 1 - 3 / length; t += step) {
    const above = roof(eye.x + dx * t, eye.z + dz * t) > eye.y + dy * t + 1;
    if (above && blocked) return true;
    blocked = above;
  }
  return false;
}

// On a narrow display keep both front corners inside the left edge.
// Solve for a point on the vehicle axis, preserving the original orbit.
export function sideAim(delta, radius, aspect, length, width, nose = 0) {
  const s = -Math.sin(delta),
    c = -Math.cos(delta),
    f = length / 2;
  const centred = (c * f * f) / radius;
  if (s < 0.2 || radius <= f + width) return -centred;
  const corner = (x) =>
    Math.atan2((f + nose) * s + x * c, radius - (f + nose) * c + x * s);
  const span = Math.max(corner(-width / 2), corner(width / 2));
  const halfView = Math.atan(0.84 * aspect * Math.tan(Math.PI / 8));
  const t = Math.tan(Math.max(0, span - halfView));
  return -Math.max(
    centred,
    Math.min(f, (radius * t) / Math.max(0.01, s + c * t)),
  );
}

// Browser wheel events can arrive in batches or skip a refresh even at
// steady FPS. Accumulate in log space so opposite scale changes cancel.
// Apply most of each change on the next frame and carry the rest across
// short gaps. Do not extrapolate motion after the fingers stop.
export function trackpadZoom(apply) {
  let residual = 0,
    carried = 0,
    px,
    py;
  function flush() {
    if (residual) apply(Math.exp(residual), px, py);
    residual = carried = 0;
  }
  return {
    flush,
    push(logScale, x, y, distance) {
      if (!Number.isFinite(logScale)) return;
      px = x;
      py = y;
      residual = Math.max(
        Math.log(5.5 / distance),
        Math.min(Math.log(32000 / distance), residual + logScale),
      );
    },
    step(ms) {
      if (!residual) { carried = 0; return; }
      // Keep the first response unchanged. Drain older motion faster so
      // alternating wheel batches blend without a long trail. A reversal
      // cancels the queued motion first, never sending the camera past it.
      const dt = Math.max(1, ms);
      const old = Math.sign(residual) * Math.max(0,
        Math.min(Math.abs(residual), Math.sign(residual) * carried));
      const tail = (residual - old) * Math.exp(-dt / 17) +
        old * Math.exp(-dt / 7.5);
      if (Math.abs(tail) < 0.00015) return flush();
      apply(Math.exp(residual - tail), px, py);
      residual = carried = tail;
    },
  };
}

// Physical key positions keep the same hand shape on e.g. AZERTY.
const travelCodes = ["KeyW", "KeyA", "KeyS", "KeyD"];
export function travelHint(layout) {
  const keys = travelCodes.map(code => layout?.get(code));
  return keys.every(key => key?.length === 1 && key.trim())
    ? keys.join("").toUpperCase()
    : "WASD (ZQSD on AZERTY)";
}

const arrows = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
export function travelKeys() {
  const keys = new Set();
  return {
    press(e, locked = false) {
      if (e.code === "ShiftLeft" || e.code === "ShiftRight") {
        if (!e.repeat) keys.add(e.code);
        return false;
      }
      if (!arrows.includes(e.code) && (locked || !travelCodes.includes(e.code))) return false;
      if (!e.repeat) keys.add(e.code);
      return true;
    },
    release(e) { keys.delete(e.code); },
    clear() { keys.clear(); },
    get active() {
      return keys.size > Number(keys.has("ShiftLeft")) + Number(keys.has("ShiftRight"));
    },
    step(ms, distance, move, turn, walking = false) {
      const dt = Math.min(50, Math.max(0, ms)) * .001;
      const left = keys.has("ArrowLeft") - keys.has("ArrowRight");
      const up = keys.has("ArrowUp") - keys.has("ArrowDown");
      if (left || up) turn(left * dt * Math.PI * .65, up * dt * Math.PI * .4);
      const right = keys.has("KeyD") - keys.has("KeyA");
      const back = keys.has("KeyS") - keys.has("KeyW");
      if (!right && !back) return;
      const running = keys.has("ShiftLeft") || keys.has("ShiftRight");
      // Cover one camera range per second, with enough speed to cross a
      // block at street level. Shift also works when pressed before W.
      const speed = walking ? (running ? 5 : 1.7) : Math.max(20, distance) * (running ? 3 : 1);
      const step = speed * dt;
      const k = right && back ? step * Math.SQRT1_2 : step;
      move(right * k, back * k);
    },
  };
}

// Use the same yaw convention as Three's YXZ camera. Positive local Z
// is backwards. Pan and keyboard travel must share the same ground axes.
export function translateGround(point, yaw, right, back) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  point.x += right*c + back*s;
  point.z += -right*s + back*c;
}

// Search outwards from the requested landing if a roof is under the
// pointer. A newly streamed building can also cover a previous landing.
export function walkLanding(x, z, roof, ground) {
  function clear(a, b) {
    const y = ground(a,b) + 1.7;
    return roofFloor(a, b, roof, y, ground) <= y;
  }
  if (clear(x, z)) return null;
  for (let r = 2; r <= 96; r += 2) {
    for (let i = 0; i < 32; i++) {
      const a = x + r*Math.sin(i*Math.PI/16);
      const b = z + r*Math.cos(i*Math.PI/16);
      if (clear(a,b)) return {x:a, z:b};
    }
  }
  return false;
}
