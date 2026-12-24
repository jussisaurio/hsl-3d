import { coaches } from "../domain/coach.js";
import { leafMotion } from "../domain/coach-doors.js";
import { mirrorRadius } from "../fleet-envelope.js";
import { openingRequest, shellRequest, cabinGroups } from "../domain/fleet-assets.js";
import { train } from "../domain/train.js";
import { checkCarriage } from "./carriage-view.test.js";
import { createHash } from "node:crypto";
import { sampleTile } from "../surface.js";
import { carLevels } from "../car-model.js";
import { assemblePerson, person } from "../pedestrian-model.js";
import assert from "node:assert/strict";
import { InstancedBufferAttribute, InstancedMesh, Matrix4, Frustum } from "three";
import { closeModel } from "../cabin-model.js";
import { model } from "../vehicle-model.js";
import { layoutCarriage } from "../carriage-atlas.js";
import { mirrorFleet, nearCorner, indexVehicle, unpackVehicle, uploadInstances } from "../fleet-buffers.js";

// Compare the posed mesh inputs independently of the worker packing path.
// Retain all original triangles except those with two identical skinning inputs.
for (const close of [true, false]) {
  const raw = assemblePerson(close).toNonIndexed(), mesh = person(close);
  const expanded = mesh.toNonIndexed();
  const { position, joint } = raw.attributes;
  const keep = [];
  for (let i = 0; i < position.count; i += 3) {
    const keys = [i, i + 1, i + 2].map(v => [
      position.getX(v), position.getY(v), position.getZ(v),
      joint.getX(v), joint.getY(v),
    ].join(","));
    if (new Set(keys).size === 3) keep.push(i, i + 1, i + 2);
  }
  assert.equal(keep.length, expanded.attributes.position.count);
  for (const [name, { array, itemSize }] of Object.entries(raw.attributes)) {
    const expected = new Float32Array(keep.length * itemSize);
    keep.forEach((v, i) => expected.set(array.subarray(v * itemSize, (v + 1) * itemSize), i * itemSize));
    assert.deepEqual(expanded.attributes[name].array, expected, name);
  }
  const bytes = Object.values(mesh.attributes).reduce((sum, a) => sum + a.array.byteLength, mesh.index.array.byteLength);
  console.log("Pedestrian bytes", close, bytes);
  assert(bytes <= (close ? 178000 : 15000));
}

let original = 0, packed = 0;
const verify = (expected, actual) => {
  const index = actual.index.array;
  assert.equal(index.length, expected.attributes.position.count);
  assert.equal(index.BYTES_PER_ELEMENT, actual.attributes.position.count <= 65535 ? 2 : 4);
  packed += index.byteLength;
  for (const [name, { array, itemSize }] of Object.entries(expected.attributes)) {
    const source = actual.getAttribute(name);
    assert.equal(source.itemSize, itemSize);
    assert.equal(source.count, actual.attributes.position.count);
    const expanded = new Float32Array(array.length);
    for (let i = 0; i < index.length; i++)
      for (let j = 0; j < itemSize; j++)
        expanded[i * itemSize + j] = source.array[index[i] * itemSize + j];
    assert(Buffer.from(expanded.buffer).equals(Buffer.from(array.buffer)), name);
    original += array.byteLength;
    packed += source.array.byteLength;
  }
};

