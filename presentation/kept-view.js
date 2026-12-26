import { Matrix4, Vector4 } from "three";
import { castUniforms } from "../coach-shade.js";
import { daylight, inTwilight, sky } from "../lighting.js";
import { ownMotion } from "../lit-shader.js";
import { roadUniforms } from "../road-light.js";

// A street at rest keeps the picture of its houses, streets and trees, and only
// what moves is drawn. But the ground draws the shadow and the lamps of the
// nearest buses and trams itself. While one of them moves, the part of the
// picture that its shadow or light can reach is drawn anew each time.
const { coachCount, coachPose, coachGrade, coachJoints, tailPower } = roadUniforms;
// Fields for each vehicle, and how much each may change unseen: half a
// centimetre, or an angle that moves the end of a tram by as much.
const fields = [
  [coachPose, 4, [0.005, 0.005, 3e-4, 3e-4]],
  [coachGrade, 4, [0.01, 0.005, 3e-4, 1e-3]],
  [coachJoints, 3, [0.01, 1e-3, 1e-3]],
  [tailPower, 1, [0.01]],
];
const kept = fields.map(([field]) => field.value.slice());
let count = -1, strengths = [];
const strengthsNow = () => Array.from({ length: castUniforms.castCount.value }, (_, i) => castUniforms.castRoof.value[4 * i + 2]);

export function keepGround() {
  count = coachCount.value;
  fields.forEach(([field], i) => kept[i].set(field.value));
  strengths = strengthsNow();
}

// Lit windows fall on the road up to 5.4 m beside a vehicle, by day only under
// a dark sky: litWithin() in road-light.js.
export const windowsShine = () => !daylight.value || sky.sunRay.value[1] - 0.07 * sky.weatherAir.value[0] < 0.1;
const matrix = new Matrix4(), corners = Array.from({ length: 32 }, () => new Vector4());
// Where in the picture, from 0 to 1, one vehicle can change the ground. Null if
// nowhere. The limits are those of roadResponse() and of castCoach().
function placeOf(pose, grade, i) {
  const [x, z, c, s] = pose.subarray(4 * i, 4 * i + 4), [half, level, slope] = grade.subarray(4 * i, 4 * i + 3);
  const rise = 1 + Math.abs(slope) * half, low = level - 3 - rise, high = level + 3.3 + rise;
  let n = 0;
  // Turned ends of a tram reach a little further to the side.
  const box = (side, front, rear, dx = 0, dz = 0) => {
    for (const u of [-side, side]) for (const v of [-front, rear]) for (const y of [low, high])
      corners[n++].set(x + c * u + s * v + dx, y, z - s * u + c * v + dz, 1);
  };
  box(4, half + 2, half + 2);
  const [sx, sy, sz] = sky.sunRay.value;
  if (daylight.value) {
    const fall = (high - low) / Math.max(0.03, sy);
    box(4, half + 2, half + 2, -sx * fall, -sz * fall);
    if (windowsShine()) box(9, half + 2, half + 2);
  }
  if (!daylight.value || inTwilight()) box(9, half + 22, half + 8);
  const last = n;
  for (let k = 0; k < n; k++) corners[k].applyMatrix4(matrix);
  let x0 = 1, y0 = 1, x1 = -1, y1 = -1;
  const see = (px, py) => { x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); };
  const least = 0.05;
  for (let k = 0; k < last; k++) {
    const a = corners[k];
    if (a.w >= least) { see(a.x / a.w, a.y / a.w); continue; }
    // Part of it lies behind the eye. Follow each edge to where it comes out.
    for (let j = 0; j < last; j++) {
      const b = corners[j], t = (least - a.w) / (b.w - a.w);
      if (b.w >= least) see((a.x + t * (b.x - a.x)) / least, (a.y + t * (b.y - a.y)) / least);
    }
  }
  if (x0 >= 1 || y0 >= 1 || x1 <= -1 || y1 <= -1) return null;
  return [Math.max(-1, x0), Math.max(-1, y0), Math.min(1, x1), Math.min(1, y1)].map((v) => v / 2 + 0.5);
}
// Where a shadow has gone, the collected image needs some drawings to forget it.
const linger = 500;
let recent = [];
// The part of the picture whose ground looks different now, or did a moment
// ago. Null if it is as it was kept.
export function groundStirs(camera, time) {
  const place = stirred(camera);
  recent = recent.filter((old) => time - old.time < linger && time >= old.time);
  if (place) recent.push({ place, time });
  return recent.length ? [0, 1, 2, 3].map((k) => (k < 2 ? Math.min : Math.max)(...recent.map((old) => old.place[k]))) : null;
}
// Another view, or a street that is drawn as a whole.
export function forgetGround() { recent = []; }
function stirred(camera) {
  const now = coachCount.value, most = Math.max(now, count), cast = strengthsNow();
  const others = cast.length !== strengths.length || cast.some((s, i) => Math.abs(s - strengths[i]) > 0.004);
  let place = null, aimed = false;
  const add = (part) => {
    if (part) place = place ? [0, 1, 2, 3].map((k) => (k < 2 ? Math.min : Math.max)(place[k], part[k])) : part;
  };
  for (let i = 0; i < most; i++) {
    const changed = others || i >= now || i >= count || fields.some(([field, size, slack], f) =>
      slack.some((limit, k) => Math.abs(field.value[size * i + k] - kept[f][size * i + k]) > limit));
    if (!changed) continue;
    if (!aimed) matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    aimed = true;
    if (i < now) add(placeOf(coachPose.value, coachGrade.value, i));
    if (i < count) add(placeOf(kept[0], kept[1], i));
  }
  return place;
}
// Draws one part of a kept view anew, from left, bottom, right and top as
// shares of the picture. A lens that sees just this part, on the same pixels,
// also leaves out the tiles beside it.
export function renewPart(part, camera, lens, images, width, height, draw) {
  const [x, y] = [part[0] * width, part[1] * height].map((v) => Math.max(0, Math.floor(v) - 2));
  const w = Math.min(width, Math.ceil(part[2] * width) + 2) - x, h = Math.min(height, Math.ceil(part[3] * height) + 2) - y;
  lens.copy(camera, false);
  const p = lens.projectionMatrix.elements, sx = width / w, sy = height / h;
  p[8] = sx * (p[8] + (2 * x + w) / width - 1);
  p[9] = sy * (p[9] + (2 * y + h) / height - 1);
  p[0] *= sx;
  p[5] *= sy;
  lens.projectionMatrixInverse.copy(lens.projectionMatrix).invert();
  const { x: ox, y: oy } = ownMotion.value;
  ownMotion.value.x *= sx;
  ownMotion.value.y *= sy;
  images[0].viewport.set(x, y, w, h);
  for (const image of images) {
    image.scissor.set(x, y, w, h);
    image.scissorTest = true;
  }
  try { draw(); }
  finally {
    ownMotion.value.x = ox;
    ownMotion.value.y = oy;
    images[0].viewport.set(0, 0, width, height);
    for (const image of images) image.scissorTest = false;
  }
}
