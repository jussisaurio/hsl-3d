import assert from "node:assert/strict";
import { extrude, cells } from "../buildings.js";
import { clearView } from "../domain/camera.js";
function box(x, height, min = 0) {
  return {
    extent: 1216,
    properties: { render_height: height, render_min_height: min },
    loadGeometry: () => [
      [
        [x, 20],
        [x + 10, 20],
        [x + 10, 30],
        [x, 30],
        [x, 20],
      ].map(([x, y]) => ({ x, y })),
    ],
  };
}
const build = (...parts) =>
  extrude({ length: parts.length, feature: (i) => parts[i] }, "test");
// Keep the flat party-wall case explicit. Streamed houses without codes
// can now have lower eaves than the height stored for camera clearance.
const parts = [box(10, 9), box(20, 15)];
const { xyz, normals, heights, horizon } = extrude(
  { length: 2, feature: (i) => parts[i] },
  "test",
  null,
  null,
  null,
  "FF",
);
const streamed = build(...parts);
assert(streamed.normals.some((n, i) => i % 3 === 1 && n > 0 && n < 127));
assert.equal(streamed.heights[12 * cells + 7], 9);
assert(streamed.xyz.every(Number.isFinite));
assert.equal(heights[12 * cells + 7], 9);
assert.equal(heights[12 * cells + 12], 15);
assert.ok(horizon.some((h) => h > 0));
let spans = 0;
for (let i = 0; i < xyz.length; i += 9) {
  if (normals[i + 1]) {
    const cross =
      (xyz[i + 5] - xyz[i + 2]) * (xyz[i + 6] - xyz[i]) -
      (xyz[i + 3] - xyz[i]) * (xyz[i + 8] - xyz[i + 2]);
    assert.ok(cross > 0);
  }
  if ([0, 3, 6].every((j) => xyz[i + j] === 20)) {
    spans++;
    assert.ok([1, 4, 7].every((j) => xyz[i + j] >= 9));
  }
}
assert.equal(spans, 2);
assert.ok(build(box(10, 12, 4)).normals.includes(-127));
const obstacle = (x, z) => (z >= 12 && z <= 22 ? 25 : 0);
const initial = { angle: 0.45, lift: 0 };
const up = clearView(0, 0, 0, 0.45, 53, true, obstacle, initial, 0.016);
assert.ok(Math.tan(up.angle) * 12 > 25);
const down = clearView(0, 0, 0, 0.45, 53, true, () => 0, up, 0.016);
assert.ok(down.angle < up.angle && down.angle > 0.45);
const inside = clearView(0, 0, 0, 0.45, 30, false, () => 40, initial, 0.016);
assert.ok(inside.range * Math.sin(inside.angle) >= 44.99);
const shelter = extrude(
  { length: 1, feature: () => box(10, 4) },
  "test",
  null,
  null,
  [[10.1, 20, 20, 30]],
);
assert.ok(shelter.normals.includes(-127));
// An open shelter has no walls to dress.
assert.ok(shelter.wall.every((id) => id < 0));
assert.ok(shelter.xyz.length > build(box(10, 4)).xyz.length);
const chase = { angle: 0.19, lift: 0 };
const slope = clearView(
  0,
  0,
  0,
  0.19,
  36,
  true,
  () => 0,
  chase,
  0.016,
  (_, z) => z * 0.05,
);
assert.ok(
  Math.abs(slope.angle - 0.19) < 1e-5,
  "a 5% uphill road should not force an overhead view",
);
const hill = clearView(
  0,
  0,
  0,
  0.19,
  36,
  true,
  () => 0,
  chase,
  0.016,
  (_, z) => z * 0.4,
);
assert.ok(
  hill.range * Math.sin(hill.angle) >
    hill.range * Math.cos(hill.angle) * 0.4 + 1.39,
);

// Municipal evidence takes precedence in both directions. The first
// building is normally flat, the second would be given a timber gable.
const measured = extrude(
  { length: 2, feature: (i) => [box(10, 15), box(40, 9)][i] },
  "test",
  null,
  null,
  null,
  "FE",
  { 0: 9025, 1: 0 },
);
let planes = 0;
for (let i = 0; i < measured.xyz.length; i += 3) {
  const [x, y, z] = measured.xyz.slice(i, i + 3);
  const ny = measured.normals[i + 1];
  if (ny > 0 && ny < 127) {
    planes++;
    assert(x < 30);
    assert(Math.abs(y - (15 - Math.abs(z - 25) * 0.5)) < 1e-4);
  }
  if (x >= 40 && ny > 0) assert.equal(y, 9);
}
assert(planes >= 6);

