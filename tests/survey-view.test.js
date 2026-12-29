import { indexSurvey } from "../survey-index.js";
import {
  Box3,
  Vector3,
  Sphere,
  Frustum,
  Matrix4,
  BufferGeometry,
  InterleavedBuffer,
  InterleavedBufferAttribute,
  Mesh,
  PerspectiveCamera,
  BufferAttribute,
} from "three";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { surveyBounds, clipSurvey, veil, nearestSquared, farthestSquared } from "../survey-view.js";

// Interior, face, exterior and degenerate boxes at a nonzero packed offset.
for (const size of [0, 8]) {
  const box = new Box3(new Vector3(-2, 1, -6), new Vector3(size, 1 + size, 4));
  const packed = new Float32Array(12);
  box.min.toArray(packed, 6);
  box.max.toArray(packed, 9);
  for (const eye of [new Vector3(-1, 1, 0), new Vector3(0, 3, 2), new Vector3(20, -8, -9)]) {
    const corners = [];
    for (const x of [box.min.x, box.max.x])
      for (const y of [box.min.y, box.max.y])
        for (const z of [box.min.z, box.max.z])
          corners.push(eye.distanceToSquared(new Vector3(x, y, z)));
    assert.equal(nearestSquared(packed, 6, eye), eye.distanceToSquared(box.clampPoint(eye, new Vector3())));
    assert.equal(farthestSquared(packed, 6, eye), Math.max(...corners));
  }
}
import { prepareMesh } from "../survey-sheet.js";
import { fitWalls } from "../wall-height.js";
import { openWestHall } from "../west-hall.js";
import { clearCanopy } from "../kiosk-footprint.js";

const views = [];
for (const distance of [1370, 800, 400, 60, 10]) {
  for (const ratio of [1.65, 390 / 844]) {
    const c = new PerspectiveCamera(45, ratio, 1, 90000),
      x = 185,
      z = 515,
      a = 0.55,
      y = -2.38;
    c.position.set(
      x + distance * Math.cos(a) * Math.sin(y),
      5 + distance * Math.sin(a),
      z + distance * Math.cos(a) * Math.cos(y),
    );
    c.lookAt(x, 5, z);
    c.updateMatrixWorld();
    const view = new Frustum().setFromProjectionMatrix(
      new Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse),
    );
    views.push({ c, view, distance, ratio, total: 0, submitted: 0, splits: 0 });
  }
}
let culledSheets = 0;
let tested = 0,
  rawBytes = 0,
  indexedBytes = 0,
  totalVertices = 0,
  uniqueVertices = 0;
const point = new Vector3(),
  triangle = new Box3();
