import "../tools/in-turn.js";
import { coaches } from "../domain/coach.js";
import { leafMotion } from "../domain/coach-doors.js";
import { mirrorRadius } from "../fleet-envelope.js";
import { openingRequest, shellRequest, lateRequest, cabinGroups } from "../domain/fleet-assets.js";
import { train } from "../domain/train.js";
import { checkCarriage } from "./carriage-view.test.js";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { carLevels } from "../car-model.js";
import { assemblePerson, person } from "../pedestrian-model.js";
import assert from "node:assert/strict";
import { InstancedBufferAttribute, InstancedMesh, Matrix4, Frustum } from "three";
import { broadFirst } from "../broad-list.js";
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
  assert(bytes <= (close ? 214000 : 15000));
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
globalThis.self = {
  postMessage(message, transfer) {
    const result = structuredClone(message, { transfer });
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
    for (const [role,geometry] of Object.entries(expected)) {
      // Shells come with their wide surfaces first. The same triangles, in the
      // order that sorting the unpacked ones gives.
      const { ends } = parts[role];
      assert.equal(!!ends, kind === "shell" && role === "body");
      if (ends) {
        const order = Uint32Array.from({ length: geometry.attributes.position.count }, (_, i) => i);
        assert.deepEqual(broadFirst(geometry.attributes.position.array, order), ends);
        assert.equal(ends.at(-1), order.length);
        for (const attribute of Object.values(geometry.attributes)) {
          const { array, itemSize } = attribute, from = array.slice();
          order.forEach((v, i) => array.set(from.subarray(v * itemSize, (v + 1) * itemSize), i * itemSize));
        }
      }
      verify(geometry, unpackVehicle(parts[role]));
    }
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
const late = await loadWorker("late");
const interiors = {kind:"cabin", modes:Object.values(cabinGroups).flat()};
assert.throws(() => exterior({ data: interiors }), /Unexpected exterior/);
assert.throws(() => cabin({ data: shellRequest }), /Unexpected cabin/);
exterior({ data: openingRequest });
exterior({ data: shellRequest });
assert.throws(() => exterior({ data: lateRequest }), /Unexpected shell mode/);
late({ data: lateRequest });
cabin({ data: interiors });
// Check each tier independently of worker scheduling and delivery order. Every
// vehicle has a file of its own, so two people who change different ones never
// meet. Look at the vehicle first, then `node tests/fleet-buffers.test.js --write`.
const folder = new URL("./fingerprints/", import.meta.url), found = {};
for (const key of Object.keys(snapshots).sort()) {
  const [mode, kind] = key.split("/");
  (found[mode] ??= {})[kind] = snapshots[key];
}
const writing = process.argv.includes("--write");
if (writing) assert(!process.argv.includes("--pages") && !process.argv.includes("--dist"), "Write from the sources, not from a build");
else assert.deepEqual(readdirSync(folder).sort(), Object.keys(found).sort().map((mode) => mode + ".json"));
for (const [mode, kinds] of Object.entries(found)) {
  const file = new URL(mode + ".json", folder), text = JSON.stringify(kinds, null, 2) + "\n";
  if (!writing) assert.deepEqual(kinds, JSON.parse(readFileSync(file, "utf8")), "The shape of this vehicle changed: " + mode);
  else if (!existsSync(file) || readFileSync(file, "utf8") !== text) {
    writeFileSync(file, text);
    console.log("New fingerprint", mode);
  }
}
if (writing) for (const name of readdirSync(folder)) if (!found[name.replace(".json", "")]) rmSync(new URL(name, folder));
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