// Exercise the real worker message and transfer contracts in Node.
const snapshots = {};
let landmarksChecked = false;
globalThis.self = {
  postMessage(message, transfer) {
    const result = structuredClone(message, { transfer });
    if (result.kind === "landmarks") {
      const { mesh, finishes: { palette } } = result;
      let bytes = palette.byteLength;
      {
        const { finish, ...rest } = mesh.attributes;
        assert(finish.array instanceof Uint8Array && finish.itemSize === 4);
        const count = finish.array.length / 4;
        for (let i = 0; i < count; i++) assert(finish.array[i * 4] * 4 < palette.length);
        for (const { array, itemSize } of Object.values(rest)) {
          assert.equal(array.length, count * itemSize);
          assert(array.every(Number.isFinite));
          bytes += array.byteLength;
        }
        for (const i of mesh.index) assert(i < count);
        // Fine mouldings follow the coarse range on whole triangles.
        for (const { far, near, coarse } of mesh.parts)
          assert(far[1] > 0 && far[1] < coarse && coarse < near[1] && coarse % 3 === 0);
        bytes += finish.array.byteLength + mesh.index.byteLength;
      }
      assert(bytes <= 5.8e6, "landmark packet " + bytes);
      landmarksChecked = true;
      console.log("Landmark packet bytes", bytes);
      return;
    }
    const { mode, parts, layout, kind } = result;
    for (const part of Object.values(parts)) {
      const geometry = unpackVehicle(part);
      const sphere = geometry.boundingSphere.clone();
      geometry.computeBoundingSphere();
      assert.deepEqual(sphere, geometry.boundingSphere);
    }
    if (mode === "cars") {
      for (const [level, model] of Object.entries(carLevels()))
        verify(model, unpackVehicle(parts[level]));
      return;
    }
    if (mode === "pedestrians") {
      const near = person(true), copy = unpackVehicle(parts.near);
      assert.deepEqual(copy.index.array,near.index.array);
      for (const [name,attr] of Object.entries(near.attributes))
        assert.deepEqual(copy.getAttribute(name).array,attr.array);
      const far = person(), distant = unpackVehicle(parts.far);
      assert.deepEqual(distant.index.array,far.index.array);
      for (const [name,attr] of Object.entries(far.attributes))
        assert.deepEqual(distant.getAttribute(name).array,attr.array);
      return;
    }
    const expected = kind === "cabin" ? closeModel(mode) : {body:model(mode, kind === "shell")};
    // Keep a snapshot of the verified fleet geometry. The worker and the
    // unindexed comparison below both use the same primitive assembler.
    const models = createHash("sha256");
    for (const part of Object.values(expected))
      for (const key of ["position", "normal", "uv", "coat"])
        models.update(part.attributes[key].array);
    if ((mode === "bus" || mode === "tram") && kind === "cabin")
      checkCarriage(unpackVehicle(parts.body), parts.body.boxes, mode);
    if (mode === "train" && kind === "cabin") {
      assert.deepEqual(layout, layoutCarriage(expected.body));
      checkCarriage(unpackVehicle(parts.body), parts.body.boxes);
      models.update(JSON.stringify(layout));
    }
    const key = mode + "/" + kind;
    assert(!Object.hasOwn(snapshots, key), "Duplicate worker reply " + key);
    snapshots[key] = models.digest("hex");
    for (const [role, geometry] of Object.entries(expected)) {
      const coach = coaches[mode];
      const {position, coat} = geometry.attributes;
      const limit = parts[role].mirrorRadius;
      assert.equal(limit, mirrorRadius(geometry.attributes, coach));
      for (let i = 0; i < position.count; i++) {
        const leaf = coach && leafMotion(coat.getW(i),coach);
        const y = position.getY(i);
        for (let phase = 0; phase <= (leaf ? 2 : 0); phase++) {
          const x = position.getX(i) - (phase ? leaf.unplug : 0);
          const z = Math.abs(position.getZ(i) + (phase === 2 ? leaf.travel : 0));
          const pivot = coach?.rail?.anchors.rearJoint;
          const radius = pivot
            ? Math.hypot(y, pivot + Math.hypot(x, z - pivot))
            : Math.hypot(x, y, z);
          assert(radius + 1 <= limit + 1e-6, mode);
          if (mode === "train") assert(z <= train.length / 2);
        }
      }
    }
    for (const [role,geometry] of Object.entries(expected)) verify(geometry, unpackVehicle(parts[role]));
  },
};
async function loadWorker(role) {
  if (process.argv.includes("--pages")) {
    const { readFile } = await import("node:fs/promises");
    const { readManifest } = await import("../infrastructure/pages-manifest.js");
    const { paths, bootstrap } = readManifest(await readFile("dist-pages/sw.js", "utf8"));
    const entries = paths.filter(
      name => name.startsWith("assets/" + role + ".worker-") && name.endsWith(".js"),
    );
    assert.equal(entries.length, 1);
    assert.equal(bootstrap.includes(entries[0]), role === "exterior");
    // Bundled workers must load without a page or renderer.
    await import("../dist-pages/" + entries[0]);
  } else if (process.argv.includes("--dist")) {
    // A standard local Vite build has no Pages service worker manifest.
    const { readdir } = await import("node:fs/promises");
    const directory = new URL("../dist/assets/", import.meta.url);
    const entries = (await readdir(directory)).filter(
      name => name.startsWith(role + ".worker-") && name.endsWith(".js"),
    );
    assert.equal(entries.length, 1, "Expected one bundled " + role + " worker");
    await import(new URL(entries[0], directory));
  } else await import("../" + role + ".worker.js");
  return self.onmessage;
}
const exterior = await loadWorker("exterior");
const cabin = await loadWorker("cabin");
const interiors = {kind:"cabin", modes:Object.values(cabinGroups).flat()};
assert.throws(() => exterior({ data: interiors }), /Unexpected exterior/);
assert.throws(() => cabin({ data: shellRequest }), /Unexpected cabin/);
exterior({ data: openingRequest });
exterior({ data: shellRequest });
cabin({ data: interiors });
exterior({ data: {kind:"landmarks", grid: sampleTile(0, 0, () => 4) } });
// Check each tier independently of worker scheduling and delivery order.
assert.deepEqual(snapshots, {
  "bus/cabin": "a78a8bf8ef01862c4dd176d702990f5d3fc0026fbeca19f57e426fab2de54943",
  "bus/opening": "05d6416aa63cfbae2559240b11a41a46f7bd583085cde5462c9c7669a199cb24",
  "bus/shell": "8c2f0bf43b19a7c18294fe0b822ac20e60b518ecf2ef54f2bf385ce76eba7482",
  "ferry/opening": "57261052bbf4990a4d121d2544f0ef04c4db28176336ffeaa4805d9efe156bfe",
  "ferry/shell": "afa570cda67242de3612da0192705a628cc669566e988eb5c9082b10311ffa4b",
  "train/cabin": "424520f7cb62b700fb6544a61aec6a8d156a04a67d67c15da177994b63c19f0d",
  "train/opening": "c07c82724ce53477e6b16f24a74c4db99564d5ae9436c84e2c37727487510ede",
  "train/shell": "fd51cfce8003176b480ede097db0c2fb701d3a50d42393e10f5051b59fb0c304",
  "tram/cabin": "b621e103406b6abc900fde589ee460b56d1d9d37f871fcad9dfd9d79d8442ac4",
  "tram/opening": "f79a1e7cd9742431df1a55bc4a6009ac07b4ee28a54c86877ab5f51886de1707",
  "tram/shell": "ab22e222901943ab6938a5d65bc885e4adf380d699d7b4b952a53fe60d26c727"
});
assert(landmarksChecked, "Missing landmark worker response");
delete globalThis.self;
for (const mode of ["bus", "tram", "train", "ferry"]) {
  const far = model(mode, false);
  verify(far, indexVehicle(far.clone()));
}
assert(packed < original * 0.55);
console.log("Vehicle geometry bytes", { original, packed });