for (const name of readdirSync("public/city").filter((f) =>
  f.endsWith(".bin"),
)) {
  const b = readFileSync("public/city/" + name);
  const v = new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4);
  fitWalls(v);
  if (name.startsWith("9327-4742-")) {
    clearCanopy(v);
    openWestHall(v);
  }
  const g = new BufferGeometry();
  g.setAttribute(
    "position",
    new InterleavedBufferAttribute(new InterleavedBuffer(v, 5), 3, 0),
  );
  const { center, radius, normals } = prepareMesh(v, true);
  const packed = indexSurvey(v.slice(), normals.slice());
  rawBytes += v.byteLength + normals.byteLength;
  indexedBytes +=
    packed.vertices.byteLength +
    packed.normals.byteLength +
    packed.indices.byteLength;
  totalVertices += v.length / 5;
  uniqueVertices += packed.vertices.length / 5;
  const src = new Uint32Array(v.buffer, v.byteOffset, v.length);
  const result = new Uint32Array(packed.vertices.buffer);
  assert.equal(packed.indices.length, v.length / 5);
  for (let i = 0; i < packed.indices.length; i++) {
    const j = packed.indices[i];
    for (let d = 0; d < 5; d++) assert.equal(result[j * 5 + d], src[i * 5 + d]);
    for (let d = 0; d < 4; d++)
      assert.equal(packed.normals[j * 4 + d], normals[i * 4 + d]);
  }
  g.boundingSphere = new Sphere(new Vector3(...center), radius);
  const m = new Mesh(g);
  clipSurvey(m, surveyBounds(v), undefined, true);
  for (const mode of ["plain", "multi"]) {
    const indexed = mode !== "plain";
    const indices = new Uint32Array(v.length / 5);
    const count = indices.length;
    const hidden = (g.userData.hidden = []);
    for (let i = 0; i < count; i++) indices[i] = i;
    if (indexed) {
      // Deliberately more cuts than the initial draw array capacity.
      for (let i = 0; i < count; i += 99)
        hidden.push([0, i, Math.min(30, count - i)]);
      g.setIndex(new BufferAttribute(indices, 1));
      g.setDrawRange(0, count);
    }
    for (const camera of views) {
      const { view, c } = camera;
      if (!view.intersectsSphere(g.boundingSphere)) continue;
      const ranges = [];
      const pass = {};
      const multi = {
        multiDrawElementsWEBGL(mode, counts, ci, type, starts, si, length) {
          assert.equal(type, 5125);
          for (let k = 0; k < length; k++) {
            ranges.push({ start: starts[k + si] / 4, count: counts[k + ci] });
          }
        },
      };
      const renderer = {
        extensions: { get: () => multi },
        getContext: () => ({ UNSIGNED_INT: 5125 }),
        info: {
          update(n) {
            assert.equal(
              n,
              ranges.slice(1).reduce((a, r) => a + r.count, 0),
            );
          },
        },
        renderBufferDirect(camera, scene, geometry, material, mesh) {
          assert.notEqual(mode, "multi");
          assert.equal(camera, c);
          assert.equal(geometry, g);
          assert.equal(material, pass);
          assert.equal(mesh, m);
          ranges.push({ ...g.drawRange });
        },
      };
      m.onBeforeRender(renderer, null, c, g, pass, null);
      ranges.push({ ...g.drawRange });
      m.onAfterRender(renderer, null, c, g, pass, null);
      if (!m.intersectsFrustum(view)) {
        assert(ranges.every(range => range.count === 0), "Rejected a nonempty sheet");
        culledSheets++;
      }
      let end = 0;
      if (!indexed) {
        camera.total += count / 3;
        camera.splits += ranges.length - 1;
      }
      for (const { start, count: n } of ranges) {
        assert(start >= end && n >= 0 && n % 3 === 0 && start % 3 === 0);
        end = start + n;
        assert(end <= count);
        if (!indexed) camera.submitted += n / 3;
      }
      let cursor = 0;
      for (let i = 0; i < count; i += 3) {
        while (cursor < ranges.length && i >= ranges[cursor].start + ranges[cursor].count) cursor++;
        const drawn = cursor < ranges.length && i >= ranges[cursor].start;
        if (indexed && i % 99 < 30) {
          assert(!drawn, "Duplicated replacement triangle");
          continue;
        }
        if (drawn) continue;
        triangle.makeEmpty();
        for (let j = 0; j < 3; j++)
          triangle.expandByPoint(point.fromArray(v, 5 * indices[i + j]));
        assert(
          !view.intersectsBox(triangle),
          name + " visible triangle dropped",
        );
        tested++;
      }
      assert.equal(g.drawRange.start, 0);
      assert.equal(g.drawRange.count, indexed ? count : Infinity);
    }
  }
}
for (const { total, submitted, splits, distance, ratio } of views) {
  console.log(
    distance,
    ratio.toFixed(2),
    total,
    "→",
    submitted,
    "extra draws",
    splits,
  );
  assert(submitted < total);
  assert(splits <= 25, "Excess survey draw calls");
  // A portrait handset sees a narrow slice of the street. Guard against
  // coarser batches submitting most of the buildings behind the camera.
  if (ratio < 1 && distance <= 60)
    assert(submitted < total * 0.12, "Excess portrait street geometry");
}
console.log("Empty survey submissions avoided", culledSheets);
assert(culledSheets > 0);
assert(tested > 1000000);
console.log("Offscreen triangles checked", tested);
console.log({ rawBytes, indexedBytes, totalVertices, uniqueVertices });
assert(indexedBytes < 0.8 * rawBytes);
assert(uniqueVertices < 0.7 * totalVertices);

