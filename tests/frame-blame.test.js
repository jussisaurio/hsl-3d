import { blame, summarise } from "../tools/frame-blame.js";
import test from "node:test";
import assert from "node:assert/strict";

const page = { pid: 7, tid: 1 }, driver = { pid: 9, tid: 2 };
const zero = 5_000_000;
const span = (place, name, at, dur) => ({ ...place, ph: "X", name, ts: zero + at * 1000, dur: dur * 1000 });
const clock = [
  { ...driver, ph: "M", name: "thread_name", args: { name: "CrGpuMain" } },
  { ...page, ph: "I", name: "frame-clock:400", ts: zero + 400_000 },
];
const gaps = [[100, 116.7], [116.7, 166.7], [166.7, 183.3]];

test("a busy page is blamed on the heaviest call, with the driver calls it made", () => {
  const nodes = [
    { id: 1, callFrame: { functionName: "(root)" } },
    { id: 2, parent: 1, callFrame: { functionName: "frame", url: "http://x/assets/index-12345678.js", lineNumber: 9 } },
    { id: 3, parent: 2, callFrame: { functionName: "loadCabin", url: "http://x/assets/index-12345678.js", lineNumber: 19 } },
    { id: 4, parent: 1, callFrame: { functionName: "(idle)" } },
  ];
  const events = [...clock, span(page, "RunTask", 118, 42),
    { ...page, ph: "P", name: "Profile", id: "a", args: { data: { startTime: zero } } },
    { ...page, ph: "P", name: "ProfileChunk", id: "a", args: { data: { cpuProfile: { nodes, samples: [4, 3, 2, 4] },
      timeDeltas: [100_000, 18_000, 35_000, 7_000] } } }];
  const calls = [["bufferData", 120, 6, 2097152], ["bufferData", 130, 3, 1048576], ["bufferData", 300, 9, 1048576]];
  const { late, frames } = blame({ events, calls, gaps });
  assert.equal(frames, 3);
  assert.equal(late.length, 1);
  assert.equal(late[0].kind, "main thread");
  assert.deepEqual(late[0].path, ["frame index:10 42", "loadCabin index:20 35"]);
  assert.deepEqual(late[0].notes, ["bufferData x2 9.0 ms 3.0 MB"]);
  assert.match(summarise("ride", { late, frames }), /ride: 1 late of 3\n {2}50 ms at 0\.12 s, main thread/);
});

test("collections, a blocked driver and an idle machine are told apart", () => {
  const kind = (...events) => blame({ events: [...clock, ...events], calls: [], gaps }).late[0].kind;
  assert.equal(kind(span(page, "RunTask", 118, 40), span(page, "MajorGC", 120, 30)), "garbage");
  assert.equal(kind(span(driver, "RunTask", 115, 45)), "graphics driver");
  assert.equal(kind(), "graphics card or browser");
});

test("a trace without its clock is refused", () => {
  assert.throws(() => blame({ events: [], calls: [], gaps }), /clock/);
});

test("a stop on the screen counts although the page's clock went on", () => {
  const shown = [100, 117, 228, 245, 400].map((at) => span(driver, "ImageTransportSurfaceOverlayMac::Present", at, 0));
  const flush = (at, dur, handler) => ({ ...span(driver, "CommandBufferService:PutChanged", at, dur), args: { handler } });
  const { stops, late } = blame({ calls: [], gaps: [[100, 116.7]], events: [...clock, ...shown,
    flush(120, 91, ".RendererRasterWorker-0x1"), flush(212, 5, ".WebGL-0x1"), flush(300, 9, ".WebGL-0x1")] });
  // Nothing changed between 245 and 400, so there was nothing to show.
  assert.deepEqual([late.length, stops], [0, [{ at: 117, gap: 111, by: "the page" }]]);
});
