import { lampUniforms, relight } from "./street-irradiance.js";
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
const { streetLights, setLamps, updateStreet } = await import("./streets.js");
const { daylight } = await import("./lighting.js");
const { Scene, Object3D, Matrix4, Color } = await import("three");
const scene = new Scene();
streetLights(scene);
const [poles, glow] = scene.children;
const field = lampUniforms.lampField.value;
const version = field.version;
daylight.value = false;
setLamps("west", -1, 0, new Float64Array([1212, 50, -170]));
updateStreet(-4, 50, 1370, 1, 900, { x: 800, z: 50 });
assert.equal(field.version, version);
assert.equal(lampUniforms.lampCorner.value.x, 1e6);
assert.equal(poles.count, 5);
assert.equal(glow.geometry.drawRange.count, 1);
const expected = new Object3D();
expected.position.set(-4, 3.56, 50);
expected.rotation.y = -1.7;
expected.scale.set(0.118, 7.12, 0.118);
expected.updateMatrix();
const actual = new Matrix4();
poles.getMatrixAt(0, actual);
for (let i = 0; i < 16; i++)
  assert(Math.abs(actual.elements[i] - expected.matrix.elements[i]) < 1e-6);
const tint = new Color();
poles.getColorAt(0, tint);
assert.equal(tint.getHex(), 0x596175);
updateStreet(-4, 50, 1370, 1, 900, { x: 200, z: 50 });
assert.equal(field.version, version + 1);
assert(sample(-4, 50)[3] > 0);
updateStreet(-4, 50, 1370, 1, 900, { x: 50, z: 50 });
assert.equal(field.version, version + 1);
setLamps("west");
updateStreet(-4, 50, 1370, 1, 900, { x: 40, z: -750 });
assert.equal(lampUniforms.lampCorner.value.x, 1e6);
updateStreet(-4, 50, 1370, 1, 900, { x: -4, z: 50 });
assert.equal(poles.count, 0);
assert.deepEqual(sample(-4, 50), [0, 0, 0, 0]);
daylight.value = true;
setLamps("west", -1, 0, new Float64Array([1212, 50, -170]));
updateStreet(-4, 50, 1370, 1, 900, { x: -4, z: 50 });
poles.getColorAt(0, tint);
assert.equal(tint.getHex(), 0x939ca0);
assert(!glow.visible);
console.log("Aerial light deferral, re-entry and lamp transforms passed");
const bulbVersion = glow.geometry.attributes.position.version;
setLamps("east", 0, 0, new Float64Array([900, 50, 0, 30, 50, 0]));
updateStreet(-4, 50, 1370, 1, 900);
assert.equal(poles.count, 10);
assert.equal(glow.geometry.drawRange.count, 0);
assert.equal(glow.geometry.attributes.position.version, bulbVersion);
const dayMatrices = poles.instanceMatrix.array.slice(0, 16 * poles.count);
daylight.value = false;
updateStreet(-4, 50, 1370, 1, 900);
assert.equal(glow.geometry.drawRange.count, 3);
assert.equal(glow.geometry.attributes.position.version, bulbVersion + 1);
assert.deepEqual(poles.instanceMatrix.array.slice(0, 16 * poles.count), dayMatrices);
