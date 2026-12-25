import * as T from "three";
import { computeOn, RGBA16F, RGBA8 } from "./gpu/compute.js";
import { compactDevice } from "./device.js";
import { sky } from "./lighting.js";
import { cut } from "./lit-shader.js";
import { lightField } from "./light-field.js";
import { lampAir } from "./finish.js";
import { lampHeads } from "./street-irradiance.js";
import { coaches } from "./domain/coach.js";
import { carDesigns, carKind } from "./domain/road-car.js";
import { lampAirWGSL, mostLamps, slices } from "./lamp-air-wgsl.js";

// Light on its way through the air around the eye: under each street lamp, before
// the lit windows, in the beams of trams, buses and cars. A volume of columns
// through the picture, cut into slices that grow with the distance. `airLight` is
// the light that passes through a point, turned towards the eye as flakes and
// drops do it. `airSum` is what has gathered up to there, for thin snow or rain.
// Flakes, the last pass and the march through fog read the same volume.
// A phone needs its time for the city itself. There flakes and fog keep to the map of
// the nearest lamps. ?lampair measures the volume on one.
export const lampsShine = !compactDevice() || !!globalThis.location?.search.includes("lampair");
const nearest = 0.5, reach = 120, street = 130;
let kit;
const numbers = new Float32Array(40 + mostLamps * 12), rate = Math.log(reach / nearest) / slices;
function create(renderer) {
  const work = computeOn(renderer), small = compactDevice(), [columns, rows] = small ? [64, 64] : [160, 96];
  const volume = () => work.texture(RGBA16F, columns, rows, slices);
  kit = { work, columns, rows, dark: work.texture(RGBA8, 1, 1), light: volume(), sum: volume(), fill: work.kernel({ name: "light in the air", code: lampAirWGSL(columns, rows) }) };
  lampAir.airLight.value = kit.light;
  lampAir.airSum.value = kit.sum;
}
export const prepareLampAir = (renderer) => { if (!lampsShine) return; if (!kit) create(renderer); return kit.fill.built; };

// Street lamps within reach of the eye. The list of the whole quarter is long, and
// changes only when the eye has moved on.
const close = [];
let from = null, last, x = Infinity, z = Infinity;
function lampsAround(eye, heightAt) {
  const { points, count, turn } = lampHeads;
  if (!points || (from === points && last === turn && Math.hypot(eye.x - x, eye.z - z) < 6)) return;
  from = points; last = turn; x = eye.x; z = eye.z;
  close.length = 0;
  const strings = new Map();
  for (let i = 0; i < count; i++) {
    const [a, y, b] = points.subarray(3 * i, 3 * i + 3);
    if (Math.hypot(a - x, b - z) > street) continue;
    if (i < lampHeads.from || i < lampHeads.to) {
      // Those of squares hang higher, and are as bright on the ground.
      const high = i < lampHeads.from ? 1 : Math.max(1, (y - heightAt(a, b)) / 7);
      close.push([a, y, b, 17 * high, 0.3, 34 * high * high]);
    } else {
      // The bulbs of a string are many and small: five metres of it are one light.
      const key = Math.floor(a / 5) + "," + Math.floor(y / 5) + "," + Math.floor(b / 5), one = strings.get(key);
      if (one) { one[0] += a; one[1] += y; one[2] += b; one[3]++; } else strings.set(key, [a, y, b, 1]);
    }
  }
  for (const [a, y, b, n] of strings.values()) close.push([a / n, y / n, b / n, 6, -2, Math.min(4, 0.6 * n)]);
}

