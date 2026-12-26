import test from "node:test";
import assert from "node:assert/strict";
import { browserLine, builtIn, cardLines, faultLines, firstSeconds, gapBook, holdings, houseLine, pace, places, programName, shares, sharpness, textureBytes, working, sameLine } from "../presentation/phone-report.js";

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
  for (let i = 0; i < 7; i++) first.gap(3000, 40);
  for (let i = 0; i < 90; i++) first.gap(3000, 32);
  first.most(3000, "gap", 412.4);
  first.most(4000, "gap", 80);
  first.add(12000, "pipe", 41);
  first.add(12000, "MB", 18.33);
  first.lift(12500);
  first.lift(30000);
  first.gap(200000, 90);
  const [head, one, two, ...rest] = first.lines(12600);
  assert.equal(head, "from late   gap draw  gpu done pipe wgsl    MB tile");
  assert.equal(one, "  0s    7   412    0    0    0    0    0   0.0    0");
  assert.equal(two, " 10T    0     0    0    0    0   41    0  18.3    0");
  assert.equal(rest.length, 1);
  // At 20 pictures a second a gap of 40 ms is none.
  assert.match(first.lines(12600, 75)[1], /^  0s    0   412/);
  assert.equal(first.lines(500000).length, 11);
  // 402 points wide, 11 px of a font whose letters take 0.6 of that.
  for (const line of first.lines(500000).slice(0, 10)) assert(line.length * 6.6 < 402 - 36, line);
});

test("System and browser fit one line", () => {
  assert.equal(browserLine("Mozilla/5.0 (iPhone; CPU iPhone OS 26_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.2 Mobile/15E148 Safari/604.1"), "iPhone OS 26_2, Version/26.2");
  assert.equal(browserLine("Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36"), "Android 16, Chrome/158.0.0.0");
});

test("A gap says what filled it, and what is left over was busy or free", () => {
  const book = gapBook();
  const free = (from, to) => { for (let at = from; at <= to; at += 50) book.tick(at); };
  book.picture(0, { lifted: true });
  book.begin("a step", 1);
  book.drew(1400);
  book.within("uploads", 300);
  book.within("MB", 12);
  book.end(1501);
  book.begin("word from tile", 1501);
  book.end(2001);
  // Something without a name until 4000, then nothing.
  free(4000, 5150);
  book.within("tiles", 1);
  book.picture(5184, { lifted: true });
  assert.deepEqual(book.lines(), ["0 s, 5184 ms: drawing 1400, word from tile 500, the loop 100, busy, unnamed 2034, nothing of ours 1150. In it uploads 300 ms, 12.0 MB, 1 tiles"]);
});

test("What stands still after the last of our calls has a name of its own", () => {
  const book = gapBook();
  book.picture(0, { lifted: true });
  book.during("rain");
  book.begin("a step", 1);
  book.drew(5);
  book.begin("handing over", 6);
  book.end(1490);
  book.picture(1500, { lifted: true });
  assert.deepEqual(book.lines(), ["0 s, 1500 ms: handing over 1484, nothing of ours 11, while rain is prepared"]);
});

test("Only the longest gaps stay, without those of a page out of sight or after the end", () => {
  const book = gapBook({ most: 2 });
  let now = 0;
  const picture = (gap, more = {}) => book.picture(now += gap, { lifted: true, ...more });
  for (const gap of [16, 16, 100, 300, 16, 200]) picture(gap);
  picture(9000, { visible: false });
  picture(9000);
  picture(500, { lifted: false });
  now = 100000;
  picture(4000);
  assert.deepEqual(book.lines().map((line) => line.split(":")[0]), ["0.1 s, 300 ms", "0.4 s, 200 ms"]);
  assert.equal(book.lines("title").length, 1);
});

test("Passes that overlap are not counted twice, an empty one not at all", () => {
  assert.equal(working([0n, 4000000n, 2000000n, 6000000n, 8000000n, 9000000n, 5n, 5n]), 7);
});

test("The sharpness tells when it went down", () => {
  const own = sharpness();
  own.see(0, NaN);
  assert.equal(own.line(), "nothing drawn yet");
  own.see(1000, 1.2);
  own.see(1016, 1.2);
  assert.equal(own.line(), "sharpness 1.20, never changed");
  own.see(14000, 0.88);
  assert.equal(own.line(), "sharpness 0.88, began at 1.20, then 0.88 at 14 s");
});

test("The first kinds of faults stay, and the last two", () => {
  const lines = faultLines(Array.from({ length: 12 }, (_, i) => [1000 * i, "fault " + i]));
  assert.deepEqual(lines.map((line) => line.replace(/^\d+ s /, "")), ["12 errors and warnings", ...[0, 1, 2, 3, 4, 5].map((i) => "fault " + i), "... 4 more kinds ...", "fault 10", "fault 11"]);
});

