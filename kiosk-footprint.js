import { kiosk } from "./domain/survey-landmarks.js";
const c = Math.cos(kiosk.yaw), s = Math.sin(kiosk.yaw);
// The municipal mesh wraps the entire open canopy with four solid
// photo walls. Collapse just its own triangles in place, keeping vertex
// ranges stable for streamed replacement and native wall textures.
export function clearCanopy(data) {
  let n = 0;
  for (let i = 0; i < data.length; i += 15) {
    let match = true;
    for (let j = i; j < i + 15; j += 5) {
      const x = data[j] - kiosk.x,
        z = data[j + 2] - kiosk.z;
      const a = x * c - z * s,
        b = x * s + z * c;
      if (
        Math.abs(Math.abs(a) - 3.98) > 0.05 ||
        Math.abs(Math.abs(b) - 3.99) > 0.05 ||
        data[j + 1] > 6.02
      ) {
        match = false;
        break;
      }
    }
    if (!match) continue;
    n++;
    for (let j = 0; j < 3; j++)
      data[i + 5 + j] = data[i + 10 + j] = data[i + j];
  }
  return n;
}
