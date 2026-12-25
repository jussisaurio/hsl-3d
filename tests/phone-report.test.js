import test from "node:test";
import assert from "node:assert/strict";
import { cardLines, faultLines, pace } from "../presentation/phone-report.js";

test("The pace tells the title, the longest gaps and the usual picture apart", () => {
  const own = pace();
  let now = 0;
  const run = (count, step, open, visible) => { for (let i = 0; i < count; i++) own.beat(now += step, { open, visible }); };
  run(100, 10, false);
  run(1, 250, false);
  assert.match(own.lines[0], /still up/);
  own.whole(1100);
  run(200, 8, true);
  run(1, 40, true);
  // In the background, and back.
  run(1, 5000, true, false);
  run(1, 5000, true);
  run(50, 8, true);
  assert.equal(own.lines[0], "title 1.3 s, first whole picture 1.1 s");
  assert.equal(own.lines[1], "longest gap 250 ms under the title, 40 after");
  assert.match(own.lines[2], /every 8 ms/);
});

test("The card names what it has and what we got", () => {
  const card = { info: { vendor: "apple", architecture: "metal-3" }, limits: { maxInterStageShaderVariables: 31, maxVertexBuffers: 8 }, features: new Set(["shader-f16"]) };
  const lines = cardLines(card, { limits: { maxInterStageShaderVariables: 16, maxVertexBuffers: 8 } }).join("\n");
  assert.match(lines, /card apple metal-3/);
  assert.match(lines, /values 31 \(we 16\).*vertex buffers 8,/);
  assert.match(lines, /-timestamp-query.*\+shader-f16/);
  assert.deepEqual(cardLines(null), ["no card"]);
});

test("The same fault is counted and does not push the others out", () => {
  const lines = faultLines([[100, "first"], ...Array.from({ length: 40 }, (_, i) => [200 + i, "again\n  and again"])]);
  assert.deepEqual(lines, ["41 errors and warnings", "0.1 s first", "0.2 s 40 x again and again"]);
});
