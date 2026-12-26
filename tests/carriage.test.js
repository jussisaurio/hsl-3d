// One of the quick checks: npm run test:contracts
import "../tools/in-turn.js";
import { headFinish } from "../domain/head-parts.js";
import {
  carriageFinish,
  chartFinishes,
  traceSurface,
} from "../domain/carriage-materials.js";
import { train } from "../domain/train.js";
import assert from "node:assert/strict";
import * as T from "three";
import { fleetBodies } from "../domain/fleet.js";
import { closeModel } from "../cabin-model.js";
import { roofView } from "../cab-view.js";
const { body, glass } = closeModel("train");
const count = body.attributes.position.count / 3;
assert.ok(count < 55000);
const material = new T.MeshBasicMaterial({ side: T.DoubleSide });
const interior = new T.Mesh(body, material),
  panes = new T.Mesh(glass, material);
for (const g of [body, glass]) {
  for (const a of Object.values(g.attributes))
    assert.ok(a.array.every(Number.isFinite));
  g.computeBoundingBox();
  assert.ok(g.boundingBox.max.x < 1.69 && g.boundingBox.min.x > -1.69);
}
const { position, coat } = glass.attributes;
assert.equal(position.count, 44 * 6);
for (let i = 0; i < position.count; i += 6) {
  assert.equal(coat.getW(i), carriageFinish.glass);
  const right = Math.sign(position.getX(i));
  const z = (position.getZ(i) + position.getZ(i + 2)) / 2;
  const ray = new T.Raycaster(
    new T.Vector3(right * 1.41, 2.25, z),
    new T.Vector3(right, 0, 0),
    0,
    0.29,
  );
  assert.ok(ray.intersectObject(panes).length);
  // A full side pane may have an intermediate mullion at its centre.
  if (ray.intersectObject(interior).length) ray.ray.origin.z += 0.21;
  assert.ok(ray.intersectObject(panes).length);
  assert.equal(ray.intersectObject(interior).length, 0, "blocked pane at " + z);
}
const aisle = new T.Raycaster(
  new T.Vector3(0.214, 1.81, 33),
  new T.Vector3(0, 0, -1),
  0,
  66,
);
assert.equal(aisle.intersectObject(interior).length, 0, "blocked gangway");
for (const portrait of [false, true])
  for (const view of ["seat", "window"]) {
    const v = roofView({ angle: 0, x: 0, z: 0 }, () => 0, portrait, view);
    const eye = new T.Vector3().setFromSphericalCoords(
      v.distance,
      Math.PI / 2 - v.pitch,
      v.yaw,
    );
    eye.y -= 0.025;
    const camera = new T.PerspectiveCamera(
      portrait ? 86 : 74,
      portrait ? 390 / 844 : 14 / 9,
      0.169,
      250,
    );
    camera.position.copy(eye);
    camera.lookAt(v.aim.x, v.aim.y - 0.025, v.aim.z);
    camera.updateMatrixWorld();
    if (view === "seat") {
      const screen = [];
      for (let i = 0; i < body.attributes.position.count; i++) {
        if (body.attributes.coat.getW(i) !== carriageFinish.monitor) continue;
        const pt = new T.Vector3().fromBufferAttribute(
          body.attributes.position,
          i,
        );
        if (pt.z < eye.z && pt.z > eye.z - 10) screen.push(pt.project(camera));
      }
      assert.ok(screen.length >= 6);
      for (const pt of screen)
        assert.ok(
          Math.abs(pt.x) < 0.98 && Math.abs(pt.y) < 1,
          JSON.stringify(pt),
        );
    }
    const ray = new T.Raycaster();
    for (let i = -5; i <= 5; i++)
      for (let j = -4; j <= 4; j++) {
        ray.setFromCamera(new T.Vector2(i / 5, j / 4), camera);
        const closest = ray.intersectObject(interior)[0];
        if (closest)
          assert.ok(
            closest.point.applyMatrix4(camera.matrixWorldInverse).z < -0.17,
            view + " clips interior",
          );
      }
    ray.setFromCamera(new T.Vector2(0, 0), camera);
    if (view === "window") {
      assert.ok(ray.intersectObject(panes)[0].distance < 1);
      assert.ok((ray.intersectObject(interior)[0]?.distance ?? Infinity) > 1.5);
    }
  }
