import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera } from "three";
import { setFixedLight, setSkyTime } from "../lighting.js";
import { airUniforms } from "../finish.js";
import { aimAir, airPass } from "../air.js";

const view = new PerspectiveCamera(45, 1.6, 1, 9000);
const at = (y) => { view.position.set(10, y, 20); view.updateMatrixWorld(); return aimAir(view); };
const { thick } = airPass.uniforms;

test("a low sun shows in the air more than a high one", () => {
  setFixedLight(true);
  assert.equal(at(2), true);
  const high = thick.value.x;
  setSkyTime(Date.parse("2026-12-23T10:30:00Z"));
  at(2);
  assert(thick.value.x > 1.5 * high);
  assert(airUniforms.airSun.value.x > airUniforms.airSun.value.z);
});

test("lamps light the haze of the street, not the view from above", () => {
  setFixedLight(false);
  assert.equal(at(2), true);
  assert.equal(thick.value.x, 0);
  assert(thick.value.y > 0);
  assert.equal(at(600), false, "nothing to march for");
});
