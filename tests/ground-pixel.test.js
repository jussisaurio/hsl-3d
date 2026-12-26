import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3 } from "three";
import { classesUpTo, groundPixel, wantsClasses } from "../domain/ground-pixel.js";
import { groundPixels, sideFor } from "../presentation/night-ground.js";

// The phone of the owner draws 353 x 628.
const fov = 45, rows = 628, pixel = 2 * Math.tan(fov * Math.PI / 360) / rows;

test("ground is never finer than told: flat, or rising towards the eye", () => {
  for (const height of [2, 20, 90, 400, 1400]) for (const away of [40, 150, 400, 900, 2000]) for (const rise of [0, 0.1]) {
    const range = Math.hypot(away, height), camera = new PerspectiveCamera(fov, 353 / rows, 0.1, 9000);
    camera.position.set(0, height, 0);
    camera.lookAt(0, 0, -away);
    camera.updateMatrixWorld();
    // Where two neighbouring rows of pixels meet the ground there.
    const hit = (row) => {
      const d = new Vector3(0, 2 * row / rows, 0.5).unproject(camera).sub(camera.position);
      const t = (height + 0) / (-d.y + rise * -d.z) * 1, z = d.z * t;
      return [z, d.y * t];
    };
    const [a, b] = [hit(0), hit(-1)], real = Math.hypot(a[0] - b[0], a[1] - b[1]);
    const place = Math.hypot(a[0], a[1]);
    assert(groundPixel(place, height, pixel) <= real * 1.05, [height, away, rise, groundPixel(place, height, pixel), real].join());
  }
});

test("a street needs the classes of the blocks at hand only, a view from the roofs of more", () => {
  const needs = (range, height) => wantsClasses(groundPixel(range, height, pixel));
  assert(needs(150, 10) && needs(250, 20));
  assert(!needs(500, 10) && !needs(500, 20) && !needs(1200, 40));
  assert(needs(900, 700));
  assert(!needs(2000, 1370));
  assert(classesUpTo < 2 && wantsClasses(2.3, true) && !wantsClasses(2.3, false));
});

test("at night the whole picture is for the blocks at hand", () => {
  const side = (range, height) => sideFor(groundPixel(range, height, pixel, 4));
  assert.equal(side(0, 10), groundPixels);
  assert.equal(side(150, 20), groundPixels);
  assert.equal(side(800, 20), groundPixels / 2);
});
