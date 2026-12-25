import assert from "node:assert/strict";
import test from "node:test";
import { slowCalls, timeCalls } from "../gpu/call-times.js";
import { gapBook } from "../presentation/phone-report.js";

test("a gap names the calls to the card that it stood in", () => {
  let now = 0;
  class GPUBuffer { getMappedRange(from) { now += 400; return [this, from]; } }
  class GPUQueue { submit() { now += 2; } copyExternalImageToTexture() { now += 90; throw Error("lost"); } }
  const extra = {}, buffer = new GPUBuffer(), queue = new GPUQueue();
  timeCalls((name, ms) => { extra[name] = (extra[name] ?? 0) + ms; }, { home: { GPUBuffer, GPUQueue }, clock: () => now });
  assert.deepEqual(buffer.getMappedRange(8), [buffer, 8]);
  assert.throws(() => queue.copyExternalImageToTexture(), /lost/);
  queue.submit();
  buffer.label = "report";
  buffer.getMappedRange();
  assert.deepEqual(slowCalls(extra), ["getMappedRange 400 ms", "getMappedRange of the report 400 ms", "copyExternalImageToTexture 90 ms"]);
  assert.deepEqual(slowCalls({ MB: 12, uploads: 80 }), []);
});

test("the report shows them beside the gap", () => {
  const book = gapBook();
  book.picture(1000, { lifted: true });
  book.within("card: getMappedRange", 612);
  book.drew(640);
  book.picture(1700, { lifted: true });
  assert.match(book.lines()[0], /getMappedRange 612 ms/);
});
