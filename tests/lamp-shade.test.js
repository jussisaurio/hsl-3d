import assert from "node:assert/strict";
import test from "node:test";
import { Matrix4, OrthographicCamera, Quaternion, Scene, Vector3 } from "three";
import { budget, lampShade, model, shapes } from "../presentation/lamp-shade.js";
import { mast } from "../domain/squares.js";
import { classic } from "../presentation/lamp-view.js";
import { daylight } from "../lighting.js";
import { drawThin, invalidateSun, updateSun } from "../sunlight.js";
import { initialBytes } from "../gpu/stream-prefix.js";

// The square of the sun map around (0, 18, 0), for a sun that high in degrees.
function mapAt(degrees, texel = 160 / 1024) {
  const light = new OrthographicCamera(), up = degrees * Math.PI / 180;
  light.position.set(Math.cos(up), Math.sin(up), 0);
  light.lookAt(0, 0, 0);
  const rays = new Matrix4().makeRotationFromQuaternion(new Quaternion().copy(light.quaternion).invert());
  const { x, y } = new Vector3(0, 18, 0).applyMatrix4(rays);
  return { a: x, b: y, width: 160, texel, rays };
}
const lamps = (places) => Float32Array.from(places.flatMap(([x, z, kind = 1]) => [x, 0, z, 1, 0, kind]));
const drawn = ({ mesh }) => mesh.geometry.drawRange.count / 3;
// Height of the highest corner within three metres of a place.
function heightAt({ mesh: { geometry } }, x, z) {
  const { array } = geometry.attributes.position, { array: index } = geometry.index;
  let top = 0;
  for (const i of index.subarray(0, geometry.drawRange.count)) if (Math.hypot(array[3 * i] - x, array[3 * i + 2] - z) < 3) top = Math.max(top, array[3 * i + 1]);
  return top;
}

test("a rod is as wide as asked from every side, on a phone 24 cm", () => {
  const { points } = model(shapes.modern.slice(0, 1), 0.24);
  for (let k = 0; k < 360; k += 5) {
    const at = [];
    for (let i = 0; i < points.length; i += 3) at.push(points[i] * Math.cos(k * Math.PI / 180) + points[i + 2] * Math.sin(k * Math.PI / 180));
    const wide = Math.max(...at) - Math.min(...at);
    assert(wide > 0.2399 && wide < 0.28, `${wide} at ${k}`);
  }
});

test("lamps on all sides are in the map, those beside it are not", () => {
  const shade = lampShade();
  shade.fill(lamps([[0, -60], [0, 60], [60, 0], [-60, 0], [0, 200], [0, -200]]), 6, new Float32Array(), 0, 0, mapAt(50));
  for (const [x, z] of [[0, -60], [0, 60], [60, 0], [-60, 0]]) assert(heightAt(shade, x, z) > 7, `${x} ${z}`);
  for (const z of [200, -200]) assert.equal(heightAt(shade, 0, z), 0);
});

test("the lamp shadow uses its live bounds and upload ranges away from the origin", () => {
  const shade = lampShade(), { geometry } = shade.mesh;
  for (const x of [1800, -2500]) {
    const z = 1200, map = mapAt(50);
    const center = new Vector3(x, 18, z).applyMatrix4(map.rays);
    map.a = center.x;
    map.b = center.y;
    const street = lamps([[x, z], [x + 301, z]]);
    shade.fill(street, 2, new Float32Array(), x, z, map);
    const { index, attributes: { position }, boundingSphere } = geometry;
    assert.equal(boundingSphere.center.x, x);
    assert.equal(boundingSphere.center.z, z);
    const count = geometry.drawRange.count;
    assert(count > 0 && count < index.count);
    assert.equal(initialBytes(index.array), count * 2);
    const indices = index.array.subarray(0, count);
    assert.equal(initialBytes(position.array), (Math.max(...indices) + 1) * 12);
    for (const i of indices)
      assert(boundingSphere.containsPoint(new Vector3().fromBufferAttribute(position, i)));
  }
});

test("every kind of lamp has a shape", () => {
  const shade = lampShade();
  shade.fill(lamps([[0, 0], [20, 0, classic]]), 2, lamps(Object.values(mast).map((kind) => [-20 * kind, 20, kind])), 0, 0, mapAt(50));
  assert.equal(drawn(shade), Object.values(shapes).reduce((sum, shape) => sum + model(shape, 0.24).corners.length / 3, 0));
});

test("a low sun or a full square never costs more than the budget, and the farthest lamps shrink away", () => {
  const shade = lampShade(), places = [];
  for (let x = -640; x <= 640; x += 20) for (let z = -80; z <= 80; z += 20) places.push([x, z]);
  shade.fill(lamps(places), places.length, new Float32Array(), 0, 0, mapAt(6));
  assert(drawn(shade) > 0.9 * budget && drawn(shade) <= budget, `${drawn(shade)}`);
  const row = places.filter(([, z]) => z === 0).map(([x]) => heightAt(shade, x, 0)).slice(places.length / 18 | 0);
  for (let i = 1; i < row.length; i++) assert(row[i] <= row[i - 1] + 1e-3);
  assert(row[0] > 7 && row.some((height) => height > 0.1 && height < 5) && row.at(-1) === 0, row.join());
});

test("only the nearest map shows them, and they ask for no map", () => {
  daylight.value = true;
  Object.defineProperty(navigator, "hardwareConcurrency", { value: 8, configurable: true });
  const scene = new Scene(), shade = lampShade(), seen = [], one = lamps([[0, 0]]);
  scene.add(shade.mesh);
  // Several meshes know the light by its one layer, see monument-draw.js.
  const renderer = { getRenderTarget: () => null, setRenderTarget() {}, render: (_, { layers }) => seen.push([layers.mask, shade.mesh.layers.test(layers) && shade.mesh.visible]) };
  const widths = [];
  drawThin((map) => { widths.push(map.width); return shade.fill(one, 1, new Float32Array(), 0, 0, map); });
  invalidateSun();
  updateSun(renderer, scene, 0, 0, 60);
  assert.deepEqual([widths, seen, shade.mesh.visible], [[160], [[2, true]], false]);
  updateSun(renderer, scene, 0, 0, 60);
  assert.equal(seen.length, 1);
  updateSun(renderer, scene, 0, 0, 300);
  assert.deepEqual([widths, seen], [[160], [[2, true], [2, false]]]);
  drawThin(null);
});
