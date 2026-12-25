import assert from "node:assert/strict";
import test from "node:test";
import { WebGLRenderTarget } from "three";
import { sizedTargets } from "../presentation/sized-targets.js";

test("A gesture that goes between sizes allocates nothing after the first of each", () => {
  let made = 0, freed = 0;
  const targetsFor = sizedTargets((width, height) => {
    made++;
    const target = new WebGLRenderTarget(width, height);
    target.addEventListener("dispose", () => { freed++; });
    return target;
  }, [2, 6]);
  const [half, sixth] = targetsFor(1601, 1000);
  assert.deepEqual([half.width, half.height, sixth.width, sixth.height], [801, 500, 267, 167]);
  targetsFor(1201, 750);
  targetsFor(1137, 710);
  const before = [made, freed];
  for (let i = 0; i < 50; i++) for (const [w, h] of [[1601, 1000], [1201, 750], [1137, 710]]) targetsFor(w, h);
  assert.deepEqual([made, freed], before);
  assert.equal(targetsFor(1601, 1000)[0], half);
  // A fourth size takes the place of the one that was not used for longest.
  targetsFor(1000, 600);
  assert.equal(made, 8);
  assert.equal(freed, before[1] + 2);
  assert.equal(targetsFor(1601, 1000)[0], half);
});