console.log(
  "Verified 44 glass openings, aisle and camera clearance,",
  count,
  "opaque triangles",
);
// The bottom of a hair mesh must stay open in front of the passenger's
// face. Trace the aisle camera to both eye markers, ignoring fallback ink.
const origin = new T.Vector3().copy(train.views.seat.eye);
const visible = train.seats.filter(
  (p) =>
    p.occupied &&
    p.facing > 0 &&
    p.z > train.saloon.doors[0].hi &&
    p.z < origin.z &&
    p.x < 0,
);
assert(visible.length, "No passenger facing the aisle camera");
const nearest = visible.sort((a, b) => b.z - a.z)[0];
const attr = body.attributes;
// Height and phone pose vary per passenger. Separate the eye markers
// from the lower mouth marker in this head's own coordinate range.
let highest = -Infinity;
for (let i = 0; i < attr.position.count; i++)
  if (
    attr.coat.getW(i) === headFinish.fallback &&
    attr.uv.getX(i) === nearest.slot
  )
    highest = Math.max(highest, attr.position.getY(i));
let eyes = 0;
for (let i = 0; i < attr.position.count; i++) {
  if (
    attr.coat.getW(i) !== headFinish.fallback ||
    attr.uv.getX(i) !== nearest.slot ||
    attr.position.getY(i) < highest - 0.025
  )
    continue;
  const target = new T.Vector3().fromBufferAttribute(attr.position, i);
  const ray = new T.Raycaster(origin, target.sub(origin).normalize());
  const hit = ray
    .intersectObject(interior)
    .find((h) => attr.coat.getW(h.face.a) !== headFinish.fallback);
  assert.equal(Math.floor(attr.coat.getW(hit.face.a)), headFinish.skin);
  eyes++;
}
assert.equal(eyes, 12);
import { detailedTrains } from "../domain/fleet-detail.js";
const trains = [0, -5, 9, 13, 39].map((x) => ({
  x,
  z: 0,
  angle: 0,
  mode: "train",
}));
const carriageView = { selected: trains[0], eye: { x: 0, z: 0 }, range: 6 };
for (const x of [1, -1]) {
  const picks = detailedTrains(trains, {
    ...carriageView,
    seated: true,
    forward: { x, z: 0 },
  });
  assert.deepEqual(picks, [trains[0], x > 0 ? trains[2] : trains[1]]);
}
assert.deepEqual(detailedTrains(trains, carriageView), [trains[0], trains[1]]);
assert.deepEqual(
  detailedTrains(trains, { eye: { x: 0, z: 46 }, range: 16 }),
  trains.slice(0, 2),
);
const highView = { eye: { x: 0, z: 0 }, range: 95 };
assert.deepEqual(detailedTrains(trains, highView), []);
assert.deepEqual(detailedTrains(trains, { ...highView, selected: trains[2] }), [
  trains[2],
]);

import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { layoutCarriage } from "../carriage-atlas.js";
import { decodeCarriageLight } from "../carriage-light.js";
import { nearestStop } from "../domain/route-stops.js";
const mapped = closeModel("train").body;
const charts = [];
const layout = layoutCarriage(mapped, (chart) => charts.push(chart));
const ids = Object.values(carriageFinish);
assert.equal(new Set(ids).size, ids.length);
for (const tag of [
  ...Object.values(headFinish),
  headFinish.skin + 0.25,
  carriageFinish.passenger,
  carriageFinish.glass,
])
  assert.equal(traceSurface(tag), undefined);