// Reuse the same camera and mesh objects across passes. Each input
// matrix can change independently while all object identities persist.
{
  const c = new PerspectiveCamera(60, 1, 1, 100);
  const m = new Mesh();
  m.geometry.attributes.position = { count: 3 };
  clipSurvey(m, new Float32Array([3, -1, -11, 4, 1, -10]));
  function checkRange(expected) {
    m.onBeforeRender(null, null, c);
    assert.equal(m.geometry.drawRange.count, expected);
    m.onAfterRender();
    assert.equal(m.geometry.drawRange.count, Infinity);
  }
  checkRange(3);
  checkRange(3);
  c.aspect = 0.2;
  c.updateProjectionMatrix();
  checkRange(0);
  c.position.x = 3.5;
  c.updateMatrixWorld();
  checkRange(3);
  m.position.x = 10;
  m.updateMatrixWorld();
  checkRange(0);
  m.position.x = 0;
  m.updateMatrixWorld();
  checkRange(3);
}

// A fully visible sheet still needs the replacement holes. Include cuts
// sharing an edge, cuts at both ends, complete eviction and restoration.
{
  const c = new PerspectiveCamera(55, 1, 1, 100);
  const m = new Mesh();
  const g = m.geometry;
  g.setIndex(new BufferAttribute(new Uint16Array(90),1));
  clipSurvey(m,new Float32Array([-1,-1,-10,1,1,-9]),undefined,true);
  for (const [hidden, expected] of [
    [[[0,0,9],[0,9,3],[0,30,30],[0,69,21]], [[12,18],[60,9]]],
    [[[0,0,90]], [[0,0]]],
    [[], [[0,90]]],
  ]) {
    g.userData.hidden=hidden;
    const ranges=[];
    const renderer={extensions:{get(){}},renderBufferDirect(){ranges.push([g.drawRange.start,g.drawRange.count]);}};
    m.onBeforeRender(renderer,null,c);
    renderer.renderBufferDirect();
    m.onAfterRender(renderer,null,c);
    assert.deepEqual(ranges,expected);
    assert.equal(g.drawRange.count,Infinity);
  }
}

// Worst fragmentation for two-cluster culling. Every third cluster is
// visible and each visible one also has a cut from a replacement page.
{
  const c = new PerspectiveCamera(55, 1, 1, 100);
  const m = new Mesh();
  const g = m.geometry;
  const clusters = 301, size = 96;
  const boxes = new Float32Array(6 * clusters);
  const expected = [];
  g.userData.hidden = [];
  for (let i = 0; i < clusters; i++) {
    const x = i % 4 ? 100 : 0;
    boxes.set([x, 0, -10, x + 1, 1, -9], i * 6);
    if (!x) {
      const first = i * size;
      g.userData.hidden.push([0, first + 30, 12]);
      expected.push([first, 30], [first + 42, 54]);
    }
  }
  g.setIndex(new BufferAttribute(new Uint16Array(clusters * size), 1));
  clipSurvey(m, boxes, undefined, true);
  const ranges = [];
  const multi = {
    multiDrawElementsWEBGL(mode, counts, ci, type, offsets, oi, n) {
      for (let i = 0; i < n; i++)
        ranges.push([offsets[oi + i] / 2, counts[ci + i]]);
    },
  };
  const renderer = {
    extensions: { get: () => multi },
    getContext: () => ({ UNSIGNED_SHORT: 5123 }),
    info: { update() {} },
  };
  for (const cuts of [[], g.userData.hidden]) {
    g.userData.hidden = cuts;
    ranges.length = 0;
    m.onBeforeRender(renderer, null, c);
    ranges.push([g.drawRange.start, g.drawRange.count]);
    m.onAfterRender(renderer, null, c);
    assert.deepEqual(ranges, cuts.length ? expected :
      expected.filter((_, i) => !(i % 2)).map(([start]) => [start, size]));
    assert.equal(g.drawRange.count, Infinity);
  }
  c.userData.riding = true;
  g.userData.hidden = [];
  m.onBeforeRender(renderer, null, c);
  assert.equal(g.drawRange.count, clusters * size);
  m.onAfterRender(renderer, null, c);
}