// Every exterior edge owns one wall record in tile coordinates.
import * as T from "three";
import { balconyColumns, recordFloats, styles } from "../wall-layout.js";
{
  const { frames, wall, xyz, normals } = extrude(
    { length: 2, feature: (i) => box(10 + i * 10, 13) }, "test", null, null, null, "DI");
  const ids = new Set(wall.filter((id) => id >= 0));
  assert.equal(ids.size, 6); // the shared wall is omitted in both directions
  for (let i = 0; i < wall.length; i++) {
    if (wall[i] < 0) continue;
    const r = frames.subarray(wall[i] * recordFloats);
    assert.equal(r[6], 10);
    assert.equal(r[7], 13);
    // The outward normal and the direction along the wall share one handedness.
    assert(Math.abs(r[5] * 127 - normals[i * 3]) < 1 && Math.abs(-r[4] * 127 - normals[i * 3 + 2]) < 1);
    const u = (xyz[i * 3] - r[0]) * r[4] + (xyz[i * 3 + 2] - r[1]) * r[5];
    assert(u > -0.01 && u < 10.01);
  }
}
// Balconies near the camera leave with it and return without a new buffer.
import { wallProps } from "../wall-props.js";
{
  const frames = new Float32Array(256 * recordFloats);
  frames.set([10, 20, 0, 0.4, 1, 0, 30, 16, 0.8, 0.8, 0.8, styles.panel], 0);
  let seed = 0;
  const { layoutWall } = await import("../wall-layout.js");
  const stacks = () => { const list = []; balconyColumns(frames, 0, (...v) => list.push(v)); return list; };
  while (!stacks().length && seed < 1) { frames[3] = seed += 0.01; layoutWall(frames, 0); }
  const expected = stacks().reduce((n, v) => n + (v[3] >> 4), 0);
  assert(expected > 3);
  for (const [x, , z, , nx, nz] of stacks()) {
    assert(x > 10 && x < 40 && z === 20);
    assert.deepEqual([nx, nz], [0, -1]);
  }
  const entry = {
    x: -1, y: 1, group: new T.Group(), frames: { userData: { walls: frames } },
    ground: { material: { uniforms: { grain: { value: null } } } },
  };
  const props = wallProps(entry), cam = { position: new T.Vector3(-1190, 4, 1230) };
  props.update(cam);
  const mesh = entry.group.children.find((m) => m.name === "Balconies"), attr = mesh.geometry.getAttribute("anchor");
  assert.equal(mesh.geometry.instanceCount, expected);
  const revision = attr.data.version;
  cam.position.x += 10;
  props.update(cam);
  assert.equal(attr.data.version, revision);
  cam.position.x += 400;
  props.update(cam);
  assert.equal(mesh.visible, false);
  cam.position.x -= 410;
  props.update(cam);
  assert.equal(mesh.visible, true);
  props.hide();
  assert.equal(mesh.visible, false);
}

// A roof is still solid for flights and shadows when the street beneath
// is open. Ground clearance must not erase a separate overlapping wall.
const { walkingHeight } = await import("../walk-height.js");
const { fitPavement } = await import("../walk-corridor.js");
{
  function shelter(parts, mask) {
    return extrude(
      { length: parts.length, feature: (i) => parts[i] },
      "test",
      new Float32Array(77 * 77),
      mask,
      [[10, 20, 20, 30]],
    );
  }
  const cover = box(10, 5);
  const mid = 12 * cells + 7;
  const tile = shelter([cover]);
  assert.equal(tile.heights[mid], 5);
  assert.equal(walkingHeight(tile, mid, 15, 25, true), -Infinity);
  assert.equal(walkingHeight(tile, 10 * cells + 6, 12.875, 20.75, true), Infinity);
  assert.equal(walkingHeight(tile, 10 * cells + 6, 12.875, 20.75, false), -Infinity);
  const low = shelter([box(10, 2)]);
  assert.equal(walkingHeight(low, mid, 15, 25, true), 2);
  const survey = new Uint8Array(cells * cells);
  survey[mid] = 24;
  assert.equal(walkingHeight(shelter([cover], survey), mid, 15, 25, true), 24);
  for (const stack of [[cover, box(14, 8)], [box(14, 8), cover]])
    assert.equal(walkingHeight(shelter(stack), mid, 15, 25, true), 8);

  const ground = () => 0;
  const post = (x, z, centre) => centre && Math.hypot(x - 10, z) < .55 ? Infinity : -Infinity;
  const path = [[0, 0, 0], [20, 0, 0]];
  assert.equal(fitPavement(path, ground, post), undefined);
  assert.equal(path.length, 4);
  assert.deepEqual(path.at(-1), [20, 0, 0]);
  for (const flag of [1, 2, 4]) {
    const fixed = [[0, 0, 0], [20, 0, flag]];
    assert(fitPavement(fixed, ground, post));
    assert.equal(fixed.length, 2);
  }
  const join = [[0, 0, 0], [12, 0, 4]];
  assert.equal(fitPavement(join, ground, post), undefined);
  assert.equal(join[1][0], 8.5);
  const platform = [[0, 0, 0], [10, 0, 0], [10, 0.1, 4]];
  assert.equal(fitPavement(platform, ground, post), undefined);
  assert.deepEqual(platform, [[0, 0, 0], [6.5, 0, 4]]);
  assert(fitPavement([[0, 0, 0], [10, 0, 1], [10, 0.1, 4]], ground, post));
  assert(fitPavement([[0, 0, 0], [20, 0, 0]], ground, () => 18));
}