const found = [];
let used = 0;
// `kind`: 0 shines down from `along`, 1 is a beam in that direction, 2 the panes of
// a car of that half length.
function add(eye, px, py, pz, radius, along, kind, color, edge, power = 1) {
  const away = Math.hypot(px - eye.x, py - eye.y, pz - eye.z);
  if (away - radius > reach) return;
  const one = found[used] ??= new Float32Array(13);
  used++;
  one.set([px, py, pz, radius, along[0], along[1], along[2], kind, color[0] * power, color[1] * power, color[2] * power, edge, away - radius]);
}
const amber = [1, 0.70, 0.40], white = [0.86, 0.93, 1], red = [1, 0.06, 0.02], cabin = [1, 0.86, 0.62], down = [0, -1, 0];
const dip = 0.022;
// Lamps of everything that drives, as road-light.js and car-paint.js throw them on
// the street.
function drivers(eye, cars, actors, heightAt) {
  for (const { x, z, dx, dz, shape, alpha } of cars ?? []) {
    if (Math.hypot(x - eye.x, z - eye.z) > reach || !Number.isFinite(dx + dz)) continue;
    const { half, lamps } = carDesigns[carKind(shape)], y = heightAt(x, z), side = 0.62 * lamps[0] + 0.38 * lamps[1];
    const pair = Math.hypot(x - eye.x, z - eye.z) < 30 ? [-1, 1] : [0];
    for (const hand of pair)
      add(eye, x + dx * half - dz * side * hand, y + (lamps[2] + lamps[3]) / 2, z + dz * half + dx * side * hand,
        34, [dx, -dip, dz], 1, white, 22, 120 * alpha / pair.length);
    add(eye, x - dx * half, y + (lamps[6] + lamps[7]) / 2, z - dz * half, 3.5, [-dx, 0, -dz], 1, red, 1.2, 3 * alpha);
  }
  for (const { x, z, angle, mode } of actors ?? []) {
    const layout = coaches[mode];
    if (!layout || Math.hypot(x - eye.x, z - eye.z) > reach + 20) continue;
    const a = angle * Math.PI / 180, dx = Math.sin(a), dz = -Math.cos(a), half = layout.length / 2, y = heightAt(x, z), { front, rear } = layout.lamps;
    for (const hand of [-1, 1])
      add(eye, x + dx * half - dz * front.offset * hand, y + front.height, z + dz * half + dx * front.offset * hand, 40, [dx, -dip, dz], 1, white, 18, 130);
    add(eye, x - dx * half, y + rear.height, z - dz * half, 4, [-dx, 0, -dz], 1, red, 1.2, 4);
    add(eye, x, y + 1.9, z, 6, [dx * half * 0.9, 0, dz * half * 0.9], 2, cabin, 0, 3);
  }
}

// Before the city is drawn. `thick` is the share of light that falling snow, rain
// or haze turns aside on each metre. In fog, whoever marches through it adds up the
// light, so `gather` is false. Returns whether there is light to see.
export function lightAir(renderer, view, { cars, actors, heightAt, thick, gather = true }) {
  const lit = sky.lampMix.value;
  if (!lampsShine || !(lit > 0.02) || (gather && !(thick > 0)) || cut("lampair")) return rest();
  if (!kit) create(renderer);
  if (!kit.fill.ready) return rest();
  const eye = view.position, { work, columns, rows, light, sum, fill, dark } = kit;
  lampsAround(eye, heightAt);
  used = 0;
  for (const [x, y, z, radius, edge, power] of close) add(eye, x, y, z, radius, down, 0, amber, edge, power);
  drivers(eye, cars, actors, heightAt);
  // Those behind the back light nothing that is seen.
  const look = view.matrixWorld.elements, all = found.slice(0, used).filter((l) =>
    (l[0] - eye.x) * look[8] + (l[1] - eye.y) * look[9] + (l[2] - eye.z) * look[10] < l[3]);
  if (all.length > mostLamps) all.sort((a, b) => a[12] - b[12]).length = mostLamps;
  numbers.set(look, 0);
  const m = view.projectionMatrixInverse.elements, near = lightField.nearFrame.value;
  numbers.set([m[0], m[5], m[12], m[13], nearest, rate, thick, all.length], 16);
  numbers.set([near.x, near.y, near.z, near.w, 0, 0, 0, near.w > 0 ? 1 : 0], 24);
  all.forEach((l, i) => { for (let k = 0; k < 12; k++) numbers[32 + i * 12 + k] = k > 7 && k < 11 ? l[k] * lit : l[k]; });
  fill.run([{ bind: [work.numbers(numbers), lightField.cityGlow.value ?? dark, work.soft, light, sum], groups: [Math.ceil(columns / 8), Math.ceil(rows / 8)] }]);
  lampAir.airSpan.value.set(nearest, 1 / (rate * slices), 1, gather ? 1 : 0);
  return true;
}
// Nothing in the air is lit until the next call.
export function rest() {
  lampAir.airSpan.value.z = lampAir.airSpan.value.w = 0;
  return false;
}
