// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseAst } from "vite";
import {
  frameStages,
  performanceFrame,
  routeProbe,
  streetProbe,
  trackpadProbe,
} from "../tools/frame-probes.js";
const main = readFileSync(new URL("../main.js", import.meta.url), "utf8");
const route = readFileSync(
  new URL("../presentation/route-overlay.js", import.meta.url),
  "utf8",
);
const names = frameStages(main);
test("diagnostic transforms compile against the current frame and route renderer", () => {
  assert.deepEqual(names, [
    "begin",
    "feed",
    "camera",
    "tiles",
    "hud",
    "stops",
    "crowd",
    "traffic",
    "streetdraw",
    "lights",
    "sun",
    "fleet",
    "render",
    "overlay",
  ]);
  const profile = trackpadProbe(names).transform(main, "/main.js");
  const calls = [...profile.matchAll(/window\.markStage\((\d+),(\d+)\)/g)];
  assert.equal(calls.length, names.length + 1);
  calls.forEach(([, index, size], i) => {
    assert.equal(+index, i);
    assert.equal(+size, names.length);
  });
  const street = streetProbe.transform(main, "/main.js");
  assert.match(street, /window\.sample\(camera\.position/);
  const overlay = routeProbe.transform(route, "/presentation/route-overlay.js");
  assert.match(overlay, /window\.useBlur/);
  for (const src of [
    profile,
    street,
    overlay,
    routeProbe.transform(main, "/main.js"),
  ])
    parseAst(src);
});
test("missing and duplicate frame boundaries cannot silently mislabel samples", () => {
  const probe = trackpadProbe(names);
  for (const stage of names) {
    const changed = main.replace("// @frame " + stage, "");
    assert.throws(() => probe.transform(changed, "/main.js"));
  }
  assert.throws(() =>
    frameStages(main.replace("// @frame sun", "// @frame lights")),
  );
});

import {
  exposeFrameLab,
  ridePasses,
  rideStages,
} from "../tools/frame-probes.js";
import { loadingLab } from "../loading-lab.js";
import { gpuStages } from "../gpu-stages.js";
import { framePhases } from "../frame-schema.js";
const source = (name) =>
  readFileSync(new URL("../" + name + ".js", import.meta.url), "utf8");

test("loading and ride probes instrument current source without executing a benchmark", () => {
  for (const file of [
    "main",
    "municipal",
    "streets",
    "world",
    "infrastructure/tile-residency",
    "traffic",
    "stops",
  ]) {
    const code = loadingLab().transform(source(file), "/" + file + ".js");
    assert.match(code, /window.loadTrace/);
    parseAst(code);
  }
  const mip = loadingLab().transform(source("gpu/context"), "/gpu/context.js");
  assert.match(mip, /window.mipTrace/);
  parseAst(mip);
  for (const file of ["main", "stops"]) {
    const code = rideStages.transform(source(file), "/" + file + ".js");
    assert.match(code, /window.phaseTimes/);
    parseAst(code);
  }
  parseAst(ridePasses(main));
  parseAst(exposeFrameLab(source("frame-monitor")));
  parseAst(gpuStages(source("frame-monitor"), "/frame-monitor.js"));
  const staged = gpuStages(main, "/main.js");
  assert.match(staged, /window.stage\(4\)/);
  parseAst(staged);
  assert.deepEqual(
    [...main.matchAll(/monitor\?\.mark\('([a-z]+)'\)/g)].map((m) => m[1]),
    framePhases,
  );
});

test("ride probes survive statement changes and reject missing stage markers", () => {
  const stops = source("stops");
  const revised = stops.replace(
    "setGlass(group, mirrors);",
    "refreshMirrors();",
  );
  const code = rideStages.transform(revised, "/stops.js");
  assert.match(code, /phaseTimes.push\(\["shelter-glass"/);
  parseAst(code);
  for (const replacement of [
    "",
    "// @ride furniture\n  // @ride furniture",
    "// @ride atlas",
  ]) {
    assert.throws(
      () =>
        rideStages.transform(
          stops.replace("// @ride furniture", replacement),
          "/stops.js",
        ),
      /ride stages/,
    );
  }
  assert.throws(
    () => ridePasses(main.replace("// @ride scheduled", "")),
    /ride stages/,
  );
});

import { readFrames, frameTable } from "../tools/frame-csv.js";
import { fields, lateFrame } from "../frame-schema.js";

test("CSV import follows headings, preserves gesture names and keeps missing GPU samples distinct from zero", () => {
  const csv =
    "gesture,gpu,timestamp,cpu,extension\r\npan,,12,4,8\r\nidle,0,13,2,9";
  const table = frameTable(csv);
  assert.deepEqual(table.lines.map(table.timestamp), [12, 13]);
  assert.deepEqual(readFrames(csv), [
    { gesture: "pan", gpu: undefined, timestamp: 12, cpu: 4, extension: 8 },
    { gesture: "idle", gpu: 0, timestamp: 13, cpu: 2, extension: 9 },
  ]);
  assert.throws(() => readFrames("timestamp,cpu,cpu\n1,2,3"));
  assert.throws(() => readFrames("timestamp,cpu\n,4"));
  assert.throws(() => readFrames("timestamp,cpu\n1"));
  assert.throws(() => readFrames("timestamp,cpu\n1,x"));
  assert.equal(lateFrame(55, 60, 12), false);
  assert.equal(lateFrame(55, 12, 60), false);
  assert.equal(lateFrame(55, 60, 60), true);
});

test("frame lab reads by name through wrap and resolves delayed GPU samples to the submitting frame", async () => {
  // Load the real dev transform with a synthetic GL clock. No browser timing.
  const code = exposeFrameLab(source("frame-monitor")).replaceAll(
    'from "./',
    'from "' + new URL("../", import.meta.url).href,
  );
  const { frameMonitor } = await import(
    "data:text/javascript;base64," + Buffer.from(code).toString("base64")
  );
  const button = { style: {} };
  const window = new EventTarget();
  const document = Object.assign(new EventTarget(), {
    createElement: () => button,
    querySelector: () => ({ append() {} }),
  });
  const gl = {
    getExtension: () => ({}),
    getParameter: () => false,
    isContextLost: () => false,
    createQuery: () => ({}),
    beginQuery() {},
    endQuery() {},
    QUERY_RESULT_AVAILABLE: 1,
    QUERY_RESULT: 2,
    getQueryParameter: (_, field) => (field === 1 ? true : 3500000),
  };
  Object.assign(globalThis, {
    window,
    document,
    location: { search: "?perf" },
  });
  try {
    const monitor = frameMonitor({
      getContext: () => gl,
      info: { memory: { textures: 6, geometries: 9 } },
      domElement: { width: 1860 },
    });
    monitor.begin(100, 30);
    for (const phase of framePhases) monitor.mark(phase);
    monitor.gpu();
    monitor.finish(false, 456, 78, 91, 2);
    const { sampleFrame, capacity } = window.lab();
    assert(Number.isNaN(sampleFrame(0).gpu));
    monitor.begin(132, 30);
    monitor.finish(true, 4000, 30, 40);
    const row = sampleFrame(0);
    assert.deepEqual(Object.keys(row), fields);
    assert(framePhases.every((name) => Number.isFinite(row[name])));
    assert.equal(row.gpu, 3.5);
    assert.equal(row.rideFrame, 2);
    assert.equal(row.focusX, 78);
    assert.equal(row.focusZ, 91);
    assert.equal(row.distance, 456);
    assert.equal(row.width, 1860);
    assert.equal(row.textures, 6);
    assert.equal(row.geometries, 9);
    assert.equal(sampleFrame(1).gap, 32);
    assert.equal(sampleFrame(1).regional, 1);
    assert(Number.isNaN(sampleFrame(1).gpu));
    for (let i = 2; i <= capacity; i++) {
      monitor.begin(100 + i * 32);
      monitor.finish(false, 90, 0, 0);
    }
    assert.throws(() => sampleFrame(0));
    assert.equal(sampleFrame(capacity).timestamp, 100 + capacity * 32);
    assert.throws(() => sampleFrame(capacity + 1));

    let tag;
    const times = [];
    const webgpu = frameMonitor({
      getContext: () => ({
        getExtension: () => null,
        clock: (_, frame) => { tag = frame; return true; },
        cardTimes: () => times.splice(0),
      }),
      info: { memory: {} }, domElement: { width: 720 },
    });
    webgpu.begin(100);
    webgpu.gpu();
    const frame = tag();
    webgpu.finish(false, 80, 0, 0);
    assert.equal(tag(), undefined);
    webgpu.begin(117);
    webgpu.finish(true, 4000, 0, 0);
    times.push({ frame, ms: 1.25 }, { frame, ms: 3 }, { ms: 10 });
    webgpu.begin(134);
    webgpu.finish(false, 80, 0, 0);
    assert.equal(window.lab().sampleFrame(0).gpu, 4.25);
    assert(Number.isNaN(window.lab().sampleFrame(1).gpu));
  } finally {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.location;
  }
});

import { adjacentDrawProbe, cityDraw } from "../tools/frame-probes.js";
import { rideRenderTransform } from "../ride-render-lab.js";

test("street and ride comparisons replace only the city draw", () => {
  const draw = cityDraw(main);
  assert.match(draw, /^renderCity\(/);
  assert.throws(() => cityDraw(main.replace(draw, "")), /one city draw/);
  assert.throws(() => cityDraw(main + draw), /one city draw/);
  const adjacent = adjacentDrawProbe(main);
  assert.match(adjacent, /cut===7/);
  parseAst(adjacent);
  for (const fine of [false, true]) {
    const transform = rideRenderTransform({ main, images: true, fine });
    const output = transform(main, "/main.js");
    assert.match(output, /if\(!session.follow\)/);
    assert.equal(output.split("cameraInput.endFrame()").length, 2);
    assert.match(
      output,
      fine ? /window.oldStride=true/ : /controlCity\(renderer/,
    );
    parseAst(output);
  }
});

test("performance counters survive signature changes and reject missing lifecycle hooks", () => {
  for (const options of [
    {},
    { settlePair: true, desktopStreet: true },
    { surface: (draw) => "if (window.surfaceCheck) {} else { " + draw + " }" },
  ]) {
    const output = performanceFrame(main, options);
    parseAst(output);
    assert.match(output, /const counts =/);
    assert.match(output, /window.work =/);
    assert.equal(output.includes("settling ? now : 0"), !!options.settlePair);
  }
  assert.throws(
    () => performanceFrame(main.replace("// @frame begin", "")),
    /ride stages/,
  );
  const source = `
    // @ride setup
    function rate(){ return clockRate.rate(now, moving, dist); }
    function frame(now,elapsed,anything) {
      // @frame begin
      const scene={}, camera={}, quality=1, parked=false, panning=false, settling=false, settleAge=46;
      ${cityDraw(main)}
      // @frame overlay
      overlay.draw({});
      if (now > 2700 && !regional) {}
    }
  `;
  let draws = 0,
    overlays = 0;
  const renderer = {
    renderBufferDirect() {
      draws++;
    },
  };
  const window = {};
  const frame = new Function(
    "window",
    "renderer",
    "overlay",
    "renderCity",
    performanceFrame(source) + ";return frame",
  )(
    window,
    renderer,
    {
      draw() {
        overlays++;
      },
    },
    () =>
      renderer.renderBufferDirect(
        null,
        null,
        {
          drawRange: { count: Infinity },
          index: { count: 12000 },
          attributes: {},
        },
        {},
        { isInstancedMesh: true, count: 3 },
      ),
  );
  for (const cut of ["full", "instances", "city", "overlay"]) {
    window.cut = cut;
    frame(10, 16);
    const drawn = cut === "full" || cut === "overlay";
    assert.deepEqual(window.work, {
      sunWork: 0,
      draws: drawn ? 1 : 0,
      triangles: drawn ? 12 : 0,
    });
  }
  assert.equal(draws, 2);
  assert.equal(overlays, 3);
});
