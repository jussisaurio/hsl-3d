import assert from "node:assert/strict";
import { test } from "node:test";
import { openWater } from "../lamp-paths.js";
import { bearingsOf, farthest, nearest, stillGood } from "../domain/lamp-view.js";
import { PerspectiveCamera } from "three";
import { floods, floodTile, wetSide } from "../water-view.js";
import { roofArea, roofCell } from "../domain/roof-grid.js";
import { tileSize } from "../domain/grid.js";

// A tile whose eastern half is sea, with a wall of houses before one stretch.
const wet = new Uint8Array(wetSide * wetSide / 8), heights = new Float32Array(roofArea);
for (let j = 0; j < wetSide; j++)
  for (let i = wetSide / 2; i < wetSide; i++) wet[(j * wetSide + i) >> 3] |= 1 << ((j * wetSide + i) & 7);
for (let z = 700; z < 1100; z++) for (let x = 570; x < 590; x++) heights[roofCell(x, z)] = 18;

test("a lamp on the quay knows where the water is", () => {
  const before = floods();
  floodTile(0, 0, wet, heights);
  assert.equal(floods(), before + 1);
  const [x, z, near] = openWater(tileSize / 2 - 20, 7, 300);
  assert.ok(x > 0.7 && Math.abs(z) < 0.1);
  assert.ok(near > 0.8);
});

test("a lamp behind houses or far inland lights no water", () => {
  assert.equal(openWater(540, 7, 900), null);
  assert.equal(openWater(100, 7, 300), null);
});

test("a light above the roofs reaches over them", () => {
  assert.ok(openWater(540, 45, 900));
});

test("a lamp beside a pool lays no path", () => {
  const pool = new Uint8Array(wetSide * wetSide / 8), at = 64;
  for (let j = at; j < at + 3; j++) for (let i = at; i < at + 3; i++) pool[(j * wetSide + i) >> 3] |= 1 << ((j * wetSide + i) & 7);
  floodTile(3, 0, pool, new Float32Array(roofArea));
  const cell = tileSize / wetSide;
  assert.equal(openWater(3 * tileSize + at * cell - 6, 7, (at + 1.5) * cell), null);
});

// Every point of the ground in the picture has its place among the bearings and the octaves.
test("the picture of the paths holds all water that the camera sees", () => {
  const camera = new PerspectiveCamera(48, 9 / 16, 1, 9000);
  for (const [height, down] of [[3, 0.02], [80, 0.24], [310, 0.35], [600, 0.9], [1600, 1.2], [900, Math.PI / 2 - 1e-4]])
    for (const turn of [0, 1.1, 2.9, -2]) {
      camera.position.set(400, height, -700);
      camera.rotation.set(-down, turn, 0, "YXZ");
      camera.updateMatrixWorld(true);
      const e = camera.matrixWorld.elements, p = camera.projectionMatrix.elements;
      const [x, z, across, octaves] = bearingsOf(e, p), first = Math.max(nearest, 0.25 * height);
      const row = (range) => 1 - Math.log2(farthest / range) * octaves;
      assert(Math.abs(Math.hypot(x, z) - 1) < 1e-6);
      for (let j = 0; j <= 10; j++) for (let i = 0; i <= 10; i++) {
        const s = (i / 5 - 1) / p[0], t = (j / 5 - 1) / p[5];
        const [dx, dy, dz] = [0, 1, 2].map((k) => e[k] * s + e[4 + k] * t - e[8 + k]);
        const range = Math.hypot(dx, dz) * height / -dy;
        if (dy >= 0 || range > farthest) continue;
        const bearing = Math.atan2(dz * x - dx * z, dx * x + dz * z);
        assert(Math.abs(bearing) * across <= 0.5 + 1e-6, `${height} m, ${down} down, turned ${turn}`);
        assert(row(range) <= 1 + 1e-6 && row(Math.max(first, range)) >= -1e-6, `${range} m away`);
      }
    }
});

test("the picture of the paths lasts through a small turn, not through a jump", () => {
  const shot = (yaw, x = 0, fov = 48, height = 80) => {
    const camera = new PerspectiveCamera(fov, .56, 1, 9000);
    camera.position.set(x, height, 0);
    camera.rotation.y = yaw;
    camera.updateMatrixWorld(true);
    return [...camera.matrixWorld.elements, camera.projectionMatrix.elements[0], camera.projectionMatrix.elements[5]];
  };
  assert.ok(stillGood(shot(1), shot(1.02, .5)));
  assert.ok(!stillGood(shot(1), shot(1.04)), "turned");
  assert.ok(!stillGood(shot(1), shot(1, 3)), "moved");
  assert.ok(stillGood(shot(1, 0, 48, 1300), shot(1.07, 100, 48, 1300)), "flown high up");
  assert.ok(!stillGood(shot(1, 0, 48, 1300), shot(1.1, 0, 48, 1300)), "turned far high up");
  assert.ok(!stillGood(shot(1), shot(1, 0, 40)), "zoomed");
});
