import assert from "node:assert/strict";
import { test } from "node:test";
import { compare, facts } from "../tools/shader-scope.js";

const remark = (name, args) => `--- !Missed\nPass:            inline\nName:            ${name}\nFunction:        agc.main\nArgs:\n${args}...\n`;
const weighed = (callee, cost) => `  - Callee:          ${callee}\n  - Cost:            '${cost}'\n  - Threshold:       '744'\n`;
const counted = (name) => `--- !Analysis\nPass:            asm-printer\nName:            InstructionCount\nFunction:        ${name}\nArgs:\n`;

test("the scope names the function that the compiler did not inline", () => {
  const distant = "_Z13_udistantRoomRU11MTLconstantK18ANGLE_UserUniforms8_uHole_0";
  const said = facts({ "Instruction count": 15647, Remarks: remark("Inlined", weighed("_Z4_ubowv", 372)) + remark("TooCostly", weighed(distant, 760)) + counted("agc.main.constant_program") + counted(distant) + counted("agc.main") });
  assert.deepEqual(said.calls, { distantRoom: "760 of 744" });
  assert.equal(said.near, 0.5);
  assert.equal(said.size, 15647);
});

test("loops that the compiler unrolled are counted apart", () => {
  const unrolled = "--- !Passed\nPass:            loop-unroll\nName:            FullyUnrolled\nFunction:        agc.main\n...\n";
  assert.equal(facts({ Remarks: unrolled + unrolled.replace("FullyUnrolled", "Peeled") + unrolled }).unrolled, 2);
});

test("a program without calls has none to report", () => {
  assert.deepEqual(facts({ Remarks: counted("agc.main") }).calls, {});
  assert.deepEqual(facts(undefined), {});
});

test("the second version says what changed in the same program of the first", () => {
  const row = (i, name, size, loops = 0, calls = {}) => ({ i, name, size, loops, calls });
  const now = [row(9, "walls.js", 90), row(4, "walls.js", 100), row(5, "sea.js", 7), row(6, "snow.js", 3)];
  compare(now, [row(1, "walls.js", 120, 1), row(3, "walls.js", 90), row(2, "sea.js", 7)]);
  assert.deepEqual(now.map((r) => r.change), [undefined, "was 120  LOOPS 1", undefined, "NEW"]);
});
