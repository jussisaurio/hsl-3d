import { sample } from "../timeline.js";

// A vehicle far from the eye is placed exactly in every sixth picture, a sixth
// of them at a time, and goes straight on in between. In that time even a hard
// brake is less than two centimetres off. When a fleet first appears, only some
// are planned in each picture. The others wait at the place of their reports.
// The one that is `pinned`, because somebody rides or follows it, is always exact.
const turns = 6, near = 900, longest = 0.15, newcomers = 40, degrees = Math.PI / 180;

export function farMotion(observe) {
  let tick = 0, seen = 0, fresh = 0, last, time;
  return function (stream, frame) {
    if (frame !== last) {
      last = frame;
      time = frame.time;
      fresh = 0;
      tick++;
    }
    const { eye } = frame, { pose } = stream;
    if (!eye?.distance || stream.mode === "ferry" || stream.id === eye.pinned) return placed(stream, frame);
    stream.sixth ??= seen++ % turns;
    if (stream.placed === undefined) {
      const reported = sample(stream, time, frame.online, pose);
      if (!reported || ++fresh > newcomers) return reported;
    }
    const dt = time - stream.placed, reach = Math.max(0, near - eye.distance);
    if ((tick + stream.sixth) % turns === 0 || !(dt >= 0 && dt < longest) || (pose.x - eye.x) ** 2 + (pose.z - eye.z) ** 2 < reach * reach) return placed(stream, frame);
    const way = stream.drift * (time - stream.drawn);
    pose.x += Math.sin(pose.angle * degrees) * way;
    pose.z -= Math.cos(pose.angle * degrees) * way;
    stream.drawn = pose.clock = time;
    return pose;
  };
  function placed(stream, frame) {
    const vehicle = observe(stream, frame);
    stream.placed = vehicle ? time : undefined;
    stream.drawn = time;
    stream.drift = (stream.ride?.shown ?? stream.shown)?.speed ?? 0;
    return vehicle;
  }
}
