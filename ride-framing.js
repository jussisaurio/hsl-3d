import { fleetBodies } from "./domain/fleet.js";
import { train } from "./domain/train.js";
import { cabView, deckView, roofView } from "./cab-view.js";
import { chaseBearing, sideAim } from "./camera.js";

const frontAngle = 2.99;
const ferryOffset = (width) => (width < 600 ? 0.225 : 0.41);
const direction = (v) => (-v.angle * Math.PI) / 180;

// A cut establishes the orbit once. Mounted cameras take over once
// the frame has a pose and can sample local terrain.
export function rideCut(request, v, width, height, yaw) {
  const { length } = fleetBodies[v.mode];
  const heading = direction(v);
  if (request.mount?.family === "rail")
    return { targetDist: 6.2, el: 1.04, yaw };
  if (request.mount?.family === "ferry")
    return { targetDist: 8.35, el: 0.9, yaw: heading + Math.PI };
  if (request.mount || request.bearing === "front") {
    const distance = request.mount
      ? width < height
        ? 2.16
        : 1.55
      : width / height < 0.8
        ? 11
        : 6.4;
    const targetDist = length / 2 + distance;
    return {
      targetDist,
      el: Math.asin(2.05 / targetDist),
      yaw: heading - frontAngle,
    };
  }
  if (request.bearing === "side") {
    const targetDist = v.mode === "bus" ? 14.9 : 25.5;
    return {
      targetDist,
      el: Math.asin(2.73 / targetDist),
      yaw: heading - 2.13,
    };
  }
  if (v.mode === "ferry")
    return {
      targetDist: width < 600 ? 63 : 48,
      el: 0.255,
      yaw: heading + ferryOffset(width),
    };
  const rail = v.mode === "train";
  return {
    targetDist:
      length / 2 + (v.mode === "bus" ? 15 : 22) - (rail ? train.chaseZ : 0),
    el: rail ? 0.215 : 0.19,
    yaw: heading + 0.095,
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
) {
  if (!bearing) return yaw;
  const heading = direction(v),
    side = bearing === "side";
  const aim =
    v.mode === "ferry"
      ? heading + ferryOffset(width)
      : bearing === "front"
        ? heading - frontAngle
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
  return (
    yaw +
    Math.max(-1.7 * dt, Math.min(1.7 * dt, turn * (1 - Math.exp(-dt * 5))))
  );
}

export function rideAim(bearing, v, yaw, radius, aspect) {
  if (bearing === "front") return 1.6 - fleetBodies[v.mode].length / 2;
  if (bearing !== "side") return 0;
  const { length, width } = fleetBodies[v.mode];
  // Coach mirrors and bumper project beyond the nominal body.
  const bus = v.mode === "bus";
  return sideAim(
    yaw - direction(v),
    radius,
    aspect,
    length,
    bus ? 3.37 : width,
    bus ? 0.34 : 0.65,
  );
}

export function mountView(mount, v, heightAt, portrait, time, surface) {
  switch (mount?.family) {
    case "rail":
      return roofView(v, heightAt, portrait, mount.view);
    case "ferry":
      return deckView(v, time, surface, mount.view, portrait);
    case "coach":
      return cabView(
        v,
        portrait,
        heightAt,
        !!mount.interior,
        mount.view === "passenger",
      );
    default:
      return null;
  }
}
