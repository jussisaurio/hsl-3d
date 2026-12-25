// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { BufferGeometry } from "three";
import { setLeg } from "../domain/pedestrian-rig.js";
import {
  CrowdBatch,
  pedestrianFrame,
  writePedestrian,
} from "../presentation/crowd-instances.js";

function batch(role) {
  return new CrowdBatch(new BufferGeometry(), undefined, role);
}
function values(mesh, name, index) {
  const attr = mesh.geometry.getAttribute(name);
  return Array.from({ length: attr.itemSize }, (_, i) =>
    attr.getComponent(index, i),
  );
}
for (const role of ["near", "middle", "far"]) {
  test(
    role +
      " pedestrians and their shadows use independent slots and clear reused poses",
    () => {
      const body = batch(role),
        shadow = batch("shadow");
      // Make origin non-leading without changing stride. Writers must follow the bindings.
      for (const mesh of [body, shadow]) {
        const { origin, axisScale } = mesh.geometry.attributes;
        [origin.offset, axisScale.offset] = [axisScale.offset, origin.offset];
      }
      const p = {
        size: 1.25,
        coat: [1, 0, 0.5],
        phase: 0,
        walk: 1,
        run: 0.5,
        prop: 3,
        gaze: -0.75,
        skin: 0.25,
        hair: 0.5,
      };
      const frame = pedestrianFrame();
      frame.lift = -0.25;
      setLeg(frame.angles, 0, 1, 2, 3);
      setLeg(frame.angles, 1, 4, 5, 6);
      frame.position.set(7, 8, 9);
      frame.c = 1;
      frame.s = -0.75;
      frame.footing.set([8, 0.5, -0.25]);
      frame.ground = 0.5;
      frame.time = 25;
      frame.grip = [-1, 2, 3, 4];
      const draw = () => writePedestrian(body, 2, shadow, 7, p, frame);
      draw();
      for (const [mesh, i] of [
        [body, 2],
        [shadow, 7],
      ]) {
        assert.deepEqual(values(mesh, "origin", i), [7, 8, 9]);
        assert.deepEqual(values(mesh, "axisScale", i), [1, -0.75, 1.25]);
        assert.deepEqual(values(mesh, "legs", i), [1, 2, 4, 5]);
        assert.deepEqual(values(mesh, "origin", i - 1), [0, 0, 0]);
      }
      assert.deepEqual(values(body, "shoes", 2), [3, 6, -0.25, 19]);
      assert.deepEqual(values(body, "grade", 2), [0.25, -0.125, 3, -0.75]);
      // Above one, the figure runs.
      assert.equal(values(body, "gait", 2)[1], 1.5);
      // The fraction gives everyone a breath of their own.
      assert.deepEqual(values(shadow, "pavement", 7), [0.25, -0.125, -0.25, Math.fround(3 + 0.49 * 0.5)]);
      assert.deepEqual(values(body, "grip", 2), frame.grip);
      p.bench = { pose: { turn: -0.5, focus: 1, open: 0.25 } };
      frame.ground = 0;
      draw();
      assert.deepEqual(values(body, "grip", 2), [0, -0.5, 1, 0.25]);
      p.seated = true;
      draw();
      assert.deepEqual(values(shadow, "pavement", 7), [0, 0, -0.25, 9]);
      p.seated = false;
      p.bench = undefined;
      frame.grip = null;
      draw();
      assert.deepEqual(values(body, "grip", 2), [0, 0, 0, 0]);
    },
  );
}