test("Textures count their levels, layers, samples and blocks", () => {
  assert.equal(textureBytes({ size: [256, 256], format: "rgba8unorm" }), 262144);
  assert.equal(textureBytes({ size: { width: 256, height: 256, depthOrArrayLayers: 2 }, format: "rgba16float", mipLevelCount: 2 }), 2 * 8 * (65536 + 16384));
  assert.equal(textureBytes({ size: [100, 50], format: "depth24plus", sampleCount: 4 }), 80000);
  assert.equal(textureBytes({ size: [256, 256], format: "astc-4x4-unorm" }), 65536);
  assert.equal(textureBytes({ size: [256, 256], format: "bc1-rgba-unorm" }), 32768);
  assert.equal(textureBytes({ size: [256, 256], format: "etc2-rgba8unorm" }), 65536);
  assert.equal(textureBytes({ size: [16, 16, 16], format: "r8unorm", dimension: "3d", mipLevelCount: 2 }), 4096 + 512);
});

test("What is destroyed is no longer held, and only once", () => {
  const held = holdings(), out = held.make("a", 3 * 1048576, 1000);
  held.make("b", 2 * 1048576, 5000);
  out();
  out();
  assert.deepEqual(held.lines(1), ["on the card 2 MB, at most 5 at 5 s, without what the browser frees by itself. Then it was:", "  3 MB in 1: a"]);
});

test("The height of the eye and the flat map, for each ten seconds", () => {
  const own = places();
  own.see(1000, { distance: 900, held: 0 });
  own.see(2000, { distance: 3000, held: 1048576 });
  own.see(12300, { distance: 9000, held: 0, region: true });
  assert.deepEqual(own.lines().slice(1), ["  0s          1   900 to 3000", " 10s          0   9000", "the flat map came at 12.3 s"]);
});

test("Passes that overlap share the time, whatever order they came in", () => {
  assert.deepEqual(shares(["screen", "city", "glow", "glow"], [4000000n, 9000000n, 0n, 6000000n, 9000000n, 10000000n, 9500000n, 12000000n]), { city: 6, screen: 3, glow: 3 });
});

test("A gap names what was built for the card in it or shortly before", () => {
  const text = { key: "4f2a99c10d", vertex: "in vec3 position;\nin highp vec2 uv;\nin uvec4 record;\nvoid main(){}", fragment: "#define SHADER_NAME roofs\nvoid main() {\n  // Tiles.\n  vec3 tile = tiled(uv);\n}" };
  assert.equal(programName(text), "4f2a99c10d, roofs, with record, begins vec3 tile = tiled(uv); }");
  assert.equal(programName({ key: "abc" }), "abc");
  const news = [[29000, "not in the table: " + programName(text)], [20000, "long ago"]], built = [[29100, 80, true, "4f2a99c10d"], [30500, 9, false, "later"]];
  assert.deepEqual(builtIn(29200, 29982, news, built), ["29 s not in the table: 4f2a99c10d, roofs, with record, begins vec3 tile = tiled(uv); }", "29.1 s pipeline of 4f2a99c10d, 80 ms, a picture waited for it"]);
  const book = gapBook();
  book.picture(29200, { lifted: true });
  book.picture(29982, { lifted: true });
  assert.match(book.lines("after", 5, 48, (from, to) => builtIn(from, to, news, built))[0], /782 ms: .*\n    29 s not in the table: 4f2a99c1/);
  assert.deepEqual(book.lines("after", 5, 800), []);
  assert.equal(builtIn(0, 1000, Array.from({ length: 9 }, (_, i) => [i, "x"])).at(-1), "and 3 more");
});

test("The report tells how often nobody knew yet what houses hide", () => {
  assert.match(houseLine({ hidden: 150, late: 50, unready: 3 }), /: 50 of 203 pictures .*\(24\.6 %\), 3 while/);
  assert.match(houseLine({ hidden: 0, late: 0, unready: 0 }), /: 0 of 0 .*\(0 %\)/);
});

test("Stamps that claim more than the picture took are counted", () => {
  assert.deepEqual(sameLine([]), []);
  assert.deepEqual(sameLine([[9, 4], [8, 12], [10, 5]]), ["the same 3 pictures: passes 9 ms, handed over to done 5 ms, in 2 the passes claim more than that"]);
  assert.deepEqual(sameLine([[3, 4]]), ["the same 1 pictures: passes 3 ms, handed over to done 4 ms"]);
});
