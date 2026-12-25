import { lampUniforms } from "../street-irradiance.js";
import { relight } from "../lamp-field.js";
import assert from "node:assert/strict";
function sample(x, z) {
  const { x: left, y: top } = lampUniforms.lampCorner.value;
  const { data, width } = lampUniforms.lampField.value.image;
  const i =
    (Math.floor((x - left) / 2) + width * Math.floor((z - top) / 2)) * 4;
  return Array.from(data.subarray(i, i + 4));
}
const pts = [-71, 14, 145, 1120, 34, -791];
relight(-77, 132, pts, 2);
assert.deepEqual(sample(-71, 145), [64, 64, 24, 128]);
assert.deepEqual(sample(-51, 145), [0, 0, 0, 0]);
const west = sample(-77, 145),
  east = sample(-65, 145);
assert(west[0] > west[1] && east[0] < east[1] && east[3] === west[3]);
assert(west[3] < 128 && west[3] > 45);
relight(11.9, 113.1, pts, 2);
assert.deepEqual(sample(-77, 145), west);
relight(-77, 132, [-73, 14, 145, -69, 14, 145], 2);
const pair = sample(-71, 145);
assert(pair[3] > 180 && pair[0] === pair[1]);
relight(-77, 132, pts, 0);
assert.deepEqual(sample(-71, 145), [0, 0, 0, 0]);
console.log(
  "Lamp direction, elevation, attenuation, overlap, recentering and removal passed",
);

// Exercise the aerial-to-street transition without moving the focus.
// An old field must disappear when a distant tile replaces it.
const { streetLights, setLamps, updateStreet, prepareField } = await import("../streets.js");
await prepareField();
const { setFixedLight } = await import("../lighting.js");
const { Scene, BoxGeometry, Object3D, Vector3, Color } = await import("three");
const scene = new Scene();
// A cached view would keep the square around a halo as black on the night sky.
const over = new Scene();
streetLights(scene, undefined, over);
const [poles, distant] = scene.children, [glow] = over.children;
assert(glow.isPoints);
const near = poles.geometry,
  far = distant.geometry;
const transforms = near.attributes.anchor.data;
assert.equal(
  transforms.array.byteLength + far.attributes.anchor.data.array.byteLength,
  288000,
);
assert.equal(near.index.count, 180);
assert.equal(far.index.count, 72);
const field = lampUniforms.lampField.value;
const version = field.version;
setFixedLight(false);
setLamps("west", -1, 0, new Float64Array([1212, 50, -170]));
updateStreet(-4, 50, 1370, 1, 900, { x: 800, z: 50 });
assert.equal(field.version, version);
assert.equal(lampUniforms.lampCorner.value.x, 1e6);
assert.equal(near.instanceCount, 1);
assert.equal(glow.geometry.drawRange.count, 1);
// Reconstruct every vertex in the shader and compare with the original
// independently transformed box parts, including all face colours.
const box = new BoxGeometry();
const reference = new Object3D();
const vertex = new Vector3(),
  actual = new Vector3();
