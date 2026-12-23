import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { mountRoofs, trimRoofs, disposeRoofs, kaivokatu } from "../roofs.js";
import { readSheet } from "../survey-sheet.js";
import { wallFrames } from "../wall-frames.js";
import { roofFrames } from "../roof-frames.js";
import { parts, reachOf } from "../roof-kinds.js";

const image = { data: new Uint8ClampedArray(512 * 512 * 4).fill(110), width: 512, height: 512 };
let count = 0, fittings;
for (const [key, tile] of Object.entries(JSON.parse(await readFile("public/city/index.json")))) {
  if (!["9327-4742", "9326-4741", "9329-4744", "9325-4744"].includes(key)) continue;
  const entry = { key, group: new T.Group(), city: [], kits: [] }, meshes = [];
  for (let i = 0; i < tile.parts; i++) {
    const name = key + "-" + i, bytes = await readFile("public/city/" + name + ".bin");
    const sheet = readSheet(Uint8Array.from(bytes).buffer, key, name);
    meshes.push(survey(bytes));
    const framed = { ...sheet, ...wallFrames(sheet, image) };
    entry.kits.push(roofFrames(framed, image).kit);
    const geometry = new T.BufferGeometry();
    geometry.boundingBox = new T.Box3().setFromArray(framed.vertices.filter((_, k) => k % 5 < 3));
    entry.city.push({ geometry });
  }
  const total = entry.kits.reduce((sum, kit) => sum + kit.paint.length / 4, 0);
  mountRoofs(entry);
  assert.equal(entry.group.children.length, 1, "one draw per tile");
  const [mesh] = entry.group.children;
  fittings ??= mesh.material;
  assert.equal(mesh.material, fittings);
  assert.equal(mesh.count, total);
  const matrix = new T.Matrix4(), at = new T.Vector3(), size = new T.Vector3(), turn = new T.Quaternion();
  const { paint } = mesh.geometry.attributes, box = new T.Box3().makeEmpty();
  for (const { geometry } of entry.city) box.union(geometry.boundingBox);
  box.expandByVector(new T.Vector3(1, 9, 1));
  const ray = new T.Raycaster();
  let checked = 0, stray = 0;
  for (let i = 0; i < total; i++) {
    mesh.getMatrixAt(i, matrix);
    assert(matrix.determinant() > 0);
    matrix.decompose(at, turn, size);
    assert(box.containsPoint(at), key + " " + at.toArray());
    // Central Station and the cathedral keep their own roofs.
    assert(!(at.x >= -95 && at.x <= 266 && at.z >= -560 && at.z <= 414));
    assert(!(at.x >= 640 && at.x <= 830 && at.z >= 310 && at.z <= 526));
    // Chimneys are sunk into the survey and cabinets stand on short legs. Caps and pots stand on
    // the piece below them.
    if ([parts.brick, parts.plant].includes(paint.getW(i)) && i % 3 === 0) {
      ray.set(new T.Vector3(at.x, 250, at.z), new T.Vector3(0, -1, 0));
      const roof = ray.intersectObjects(meshes)[0]?.point.y;
      if (!(roof > at.y - 0.7 && roof < at.y + size.y + 0.4)) stray++;
      checked++;
    }
    count++;
  }
  // The survey has a few roofs under other roofs.
  assert(stray <= checked * 0.03, key + " " + stray + " of " + checked);
  assert(checked > 10, key + " " + checked);
  // Fewer pieces are drawn from further away, and none is dropped before
  // it has folded away.
  const camera = new T.PerspectiveCamera(), centre = box.getCenter(new T.Vector3());
  let last = Infinity;
  for (const height of [0, 300, 500, 800, 1200, 2500]) {
    camera.position.set(centre.x, box.max.y + height, centre.z);
    trimRoofs(entry, camera);
    assert(mesh.count <= last);
    last = mesh.count;
    for (let i = mesh.count; i < total; i += 97) {
      mesh.getMatrixAt(i, matrix);
      matrix.decompose(at, turn, size);
      assert(reachOf(size.x, size.y, size.z, paint.getW(i)) <= height + 9 + 1e-3);
    }
  }
  assert.equal(last, 0);
  disposeRoofs(entry);
  assert.equal(entry.group.children.length, 0);
}
console.log("Verified", count, "roof fittings, attachment, landmark exclusions, ranges and disposal");

const assembly = kaivokatu();
assert.ok(assembly.geometry.attributes.paint);
assert.notEqual(assembly.material, fittings);
assert.equal(assembly.material.uniforms.daylight, fittings.uniforms.daylight);
assert.equal(assembly.material.vertexShader, fittings.vertexShader);
assert.equal(assembly.material.fragmentShader, fittings.fragmentShader);
assert.ok(assembly.count < 380);
function survey(bytes) {
  const vertices = new Float32Array(
    bytes.buffer,
    bytes.byteOffset,
    bytes.byteLength / 4,
  );
  const g = new T.BufferGeometry();
  g.setAttribute(
    "position",
    new T.InterleavedBufferAttribute(
      new T.InterleavedBuffer(vertices, 5),
      3,
      0,
    ),
  );
  return new T.Mesh(g);
}
const base = JSON.parse(await readFile("public/city/index.json"))["9327-4742"];
for (const names of [
  Array.from({ length: base.parts }, (_, i) => "9327-4742-" + i),
  ["detail/17-74616-37939", "detail/17-74617-37939"],
]) {
  const mesh = await Promise.all(names.map(async (name) => survey(await readFile("public/city/" + name + ".bin"))));
  let posts = 0;
  for (let i = 0; i < assembly.count; i++) {
    const m = new T.Matrix4();
    assembly.getMatrixAt(i, m);
    const p = new T.Vector3(),
      size = new T.Vector3();
    m.decompose(p, new T.Quaternion(), size);
    assert.ok(m.determinant() > 0);
    if (size.y < 1) continue;
    const ray = new T.Raycaster(
      new T.Vector3(p.x, 70, p.z),
      new T.Vector3(0, -1, 0),
    );
    const surface = ray.intersectObjects(mesh)[0]?.point.y;
    assert.ok(
      Math.abs(surface - p.y) < size.y / 2,
      [p.x, p.y, p.z, size.y, surface].join(),
    );
    posts++;
  }
  assert.ok(posts > 100);
  console.log(
    posts,
    "Kaivokatu posts and equipment bases on",
    names.length,
    "mesh parts",
  );
}
