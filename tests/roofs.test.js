import "../tools/in-turn.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { mountRoofs, trimRoofs, disposeRoofs, kaivokatu } from "../roofs.js";
import { roofLayout } from "../presentation/roof-layout.js";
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
  const total = entry.kits.reduce((sum, kit) => sum + kit.length / 16, 0);
  const layout = roofLayout(entry.kits.map((kit, i) => {
    const { min, max } = entry.city[i].geometry.boundingBox;
    return { kit, min: min.toArray(), max: max.toArray() };
  }));
  entry.roofLayout = structuredClone(layout, { transfer: Object.values(layout).map((a) => a.buffer) });
  mountRoofs(entry);
  assert.equal(entry.roofLayout, null);
  assert.equal(entry.group.children.length, 2, "one draw for the view and one for the sun");
  const [mesh, casters] = entry.group.children;
  assert(!mesh.layers.isEnabled(1) && !casters.layers.isEnabled(0));
  assert.equal(mesh.geometry.index.count, 18, "three faces to a box");
  fittings ??= mesh.material;
  assert.equal(mesh.material.vertexShader, fittings.vertexShader);
  assert.equal(mesh.material.uniforms.daylight, fittings.uniforms.daylight);
  const { data } = mesh.material.uniforms.kit.value.image, { slot } = mesh.geometry.attributes;
  assert.ok(slot.array.length === total && slot.array.every((v, i) => v === i), "the list stands still");
  // What a camera is given to draw, as numbers of pieces.
  const ranges = (list) => { const got = new Set(); for (let k = 0; k < list.length; k += 2) for (let i = 0; i < list[k + 1]; i++) { assert(!got.has(list[k] + i)); got.add(list[k] + i); } return got; };
  const matrix = new T.Matrix4(), at = new T.Vector3(), size = new T.Vector3(), turn = new T.Quaternion();
  const read = (i) => {
    const o = i * 16, d = data;
    matrix.set(d[o], d[o + 4], d[o + 8], d[o + 12], d[o + 1], d[o + 5], d[o + 9], d[o + 13],
      d[o + 2], d[o + 6], d[o + 10], d[o + 14], 0, 0, 0, 1);
    matrix.decompose(at, turn, size);
    return d[o + 15];
  };
  const box = new T.Box3().makeEmpty();
  for (const { geometry } of entry.city) box.union(geometry.boundingBox);
  box.expandByVector(new T.Vector3(1, 9, 1));
  const ray = new T.Raycaster();
  let checked = 0, stray = 0, solid = 0;
  for (let i = 0; i < total; i++) {
    const part = read(i);
    assert(matrix.determinant() > 0);
    assert(box.containsPoint(at), key + " " + at.toArray());
    // Central Station and the cathedral keep their own roofs.
    assert(!(at.x >= -95 && at.x <= 266 && at.z >= -560 && at.z <= 414));
    assert(!(at.x >= 640 && at.x <= 830 && at.z >= 310 && at.z <= 526));
    // Chimneys are sunk into the survey and cabinets stand on short legs. Caps and pots stand on
    // the piece below them.
    if ([parts.brick, parts.plant].includes(part) && solid++ % 3 === 0) {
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
  // The sun sees only what is wide enough for its map.
  assert(casters.count > 0 && casters.count < total * 0.35, key + " " + casters.count + " of " + total);
  // Every piece that has not folded away is listed once, and few others.
  const camera = new T.PerspectiveCamera(), centre = box.getCenter(new T.Vector3());
  const clip = new T.Matrix4(), frustum = new T.Frustum(), turned = [];
  for (const height of [0, 60, 300, 500, 800, 2500]) for (const yaw of [0, 0.1, 1.7, 3.6]) {
    camera.position.set(centre.x - 200, box.max.y + height, centre.z + 100);
    camera.rotation.set(-Math.min(1.4, height / 500), yaw, 0, "YXZ");
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    trimRoofs(entry, camera);
    let list;
    mesh.onBeforeRender({ getContext: () => ({ getExtension: () => ({ next: (l) => { list = l && [...l]; } }) }) }, null, camera);
    const listed = ranges(list), drawn = listed.size;
    if (height === 0 && yaw !== 0.1) turned.push(drawn);
    let seen = 0, open = 0;
    for (let i = 0; i < total; i++) {
      const part = read(i);
      if (at.distanceTo(camera.position) >= reachOf(size.x, size.y, size.z, part)) continue;
      open++;
      if (frustum.containsPoint(at)) { seen++; assert(listed.has(i), [key, height, yaw, i].join()); }
    }
    assert(mesh.visible || !open);
    assert(drawn < seen * 1.8 + 500, [key, height, drawn, seen].join());
    if (height === 2500) assert.equal(drawn, 0);
  }
  assert(turned.some((n) => n < total * 0.6), [key, "looks away", total, ...turned].join());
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