assert.equal(traceSurface(carriageFinish.rack).slotted, true);
assert.deepEqual(
  new Set(charts.map(({ i }) => mapped.attributes.coat.getW(i))),
  new Set(chartFinishes),
);
const altered = mapped.clone();
const { normal, position: points, coat: tags } = altered.attributes;
const rider = Array.from(tags.array).findIndex(
  (value, i) => i % 4 === 3 && value === carriageFinish.passenger,
);
assert.ok(rider >= 0);
const vertex = Math.floor(rider / 4);
points.setY(vertex, points.getY(vertex) + 0.1);
assert.deepEqual(layoutCarriage(altered), layout);
const corner = charts[0].i;
normal.setX(corner, normal.getX(corner) + 0.1);
assert.notEqual(layoutCarriage(altered).signature, layout.signature);
const raw = gunzipSync(readFileSync("public/carriage-light.bin"));
const buf = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
const map = decodeCarriageLight(buf, layout);
assert.throws(() =>
  decodeCarriageLight(buf, { ...layout, signature: layout.signature ^ 1 }),
);
assert.throws(() => decodeCarriageLight(buf.slice(0, -1), layout));
assert.equal(map.generateMipmaps, false);
assert.equal(map.format, T.RGFormat);
const occupied = new Uint8Array(layout.width * layout.height);
let covered = 0,
  distinct = 0;
for (const { x, y, w, h, i } of charts) {
  for (let dy = 0; dy < h; dy++)
    for (let dx = 0; dx < w; dx++) {
      const k = x + dx + (y + dy) * layout.width;
      assert.equal(occupied[k], 0);
      occupied[k] = 1;
      const a = map.image.data[2 * k],
        b = map.image.data[2 * k + 1];
      if (Math.abs(a - b) > 26) distinct++;
      assert.ok(a > 0 && b > 0);
      covered++;
    }
  const { uv } = mapped.attributes;
  for (let j = i; j < i + 6; j++) {
    const u = uv.getX(j) * layout.width - 0.5,
      v = uv.getY(j) * layout.height - 0.5;
    assert.ok(
      u >= x - 0.001 &&
        u <= x + w - 1 + 0.001 &&
        v >= y - 0.001 &&
        v <= y + h - 1 + 0.001,
    );
  }
}
console.log(
  "Lightmap",
  charts.length,
  "charts",
  covered,
  "texels",
  distinct,
  "distinct light samples",
);
assert.ok(covered > 0.94 * occupied.length && distinct > covered * 0.15);
for (const line of ["I", "P"]) {
  const { stops } = JSON.parse(
    readFileSync("public/routes/train" + line + ".json"),
  )[0];
  const path = { id: "test", stops };
  const first = stops.findIndex((s) => s[2] === "Pasila"),
    last = stops.findLastIndex((s) => s[2] === "Pasila");
  const sample = {
    x: stops[first][0],
    z: stops[first][1],
    id: path.id,
    mode: "train",
    to: "Lentoasema",
  };
  assert.equal(nearestStop(sample, path), first);
  assert.equal(nearestStop({ ...sample, to: "Helsinki" }, path), last);
  assert.equal(nearestStop(sample, null), -1);
}

// Match the tangent of the leading bogies on both curves and gradients.
for (const angle of [0, 70, 180, 341]) {
  const length = fleetBodies.train.length,
    quarter = length / 4;
  const pose = roofView(
    { x: 0, z: 0, angle, railOffsets: [3, 1, 0, 0] },
    (x, z) => x * 0.01 + z * 0.02,
    false,
    "driver",
  );
  const eye = new T.Vector3().setFromSphericalCoords(
    pose.distance,
    Math.PI / 2 - pose.pitch,
    pose.yaw,
  );
  const local = eye
    .clone()
    .applyAxisAngle(new T.Vector3(0, 1, 0), (angle * Math.PI) / 180);
  // The driver sits inside the nose, behind the desk.
  const seat = 1.11;
  assert(Math.abs(local.z + length / 2 - seat) < 1e-6);
  assert(Math.abs(local.x - 3 + (2 * seat) / quarter) < 1e-6);
  assert(Math.abs(eye.y - eye.x * 0.01 - eye.z * 0.02 - 2.665) < 1e-6);
}
