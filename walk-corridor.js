import { estimated } from "./domain/footpath.js";
import { walkingProfile } from "./domain/street.js";
import { roofFloor } from "./domain/camera.js";

// The OSM way is a centreline. Try a parallel line on the same pavement
// before rejecting a long edge because of a post or the padded roof grid.
// Never move a mapped node, a crossing, a staircase or an estimated join.
export function fitPavement(path, ground, roof) {
  let budget = 2200;
  function obstruction(a, b) {
    const dx = b[0] - a[0],
      dz = b[1] - a[1];
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.4));
    for (let k = 1; k <= steps; k++) {
      const x = a[0] + (dx * k) / steps,
        z = a[1] + (dz * k) / steps,
        floor = ground(x, z, dx, dz),
        y = floor + walkingProfile.eyeHeight;
      budget--;
      if (roofFloor(x, z, roof, y, () => floor) > y) return [x, z];
    }
  }
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i],
      hit = obstruction(a, b);
    if (!hit) continue;
    const dx = b[0] - a[0],
      dz = b[1] - a[1],
      length = Math.hypot(dx, dz);
    // A platform line can run right up to a shelter post before the
    // dotted join. Stop within the 5 m arrival radius on this side.
    const pole = path.at(-1);
    if (
      pole[2] === estimated &&
      (b === pole ||
        (i === path.length - 2 &&
          b[2] === 0 &&
          Math.hypot(b[0] - pole[0], b[1] - pole[1]) < 1)) &&
      length > 0 &&
      Math.hypot(hit[0] - b[0], hit[1] - b[1]) < 3 &&
      roof(hit[0], hit[1], true) === Infinity
    ) {
      const t = Math.max(0, 1 - 3.5 / length);
      const end = [a[0] + t * dx, a[1] + t * dz, estimated];
      if (!obstruction(a, end)) {
        path.splice(i, path.length - i, end);
        return;
      }
    }
    if (
      b[2] ||
      length < 8 ||
      budget < 0 ||
      roof(hit[0], hit[1], false) > ground(...hit, dx, dz) + walkingProfile.eyeHeight
    )
      return hit;
    const ux = dx / length,
      uz = dz / length;
    let fitted = false;
    for (const offset of [0.65, -0.65, 1.25, -1.25]) {
      if (budget < 0) break;
      const left = [
        a[0] + ux * 3 - uz * offset,
        a[1] + uz * 3 + ux * offset,
        0,
      ];
      const right = [
        b[0] - ux * 3 - uz * offset,
        b[1] - uz * 3 + ux * offset,
        0,
      ];
      if (
        obstruction(a, left) ||
        obstruction(left, right) ||
        obstruction(right, b)
      )
        continue;
      path.splice(i, 0, left, right);
      i += 2;
      fitted = true;
      break;
    }
    if (!fitted) return hit;
  }
}
