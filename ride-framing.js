import { hasBody } from "./domain/fleet-assets.js";
import { overheadPitch } from "./domain/projection.js";
import { coaches } from "./domain/coach.js";
import { fleetBodies } from "./domain/fleet.js";
import { train } from "./domain/train.js";
import { cabView, deckView, roofView, trainChase } from "./cab-view.js";
import { chaseBearing, sideAim } from "./domain/camera.js";

const frontAngle = 2.99;
const ferryOffset = (width) => (width < 600 ? 0.225 : 0.41);
const direction = (v) => (-v.angle * Math.PI) / 180;

// Distances and heights in metres. A chase follows its own anchor, so
// the train's orbit radius and moving origin must use the same inset.
function rear(body, clearance, elevation, { inset = 0, anchor } = {}) {
  return {
    distance: body.length / 2 + clearance - inset,
    elevation,
    height: 1.8,
    anchor,
  };
}
const framing = {
  bus: {
    minimumRange: 53,
    chase: rear(fleetBodies.bus, 15, 0.19),
    // Include mirrors and the bumper beyond the nominal body.
    side: { distance: 14.9, width: 3.37, nose: 0.34 },
  },
  tram: {
    chase: rear(fleetBodies.tram, 22, 0.19),
    side: { distance: 25.5, width: fleetBodies.tram.width, nose: 0.65 },
  },
  train: {
    chase: rear(fleetBodies.train, 22, 0.215, {
      inset: train.chaseZ,
      anchor: trainChase,
    }),
  },
  ferry: {
    chase: {
      distance: 48,
      narrowDistance: 63,
      elevation: 0.255,
      height: 4.1,
      offset: ferryOffset,
    },
  },
};

export function rideAnchor(request, v) {
  return request.bearing === "chase"
    ? (framing[v.mode].chase.anchor?.(v) ?? v)
    : v;
}

export function rideAimHeight(request, v, orbitHeight) {
  if (request?.bearing === "chase") return framing[v.mode].chase.height;
  return request?.mount || request?.bearing ? 1.35 : orbitHeight;
}

// Follow fits the nominal body to the viewport. Map-only services have
// no reliable world heading, so keep north relative to the existing map.
function followCut(v, width, height, yaw) {
  if (!hasBody(v.mode)) return { targetDist: 720, el: overheadPitch, yaw };
  const fit = fleetBodies[v.mode].length * height / (0.69 * width);
  return {
    targetDist: Math.max(framing[v.mode].minimumRange ?? 125, fit),
    el: 0.64,
    yaw: direction(v) - 2.24,
  };
}

// A cut establishes the orbit once. Mounted cameras take over once
// the frame has a pose and can sample local terrain.
export function rideCut(request, v, width, height, yaw) {
  if (request.orbit) return followCut(v, width, height, yaw);
  const { length } = fleetBodies[v.mode];
  const heading = direction(v);
  if (request.mount?.family === "rail" || request.mount?.family === "metro")
    return { targetDist: 6.2, el: 1.04, yaw };
  if (request.mount?.family === "ferry")
    return { targetDist: 8.35, el: 0.9, yaw: heading + Math.PI };
  if (request.mount || request.bearing === "front") {
    // Approach the same exterior that will be shown while a seat loads.
    const outside = request.mount?.fallback ?? request.mount;
    const mount = outside && coaches[v.mode].views[outside.view];
    const targetDist = mount
      ? -(width < height ? mount.portrait?.eye ?? mount.eye : mount.eye).z
      : length / 2 + (width / height < 0.8 ? 11 : 6.4);
    return {
      targetDist,
      el: Math.asin(2.05 / targetDist),
      yaw: heading - frontAngle,
    };
  }
  if (request.bearing === "side") {
    const targetDist = framing[v.mode].side.distance;
    return {
      targetDist,
      el: Math.asin(2.73 / targetDist),
      yaw: heading - 2.13,
    };
  }
  const chase = framing[v.mode].chase;
  return {
    targetDist:
      width < 600 ? (chase.narrowDistance ?? chase.distance) : chase.distance,
    el: chase.elevation,
    yaw: heading + (chase.offset?.(width) ?? 0.095),
  };
}

export function rideBearing(
  bearing,
  v,
  yaw,
  range,
  width,
  elapsed,
  obstacles,
  roof,
  motion,
) {
  motion?.watch(v, direction(v), elapsed);
  if (!bearing) return yaw;
  const heading = direction(v),
    side = bearing === "side";
  const offset = framing[v.mode].chase.offset;
  const aim = offset
    ? heading + offset(width)
    : bearing === "front"
      ? (motion?.front(yaw, range) ?? heading - frontAngle)
      : chaseBearing(
          side ? heading + 2.225 : heading,
          yaw,
          range,
          obstacles(v.x, v.z, range, side),
          side
            ? (dx, dz) => Number.isFinite(roof(v.x + dx, v.z + dz))
            : undefined,
        );
  const difference = aim - yaw;
  const turn = Math.atan2(Math.sin(difference), Math.cos(difference));
  const dt = Math.max(0, Math.min(elapsed, 0.1));
  if (motion) return yaw + motion.swing(turn, dt, bearing);
  return (
    yaw +
    Math.max(-1.7 * dt, Math.min(1.7 * dt, turn * (1 - Math.exp(-dt * 5))))
  );
}

export function rideAim(bearing, v, yaw, radius, aspect) {
  if (bearing === "front") return 1.6 - fleetBodies[v.mode].length / 2;
  if (bearing !== "side") return 0;
  const { width, nose } = framing[v.mode].side;
  return sideAim(
    yaw - direction(v),
    radius,
    aspect,
    fleetBodies[v.mode].length,
    width,
    nose,
  );
}

// The metro line brings its own view, once it is there.
export const lateMounts = {};
export function mountView(mount, v, heightAt, portrait, time, surface) {
  switch (mount?.family) {
    case "rail":
      return roofView(v, heightAt, portrait, mount.view);
    case "metro":
      return lateMounts.metro?.(v, surface, portrait, mount.view) ?? null;
    case "ferry":
      return deckView(v, time, surface, mount.view, portrait);
    case "coach":
      return cabView(v, portrait, heightAt, mount.view);
    default:
      return null;
  }
}
