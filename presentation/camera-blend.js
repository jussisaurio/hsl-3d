import { Quaternion, Vector3 } from "three";

// A change of view carries the eye over instead of cutting. Only the gap
// between the old picture and the new camera shrinks. The new camera already
// works underneath, so a seat in a moving tram stays a seat in a moving tram,
// and the speed of the eye at the start is the speed it had.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const gone = (u) => (u >= 1 ? 0 : 1 - u * u * u * (u * (u * 6 - 15) + 10));
// Same shape with a slope of one at the start: how far a speed still carries.
const spent = (u) => (u >= 1 ? 0 : u * (1 + u * u * (-6 + u * (8 - 3 * u))));

export function createCameraBlend(camera, roof, land = () => -Infinity) {
  const buried = ({ x, y, z }) => y < land(x, z) - 2;
  const shown = new Vector3(), last = new Vector3(), speed = new Vector3(), target = new Vector3();
  const gap = new Vector3(), drift = new Vector3(), at = new Vector3();
  const look = new Quaternion(), twist = new Quaternion(), rest = new Quaternion();
  let frames = 0, phase = 0, t, seconds, flat, high, lens, shownLens, near, arch;

  function launch(dt, sheltered) {
    gap.copy(shown).addScaledVector(speed, dt).sub(camera.position);
    const reach = gap.length();
    const angle = twist.copy(look).multiply(rest.copy(camera.quaternion).invert()).angleTo(rest.identity());
    lens = Math.log(shownLens / camera.fov);
    if (reach < 0.02 && angle < 0.002 && Math.abs(lens) < 0.002) return (phase = 0);
    drift.copy(speed).addScaledVector(at.subVectors(camera.position, target), -1 / dt);
    // A long lens opens slowly, or the city would jump away.
    seconds = clamp(0.42 + 0.2 * Math.log1p(reach / 2) + 0.14 * angle + 0.6 * Math.max(0, Math.abs(lens) - 0.3), 0.45, 2.2);
    // Come down into a street from above it, and leave it upwards first.
    flat = gap.y > 6 ? seconds / 1.3 : seconds;
    high = gap.y < -6 ? seconds / 1.3 : seconds;
    // A fast start must not shoot past the end. A speed the gap cannot hold
    // comes from a jump in the feed, not from a camera.
    const run = Math.hypot(drift.x, drift.z), room = 1.8 * Math.hypot(gap.x, gap.z);
    if (run * 0.35 > room) drift.x = drift.z = 0;
    else if (run * flat > room) flat = room / run;
    if (Math.abs(drift.y) * 0.35 > 1.8 * Math.abs(gap.y)) drift.y = 0;
    else if (Math.abs(drift.y) * high > 1.8 * Math.abs(gap.y)) high = 1.8 * Math.abs(gap.y / drift.y);
    arch = 0;
    // Rise over whatever stands between the two eyes.
    for (let i = 1; i < 14; i++) {
      const k = i / 16;
      at.copy(camera.position).addScaledVector(gap, 1 - k);
      const over = roof(at.x, at.z) + 3 - at.y;
      if (over > 0) arch = Math.max(arch, over / (4 * k * (1 - k)));
    }
    const above = reach < 2.5 * Math.abs(gap.y);
    // Between the street and a tunnel lies rock, and from outside a tunnel is a tube in the dark.
    const deep = buried(camera.position), rock = deep !== buried(shown) || deep && reach > 60;
    if (rock || (reach > 420 ? !above : arch > 30 && reach > 120)) {
      // Too far to follow. Arrive with a short descent instead.
      const inside = sheltered ? 0 : 1;
      gap.set(0, 5 * inside, 0).addScaledVector(at.set(0, 0, 1).applyQuaternion(camera.quaternion), 0.35 + 7 * inside);
      drift.setScalar(0);
      twist.identity();
      lens = sheltered ? 0.14 : 0;
      arch = 0;
      seconds = flat = high = 1.5;
    }
    t = -Math.min(dt, 0.05);
    phase = 2;
  }
  // Call once per frame with the finished camera. True while it is moving.
  return {
    get active() {
      return phase > 0;
    },
    // The one picture in which the old camera still goes on.
    get waiting() {
      return phase === 1;
    },
    cut() {
      frames = phase = 0;
    },
    apply(changed, dt, sheltered) {
      if (!(dt > 0)) dt = 1e-3;
      if (changed && frames > 1) {
        phase = 1;
        near = camera.near;
      } else if (phase === 1) launch(Math.min(dt, 0.05), sheltered);
      if (phase === 1) {
        // The speed of the new view shows on its second frame. Until then the
        // old one simply goes on.
        target.copy(camera.position);
        camera.position.copy(shown).addScaledVector(speed, dt);
        camera.quaternion.copy(look);
        camera.fov = shownLens;
      } else if (phase === 2) {
        t += Math.min(dt, 0.05);
        const u = t / seconds, k = gone(u);
        const across = gone(t / flat), carry = spent(t / flat) * flat;
        const p = camera.position;
        p.x += gap.x * across + drift.x * carry;
        p.z += gap.z * across + drift.z * carry;
        p.y += gap.y * gone(t / high) + drift.y * spent(t / high) * high + arch * 4 * k * (1 - k);
        camera.quaternion.premultiply(rest.identity().slerp(twist, k));
        camera.fov *= Math.exp(lens * k);
        if (u >= 1) phase = 0;
      }
      if (phase) {
        camera.near = Math.min(camera.near, near);
        camera.updateProjectionMatrix();
        camera.updateMatrixWorld();
      }
      if (frames++) speed.subVectors(camera.position, last).divideScalar(dt);
      last.copy(shown.copy(camera.position));
      look.copy(camera.quaternion);
      shownLens = camera.fov;
      return phase > 0;
    },
  };
}
