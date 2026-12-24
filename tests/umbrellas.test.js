import test from "node:test";
import assert from "node:assert/strict";
import { Matrix4, Vector3 } from "three";
import { installCrowd } from "../crowd.js";
import { person } from "../pedestrian-model.js";
import { drawCrowd } from "../crowd.js";
import { pedestrian } from "../simulation/pedestrian-state.js";
import { umbrellas } from "../umbrellas.mjs";

test("people in the rain hold an umbrella over their heads", () => {
  installCrowd({ add() {} })(person(true), person(false));
  const cover = umbrellas(false, () => -Infinity), eye = new Vector3(0, 1.6, 0);
  const actors = [{ walk: 1, phase: 0.2 }, { walk: 0, locked: true, watch: {}, rested: 1 }].map((more, i) =>
    Object.assign(pedestrian({ attendance: 0, size: 1, skin: 0.4, hair: 0.3, coat: [0.2, 0.2, 0.2], px: 2 * i, pz: 8, y: 0, ground: 0 }), more));
  cover.begin(1, 1);
  drawCrowd({ x: 0, z: 0, range: 30, time: 5, radius: 60, actors }, { eye, umbrellas: cover });
  assert.equal(cover.mesh.count, 2, "Walkers and those who wait at a stop");
  const m = new Matrix4(), { boundingBox } = (cover.mesh.geometry.computeBoundingBox(), cover.mesh.geometry);
  actors.forEach((p, i) => {
    cover.mesh.getMatrixAt(i, m);
    assert(m.elements.every(Number.isFinite), "A place in the world: " + m.elements);
    const top = boundingBox.max.clone().applyMatrix4(m), hand = new Vector3().applyMatrix4(m);
    assert(top.y > 1.85 && top.y < 2.5, "above the head " + top.y);
    assert(hand.y > 1 && hand.y < 1.4 && Math.hypot(hand.x - p.px, hand.z - p.pz) < 0.4, "in the hand");
  });
});
