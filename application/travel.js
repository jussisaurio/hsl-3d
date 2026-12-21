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
    step(ms, { mode, distance, move, turn, stick }) {
      const dt = travelSeconds(ms);
      const left = keys.has(rotation.left) - keys.has(rotation.right);
      const up = keys.has(rotation.up) - keys.has(rotation.down);
      if (left || up) turn(left * dt * Math.PI * 0.65, up * dt * Math.PI * 0.4);
      if (!dt || (mode !== "walk" && mode !== "fly")) return;

      // A captured thumb owns translation until release. Keep arrow turns
      // independent, but never integrate two displacements in one frame.
      const analog = stick?.active;
      const right = analog
        ? stick.right
        : keys.has(movement.right) - keys.has(movement.left);
      const back = analog
        ? stick.back
        : keys.has(movement.back) - keys.has(movement.forward);
      if (!right && !back) return;
      const magnitude = Math.hypot(right, back);
      const running = analog
        ? magnitude > 0.94
        : keys.has(shiftLeft) || keys.has(shiftRight);
      const speed =
        mode === "walk"
          ? running
            ? walkingProfile.runSpeed
            : walkingProfile.speed
          : Math.max(20, distance) * (running ? 3 : 1);
      const scale = (speed * dt) / Math.max(1, magnitude);
      move(right * scale, back * scale);
    },
  };
}

function travelSeconds(ms) {
  return Math.min(50, Math.max(0, ms)) * 0.001;
}

export function guideStep(ms, direction, turn, move) {
  const dt = travelSeconds(ms);
  // Turn in place before following a path behind the player.
  const limit = 3.2 * dt;
  turn(Math.max(-limit, Math.min(limit, direction)), true);
  move(0, -walkingProfile.runSpeed * dt * Math.max(0, Math.cos(direction)));
}
