import { pathToFileURL } from "node:url";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import {
  catalog,
  choose,
  heat,
  reportsCover,
  raceStick,
} from "./beat-engine.mjs";
const quick = process.argv.includes("--quick");
const base = resolve(
  process.argv.slice(2).find((arg) => arg !== "--quick") || ".",
);
const { VectorTile } = await import(
  base + "/node_modules/@mapbox/vector-tile/index.js"
);
const { PbfReader } = await import(base + "/node_modules/pbf/index.js");
const { roads } = await import(base + "/road-strips.js");
const { tramTile, alignStream } = await import(base + "/tram.js");
const { travelKeys } = await import(base + "/application/travel.js");
const { translateGround, slideEye, walkLanding } = await import(
  base + "/domain/camera.js"
);
const { extrude } = await import(base + "/buildings.js");
const { sampleTile } = await import(base + "/surface.js");
const testGrid = sampleTile(0, 0, () => 0);
const footprints = new Map();
const { interpolate } = await import(base + "/timeline.js");
const { splitReplay } = await import(base + "/replay-columns.js");
const { packReplay, openReplay } = await import(base + "/replay-codec.js");
const read = (p) => readFileSync(base + "/public/" + p);
const { roofCell } = await import(base + "/domain/roof-grid.js");
const { project, tileSize, originX, originZ, stationTile, tileKey } = await import(base + "/domain/grid.js");
for (const file of readdirSync(base + "/public/tiles")
  .filter((f) => f.endsWith(".pbf"))
  .sort()) {
  const [a, b] = file.slice(0, -4).split("-").map(Number);
  if (quick && file !== stationTile + ".pbf") continue;
  const layer = new VectorTile(new PbfReader(read("tiles/" + file))).layers
    .transportation;
  const { rails } = roads(layer, []);
  tramTile({ x: a - originX, y: b - originZ }, rails, []);
}
const canopies = JSON.parse(read("canopies.json"));
function mask(c) {
  const tx = Math.floor(c.x / tileSize),
    tz = Math.floor(c.z / tileSize);
  const key = tileKey(tx, tz);
  if (!footprints.has(key)) {
    const tile = new VectorTile(new PbfReader(read("tiles/" + key + ".pbf")));
    const props = JSON.parse(read("props/" + key + ".json"));
    const heights = extrude(
      tile.layers.building,
      key,
      testGrid,
      undefined,
      canopies[key],
      props.finishes,
      props.ridges,
    ).heights;
    footprints.set(
      key,
      (x, z) =>
        heights[
          roofCell(x - tx * tileSize, z - tz * tileSize)
        ] || -Infinity,
    );
  }
  return footprints.get(key);
}
const index = catalog(
  JSON.parse(readFileSync(new URL("./beat-courses.json", import.meta.url))),
);
const rows = JSON.parse(read("replay.json"));
const [{ columns, ...meta }, tail] = splitReplay(rows);
const streams = new Map();
for (const data of [columns, tail]) {
  const pack = packReplay(data);
  const reader = openReplay(Uint8Array.from(pack).buffer);
  reader.read((time, mode, id, line, to, lat, lon, angle, speed) => {
    if (mode !== "tram" || line === "000") return;
    if (!streams.has(id)) streams.set(id, { id, mode, pose: {}, points: [] });
    const [x, z] = project(lat, lon);
    streams.get(id).points.push({ time, line, to, x, z, angle, speed });
  });
}
function vehicle(s, t) {
  const v = interpolate(s, t, false);
  if (v) alignStream(s, v, t, []);
  return v;
}
const keys = travelKeys();
keys.press({ code: "KeyW" });
keys.press({ code: "ShiftLeft" });
const walker = travelKeys();
walker.press({ code: "KeyW" });
// Exercise the actual touch-pad input mapping without a browser.
const pad = {
  firstChild: { style: {} },
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 78, height: 78 }),
  setPointerCapture() {},
};
globalThis.document = {
  createElement: () => pad,
  querySelector: () => ({ append() {} }),
  addEventListener() {},
};
globalThis.window = { addEventListener() {} };
const source = readFileSync(base + "/touch-stick.js", "utf8")
  .replace('import "./touch-stick.css";', "")
  .replace(
    '"./suspension.js"',
    JSON.stringify(pathToFileURL(base + "/suspension.js").href),
  );
const { stick } = await import(
  "data:text/javascript;base64," + Buffer.from(source).toString("base64")
);
stick.show(true);
pad.onpointerdown({ pointerId: 1, clientX: 43, clientY: 2 });
function race(c, run = "shift", dt = 1 / 30) {
  const game = heat(c),
    point = { x: c.x, z: c.z },
    s = streams.get(c.id);
  const roof = mask(c);
  assert.equal(
    walkLanding(c.x, c.z, roof, () => 0),
    null,
  );
  const move = (r, b) => {
    const foot = { x: point.x, z: point.z, y: 1.7 };
    translateGround(point, c.yaw, r, b);
    const slide = slideEye(foot, point.x, point.z, roof);
    assert.equal(slide, null);
  };
  for (let frame = 0; frame < 32 / dt; frame++) {
    const t = c.time + frame * dt;
    if (t >= meta.end - 1) return "wrap";
    if (!game.locked) {
      if (run === "touch")
        stick.move(1000 * dt, (r, b) => raceStick(r, b, move), true, 5.5);
      else if (run !== "wait" && (run !== "late" || t > game.go + 0.8))
        (run === "walk" ? walker : keys).step(
          1000 * dt,
          5.5,
          move,
          () => {},
          true,
        );
    }
    const result = game.update(
      { vehicles: [vehicle(s, t)].filter(Boolean), time: t, online: false },
      point,
      reportsCover(s, t),
    );
    if (result) return result;
  }
  throw Error("nonterminal race");
}
let counts = {},
  found = 0,
  all = 0,
  examples = {};
for (let t = meta.start + 4; t < meta.end - 1; t++) {
  if (quick && t >= meta.start + 10) break;
  const vehicles = [...streams.values()]
    .map((s) => vehicle(s, t))
    .filter(Boolean);
  const c = choose(
    index,
    { vehicles, time: t, online: false },
    { x: 140, z: 415 },
    2600,
    (id) => streams.get(id),
  );
  all++;
  if (!c) continue;
  found++;
  const outcomes = {};
  for (const kind of ["shift", "touch", "walk", "late", "wait"]) {
    const value = race(c, kind);
    outcomes[kind] = value;
    const tally = (counts[kind] ??= {});
    tally[value] = (tally[value] || 0) + 1;
  }
  assert.equal(outcomes.shift, outcomes.touch);
  assert.notEqual(outcomes.wait, "runner");
  if (outcomes.shift === "runner" && outcomes.walk === "tram")
    examples[t - meta.start] = c;
  console.log(
    t - meta.start,
    c.line,
    c.id,
    c.place,
    c.length,
    Math.round(c.tram),
    ...Object.values(outcomes),
  );
}
if (quick) {
  assert.equal(found, 6);
  assert.equal(counts.shift.runner, 6);
} else {
  assert.ok(found > 80);
  assert.ok(counts.shift.runner >= 70);
  assert.ok(!counts.shift.wrap);
  assert.ok(Object.keys(examples).length > 20);
  for (const [sec, c] of Object.entries(examples).slice(0, 4)) {
    console.log("Matched", sec, c.line, c.place, c.id, c.x, c.z, c.fx, c.fz);
  }
}
console.log({ counts, found, all });
