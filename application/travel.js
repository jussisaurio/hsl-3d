import { walkingProfile } from "../domain/street.js";
// Physical key positions keep the same hand shape on e.g. AZERTY.
const movement = { forward: "KeyW", left: "KeyA", back: "KeyS", right: "KeyD" };
const rotation = {
  left: "ArrowLeft",
  right: "ArrowRight",
  up: "ArrowUp",
  down: "ArrowDown",
};
const travelCodes = Object.values(movement);
const arrows = Object.values(rotation);
const shiftLeft = "ShiftLeft",
  shiftRight = "ShiftRight";
export function travelHint(layout) {
  const keys = travelCodes.map((code) => layout?.get(code));
  return keys.every((key) => key?.length === 1 && key.trim())
    ? keys.join("").toUpperCase()
    : "WASD (ZQSD on AZERTY)";
}

export function travelKeys() {
  const keys = new Set();
  return {
    held(code) {
      return keys.has(code);
    },
    press(e, locked = false) {
      if (e.code === shiftLeft || e.code === shiftRight) {
        if (!e.repeat) keys.add(e.code);
        return false;
      }
      if (!arrows.includes(e.code) && (locked || !travelCodes.includes(e.code)))
        return false;
      if (!e.repeat) keys.add(e.code);
      return arrows.includes(e.code) ? "turn" : "move";
    },
    release(e) {
      keys.delete(e.code);
    },
    clear() {
      keys.clear();
    },
    get active() {
      return (
        keys.size > Number(keys.has(shiftLeft)) + Number(keys.has(shiftRight))
      );
    },
    step(ms, distance, move, turn, walking = false) {
      const dt = Math.min(50, Math.max(0, ms)) * 0.001;
      const left = keys.has(rotation.left) - keys.has(rotation.right);
      const up = keys.has(rotation.up) - keys.has(rotation.down);
      if (left || up) turn(left * dt * Math.PI * 0.65, up * dt * Math.PI * 0.4);
      const right = keys.has(movement.right) - keys.has(movement.left);
      const back = keys.has(movement.back) - keys.has(movement.forward);
      if (!right && !back) return;
      const running = keys.has(shiftLeft) || keys.has(shiftRight);
      // Cover one camera range per second, with enough speed to cross a
      // block at street level. Shift also works when pressed before W.
      const speed = walking
        ? running
          ? walkingProfile.runSpeed
          : walkingProfile.speed
        : Math.max(20, distance) * (running ? 3 : 1);
      const step = speed * dt;
      const k = right && back ? step * Math.SQRT1_2 : step;
      move(right * k, back * k);
    },
  };
}
