import test from "node:test";
import assert from "node:assert/strict";
import { browserLine, cardLines, faultLines, firstSeconds, pace } from "../presentation/phone-report.js";

test("The pace tells the title, the longest gaps and the usual picture apart", () => {
  const own = pace();
  let now = 0;
  const run = (count, step, open, visible) => { for (let i = 0; i < count; i++) own.beat(now += step, { open, visible }); };
  run(100, 10, false);
  run(1, 250, false);
  assert.match(own.lines()[0], /still up/);
  run(200, 8, true);
  run(1, 40, true);
  // In the background, and back.
  run(1, 5000, true, false);
  run(1, 5000, true);
  run(50, 8, true);
  assert.equal(own.lines(1100)[0], "title 1.3 s, first whole picture 1.1 s");
  assert.equal(own.lines()[1], "longest gap 250 ms under the title, 40 after");
  assert.match(own.lines()[2], /every 8 ms/);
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

test("The first ninety seconds stand in tens, fit a phone and stay", () => {
  const first = firstSeconds();
  first.add(3000, "late", 7);
  first.most(3000, "gap", 412.4);
  first.most(4000, "gap", 80);
  first.add(12000, "pipe", 41);
  first.add(12000, "MB", 18.33);
  first.lift(12500);
  first.lift(30000);
  first.add(200000, "late");
  const [head, one, two, ...rest] = first.lines(12600);
  assert.equal(head, "from late   gap draw card pipe wgsl    MB tile");
  assert.equal(one, "  0s    7   412    0    0    0    0   0.0    0");
  assert.equal(two, " 10T    0     0    0    0   41    0  18.3    0");
  assert.equal(rest.length, 1);
  assert.equal(first.lines(500000).length, 11);
  // 402 points wide, 11 px of a font whose letters take 0.6 of that.
  for (const line of first.lines(500000).slice(0, 10)) assert(line.length * 6.6 < 402 - 36, line);
});

test("System and browser fit one line", () => {
  assert.equal(browserLine("Mozilla/5.0 (iPhone; CPU iPhone OS 26_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.2 Mobile/15E148 Safari/604.1"), "iPhone OS 26_2, Version/26.2");
  assert.equal(browserLine("Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36"), "Android 16, Chrome/158.0.0.0");
});