for (const size of [2, 4, 16]) {
  const attribute = new InstancedBufferAttribute(new Float32Array(1024 * size), size);
  uploadInstances(attribute, 1024);
  uploadInstances(attribute, 3);
  assert.equal(attribute.version, 2);
  assert.deepEqual(attribute.updateRanges, [{ start: 0, count: 3 * size }]);
}

const view = new Frustum().setFromProjectionMatrix(new Matrix4());
const batch = new InstancedMesh(undefined, undefined, 3);
batch.userData.mirrorRadius = mirrorRadius(model("bus", true).attributes, coaches.bus);
batch.glazing = new InstancedMesh(undefined, undefined, 3);
batch.setMatrixAt(0, new Matrix4().makeTranslation(-100, 0, 0));
batch.setMatrixAt(1, new Matrix4().makeTranslation(batch.userData.mirrorRadius, 0, 0));
batch.setMatrixAt(2, new Matrix4().makeTranslation(49, 0, 0));
const empty = new InstancedMesh(undefined, undefined, 0);
const batches = [batch, empty];
uploadInstances(batch.instanceMatrix, 3);
const version = batch.instanceMatrix.version;
function checkMirror(count) {
  mirrorFleet(batches, view);
  for (const mesh of [batch, batch.glazing]) {
    assert.equal(mesh.count, count);
    assert.equal(mesh.visible, count > 0);
  }
  mirrorFleet(batches);
  for (const mesh of [batch, batch.glazing]) {
    assert.equal(mesh.count, 3);
    assert(mesh.visible);
  }
  assert(empty.visible);
  assert.equal(batch.instanceMatrix.version, version);
  assert.deepEqual(batch.instanceMatrix.updateRanges, [{start: 0, count: 48}]);
}
checkMirror(2);
// With the road batch reflected, local +49 appears at world -49.
view.setFromProjectionMatrix(new Matrix4().makeTranslation(49, 0, 0));
checkMirror(0);
batch.scale.x = -1;
checkMirror(3);
batch.scale.x = 1;
// Transforms count from the corner that the batch stands on.
batch.position.x = -98;
checkMirror(3);
batch.position.x = 0;
{
  const { x, y, z } = nearCorner({ x: 30010, z: -20033 });
  assert.deepEqual([x, y, z], [30016, 0, -20032]);
}
view.setFromProjectionMatrix(new Matrix4());
batch.setMatrixAt(1, new Matrix4().makeTranslation(100, 0, 0));
checkMirror(0);
batch.userData.mirrorRadius = mirrorRadius(model("train", true).attributes);
// Only the combination of the 6 m bend and 3 m grade reaches the frustum.
batch.setMatrixAt(2, new Matrix4().makeTranslation(batch.userData.mirrorRadius + 9, 0, 0));
for (const name of ["offsets", "grades"])
  batch.geometry.setAttribute(name, new InstancedBufferAttribute(new Float32Array(12), 4));
checkMirror(0);
batch.geometry.attributes.offsets.setW(2, -6);
batch.geometry.attributes.grades.setW(2, 3);
checkMirror(3);