// What houses hide goes only while the main picture is drawn, a sheet without
// anything left is not even sent, and a table that is too short says nothing.
{
  const c = new PerspectiveCamera(55, 1, 1, 100);
  const m = new Mesh(), g = m.geometry, clusters = 9, size = 96;
  const boxes = Float32Array.from(Array.from({ length: clusters }, () => [0, 0, -10, 1, 1, -9]).flat());
  g.setIndex(new BufferAttribute(new Uint16Array(clusters * size), 1));
  g.setAttribute("position", new BufferAttribute(new Float32Array([0, 0, -10, 1, 1, -9, 0, 1, -9]), 3));
  clipSurvey(m, boxes, undefined, true);
  m.veilAt = 2;
  const ranges = [], multi = { multiDrawElementsWEBGL(mode, counts, ci, type, offsets, oi, n) { for (let i = 0; i < n; i++) ranges.push([offsets[oi + i] / 2, counts[ci + i]]); } };
  const renderer = { extensions: { get: () => multi }, getContext: () => ({ UNSIGNED_SHORT: 5123 }), info: { update() {} } };
  const whole = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse));
  const drawn = (table) => {
    veil.table = table && Uint8Array.from(table);
    veil.camera = c;
    ranges.length = 0;
    if (!m.intersectsFrustum(whole)) return "not sent";
    m.onBeforeRender(renderer, null, c);
    ranges.push([g.drawRange.start, g.drawRange.count]);
    m.onAfterRender(renderer, null, c);
    return ranges.sort((a, b) => a[0] - b[0]).map(([start, count]) => [start / size, count / size]);
  };
  assert.deepEqual(drawn(null), [[0, 9]]);
  assert.deepEqual(drawn([0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]), [[0, 9]]);
  assert.deepEqual(drawn([0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1]), [[2, 2], [7, 1]]);
  assert.deepEqual(drawn(Array(11).fill(1)), "not sent");
  assert.deepEqual(drawn(Array(10).fill(1)), [[0, 9]]);
  veil.table = null;
}

// A see-through mesh is cut in one go, unless Three draws its two sides one after the other.
for (const [material, batched] of [[{ transparent: true }, true], [{ transparent: true, side: 2 }, false], [{ transparent: true, side: 2, forceSinglePass: true }, true]]) {
  const c = new PerspectiveCamera(55, 1, 1, 100), m = new Mesh(), g = m.geometry, far = [500, -1, -10, 501, 1, -9], seen = [-1, -1, -10, 1, 1, -9];
  g.setIndex(new BufferAttribute(new Uint32Array(6 * 96), 1));
  clipSurvey(m, new Float32Array([seen, far, far, far, far, seen].flat()), undefined, true);
  let rest = 0;
  const gl = { TRIANGLES: 4, UNSIGNED_INT: 5125 }, multi = { multiDrawElementsWEBGL: (mode, counts, a, type, starts, b, n) => { rest += n; } };
  const renderer = { extensions: { get: () => multi }, getContext: () => gl, info: { update() {} }, renderBufferDirect() {} };
  m.onBeforeRender(renderer, null, c, g, material);
  m.onAfterRender(renderer, null, c, g, material);
  assert.equal(rest, batched ? 1 : 0);
}
