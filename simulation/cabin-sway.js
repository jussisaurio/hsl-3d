// Hanging straps lag behind the vehicle. Two lightly damped pendulums take
// the braking and cornering of the displayed pose and settle at rest. The
// rider's own head follows the same push, slower and without ringing.
const stiffness = 58, damping = 3.1, limit = 0.42;
const clamp = (x, a) => Math.min(a, Math.max(-a, x));

export function cabinSway() {
  const uniform = { value: new Float32Array(2) };
  const rate = [0, 0], push = [0, 0], head = [0, 0], drift = [0, 0], lean = { side: 0, along: 0, shake: 0, heading: 0 };
  let id, last, x, z, angle, speed;
  function rest() {
    uniform.value.fill(0);
    rate[0] = rate[1] = push[0] = push[1] = 0;
    speed = undefined;
    drift[0] = drift[1] = 0;
    head[0] = head[1] = lean.side = lean.along = lean.shake = 0;
  }
  function update(v, now) {
    const dt = (now - last) / 1000;
    const same = v && v.id === id;
    if (!same || !(dt >= 0 && dt < 0.4)) rest();
    else if (dt > 0.004) {
      const pace = Math.hypot(v.x - x, v.z - z) / dt;
      const turn = ((v.angle - angle + 540) % 360 - 180) * Math.PI / 180 / dt;
      // A jump between recordings is not a manoeuvre.
      if (pace > 45) rest();
      else {
        const blend = 1 - Math.exp(-dt * 5);
        const before = speed ?? pace;
        speed = before + (pace - before) * blend;
        // Gravity turns metres per second squared into an angle.
        push[0] += (clamp(speed * turn / 9.8, 0.3) - push[0]) * blend;
        push[1] += (clamp((speed - before) / dt / 9.8, 0.3) - push[1]) * blend;
        // Joints and points add a faint rattle at line speed.
        const shake = Math.min(0.02, speed * 0.0016);
        const wobble = [Math.sin(now * 0.0071) * shake, Math.sin(now * 0.0093 + 1) * shake];
        for (let steps = Math.ceil(dt / 0.02), h = dt / steps; steps; steps--)
          for (let i = 0; i < 2; i++) {
            // Critically damped, about two thirds of a second to settle.
            drift[i] += h * (30 * (push[i] - head[i]) - 11 * drift[i]);
            head[i] += h * drift[i];
            const swing = uniform.value[i];
            rate[i] += h * (stiffness * (push[i] + wobble[i] - swing) - damping * rate[i]);
            uniform.value[i] = clamp(swing + h * rate[i], limit);
          }
        lean.heading = v.angle * Math.PI / 180;
        lean.side = head[0];
        lean.along = head[1];
        lean.shake = Math.min(1, speed / 14);
      }
    } else return;
    id = v?.id;
    last = now;
    x = v?.x;
    z = v?.z;
    angle = v?.angle;
  }
  return { uniform, lean, update };
}