for (const [part, [offset, y, w, h, d, night, day]] of [
  [0, 3.56, 0.118, 7.12, 0.118, 0x596175, 0x939ca0],
  [0.92, 7.12, 0.78, 0.135, 0.36, 0x947758, 0x555e62],
  [0, 0.37, 0.21, 0.74, 0.21, 0x404758, 0x687173],
  [0.33, 7.09, 0.66, 0.086, 0.086, 0x596175, 0x939ca0],
  [0.92, 7.025, 0.67, 0.066, 0.296, 0xffe6b2, 0xc5ced4],
].entries()) {
  reference.position.set(
    -4 + offset * Math.cos(-1.7),
    y,
    50 - offset * Math.sin(-1.7),
  );
  reference.rotation.y = -1.7;
  reference.scale.set(w, h, d);
  reference.updateMatrix();
  const [x, base, z, c, s, height] = transforms.array;
  assert.equal(height, 1);
  for (let i = 0; i < 24; i++) {
    vertex
      .fromBufferAttribute(box.attributes.position, i)
      .applyMatrix4(reference.matrix);
    const k = part * 24 + i;
    actual.fromBufferAttribute(near.attributes.position, k);
    actual.set(
      x + c * actual.x + s * actual.z,
      base + actual.y,
      z - s * actual.x + c * actual.z,
    );
    assert(actual.distanceTo(vertex) < 1e-6);
    const normal = box.attributes.normal;
    const tone = 0.48 + 0.42 * normal.getY(i) + 0.19 * normal.getX(i);
    for (const [name, hex] of [
      ["nightTint", night],
      ["dayTint", day],
    ]) {
      const expected = new Color(hex).multiplyScalar(tone);
      const tint = new Color().fromBufferAttribute(near.attributes[name], k);
      for (const channel of ["r", "g", "b"])
        assert(Math.abs(tint[channel] - expected[channel]) < 1e-6);
    }
  }
}
updateStreet(-4, 50, 1370, 1, 900, { x: 200, z: 50 });
assert.equal(field.version, version + 1);
assert(sample(-4, 50)[3] > 0);
updateStreet(-4, 50, 1370, 1, 900, { x: 50, z: 50 });
assert.equal(field.version, version + 1);
setLamps("west");
updateStreet(-4, 50, 1370, 1, 900, { x: 40, z: -750 });
assert.equal(lampUniforms.lampCorner.value.x, 1e6);
updateStreet(-4, 50, 1370, 1, 900, { x: -4, z: 50 });
assert.equal(near.instanceCount, 0);
assert.deepEqual(sample(-4, 50), [0, 0, 0, 0]);
setFixedLight(true);
setLamps("west", -1, 0, new Float64Array([1212, 50, -170]));
updateStreet(-4, 50, 1370, 1, 900, { x: -4, z: 50 });
assert.equal(poles.material.uniforms.daylight.value, true);
assert(!glow.visible);
console.log("Aerial light deferral, re-entry and lamp transforms passed");
const bulbVersion = glow.geometry.attributes.position.version;
setLamps("east", 0, 0, new Float64Array([900, 50, 0, 30, 50, 0, 520, 50, 0]));
updateStreet(-4, 50, 1370, 1, 900);
assert.equal(near.instanceCount, 2);
assert.equal(far.instanceCount, 1);
assert.equal(transforms.updateRanges[0].count, 12);
assert.equal(far.attributes.anchor.data.updateRanges[0].count, 6);
assert.equal(glow.geometry.drawRange.count, 0);
assert.equal(glow.geometry.attributes.position.version, bulbVersion);
const dayMatrices = transforms.array.slice(0, 12);
setFixedLight(false);
updateStreet(-4, 50, 1370, 1, 900);
assert.equal(glow.geometry.drawRange.count, 4);
assert.equal(glow.geometry.attributes.position.version, bulbVersion + 1);
assert.deepEqual(transforms.array.slice(0, 12), dayMatrices);

// Exercise both extremes of the same capped selection. No partial poles
// or stale instances when all visible lamps cross the detail threshold.
setLamps("west");
const dense = new Float64Array(6001 * 3);
setFixedLight(true);
for (const [offset, close] of [
  [0, true],
  [375, false],
  [660, false],
  [661, false],
]) {
  for (let i = 0; i < dense.length; i += 3) dense[i] = offset;
  setLamps("east", 0, 0, dense);
  updateStreet(0, 0, 300, 1, 900);
  const expected = offset > 660 ? 0 : 6000;
  assert.equal(near.instanceCount, close ? expected : 0);
  assert.equal(far.instanceCount, close ? 0 : expected);
  assert.equal(poles.visible, near.instanceCount > 0);
  assert.equal(distant.visible, far.instanceCount > 0);
}
console.log(
  "Lamp templates, colour, upload ranges and 6000-pole capacity passed",
);

// A hidden overview can prime one pending field when idle time is ample.
// The next approach must reuse the solved field and later flights stay lazy.
const { primeStreetField } = await import("../streets.js");
setFixedLight(false);
setLamps("east", 0, 0, new Float64Array([104, 80, 0]));
updateStreet(104, 80, 1370, 1, 900, { x: 900, z: 80 });
const initial = field.version;
primeStreetField({ timeRemaining: () => 1 });
assert.equal(field.version, initial);
primeStreetField({ timeRemaining: () => 20 });
assert.equal(field.version, initial + 1);
assert(sample(104, 80)[3] > 0);
updateStreet(104, 80, 1370, 1, 900, { x: 104, z: 80 });
assert.equal(field.version, initial + 1);
updateStreet(4, 80, 1370, 1, 900, { x: 900, z: 80 });
primeStreetField({ timeRemaining: () => 20 });
assert.equal(field.version, initial + 1);
assert.equal(lampUniforms.lampCorner.value.x, 1e6);
updateStreet(4, 80, 1370, 1, 900, { x: 4, z: 80 });
assert.equal(field.version, initial + 2);

// Old-town lanterns hang lower. Their light source must follow the fixture.
{
  setFixedLight(false);
  setLamps("east");
  setLamps("esplanadi", 0, 0, new Float64Array([420, 740, 0, 300, 740, 0]));
  updateStreet(400, 740, 1370, 1, 900, { x: 400, z: 740 });
  const bulbs = glow.geometry.attributes.position, lanes = near.attributes.anchor.data.array;
  for (let i = 0; i < 2; i++) {
    const height = lanes[6 * i + 5];
    assert(Math.abs(height - (lanes[6 * i] === 420 ? 0.77 : 1)) < 1e-6);
    assert(Math.abs(bulbs.getY(i) - lanes[6 * i + 1] - 7 * height + 0.02) < 1e-4);
  }
  setLamps("esplanadi");
}
