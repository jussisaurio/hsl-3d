import test from "node:test";
import assert from "node:assert/strict";
import { ShaderMaterial } from "three";
import { keepPrograms } from "../presentation/keep-programs.js";

test("the last material of a program leaves the program behind", (t) => {
  const { dispose } = ShaderMaterial.prototype, own = new Map();
  t.after(() => { ShaderMaterial.prototype.dispose = dispose; });
  keepPrograms({ properties: own });
  const walls = { usedTimes: 2 };
  let freed = 0;
  const material = () => {
    const one = new ShaderMaterial({ uniforms: { table: { value: {} } } });
    own.set(one, { programs: new Map([["walls", walls]]) });
    // As Three does it, and as a module that frees a texture with its material.
    one.addEventListener("dispose", () => { own.get(one).programs?.forEach((program) => program.usedTimes--); own.delete(one); });
    one.addEventListener("dispose", () => freed++);
    return one;
  };
  const first = material(), last = material();
  first.dispose();
  assert.equal(walls.usedTimes, 1);
  last.dispose();
  assert.equal(walls.usedTimes, 1);
  assert.equal(freed, 2);
  assert.deepEqual(last.uniforms, {});
});
