import test from "node:test";
import assert from "node:assert/strict";
import {
  strip,
  clearedRoadWidth,
  roadWidths,
  stripCode,
  stripType,
  stripWidth,
} from "../domain/street-strips.js";
import { paintDecks, paintStreets } from "../street-raster.js";
import { markCrossings } from "../crossings.js";
import { openRails, roads, runOn } from "../road-strips.js";
import { tileLayers, tileKeys } from "../building-survey.js";
import { localTile, tileSize } from "../domain/grid.js";
import { catenaryData } from "../catenary.worker.js";
import { sampleTile } from "../surface.js";

function band(kind, half) {
  const code = stripCode(kind, half);
  return new Float32Array(
    [
      [100, -1],
      [340, -1],
      [340, 1],
      [340, 1],
      [100, 1],
      [100, -1],
    ].flatMap(([x, s]) => [x, 0, 420 + s * half, s * half, x - 100, code]),
  );
}
test("a narrow road and a wide tramway keep their own markings and wires", () => {
  const grid = sampleTile(0, 0, () => 0);
  for (const half of [0.83, 1.55, 4]) {
    for (const kind of [
      strip.road,
      strip.railway,
      strip.tram,
      strip.pavement,
    ]) {
      const raw = band(kind, half);
      const marked = markCrossings(raw, [[197, 420]]);
      assert.equal(marked.length > raw.length, kind === strip.road);
      assert.equal(openRails(raw).length, 0, "a track by itself shows its own rails");
      assert.equal(catenaryData(raw, grid).length > 0, kind === strip.tram);
    }
  }
});
test("steel is laid open where paint or another track covers it", () => {
  const track = band(strip.tram, 1.62), road = band(strip.road, 4);
  const crossed = markCrossings(new Float32Array([...road, ...track]), [[197, 420]]);
  const steel = openRails(crossed);
  assert.equal(steel.length, track.length);
  assert.equal(stripType(steel[5]), strip.exposedTram);
  assert.equal(stripWidth(steel[5]), 1.62);
  const shifted = (by) => track.map((v, i) => i % 6 === 2 ? v + by : v);
  assert.equal(openRails(new Float32Array([...track, ...shifted(3.1)])).length, 0, "twin tracks lie clear");
  assert.equal(openRails(new Float32Array([...track, ...shifted(1.2)])).length, 2 * track.length);
});

test("kerbs stand where paving meets asphalt and nowhere else", () => {
  const line = (properties, ...points) => ({
    type: 2, properties, extent: 1216, loadGeometry: () => [points.map(([x, y]) => ({ x, y }))],
  });
  const square = [[120, 100], [180, 100], [180, 140], [120, 140], [120, 100]];
  const features = [
    line({ class: "secondary" }, [100, 90], [300, 90]),
    { ...line({ class: "path", subclass: "pedestrian" }, ...square), type: 3 },
    line({ class: "transit", subclass: "tram" }, [100, 90], [300, 90]),
  ];
  const layer = { length: features.length, feature: (i) => features[i] };
  // Asphalt from the carriageway to the square on one side, up to x = 200.
  const ground = {
    raised: (x, z) => z < 90 || x > 200 || (x > 120 && x < 180 && z > 100 && z < 140),
    paved: (x) => x < 400,
  };
  const { road } = roads(layer, [], "9327-4742", undefined, ground);
  const spans = {};
  for (let i = 0; i < road.length; i += 36) {
    const kind = stripType(road[i + 5]);
    (spans[kind] ??= []).push([road[i], road[i + 2], road[i + 6], road[i + 8], stripWidth(road[i + 5])]);
  }
  assert.equal(spans[strip.kerb].length, 4, "one along each side of the square");
  const south = spans[strip.pavement].filter(([, z]) => z > 90);
  assert.equal(south.length, 1);
  assert(Math.abs(south[0][0] - 200) < 1.6, "the pavement resumes where the asphalt ends");
  assert.equal(spans[strip.junction].length, 1, "plain asphalt covers the unused kerb");
  assert.equal(spans[strip.pavement].filter(([, z]) => z < 90).length, 1);
  assert(spans[strip.tram][0][4] > 1.5, "setts reach past the rails in a street");
});

test("surface and millimetre dimensions survive float vertex transport", () => {
  for (const kind of Object.values(strip))
    for (const width of [0, 0.83, 1.55, 4.1, 65.535]) {
      const word = Math.fround(stripCode(kind, width));
      assert.equal(stripType(word), kind);
      assert.equal(stripWidth(word), width);
    }
  for (const width of [-1, NaN, Infinity, 65.536])
    assert.throws(() => stripCode(strip.road, width));
  assert.throws(() => stripCode(99));
});

test("base maps preserve road widths, by day for bridges, and leave tunnels unpainted", () => {
  for (const day of [true, false]) {
    // The day picture holds paths and pavements already, save on bridges.
    const brunnel = day ? "bridge" : undefined;
    const painted = new Map();
    paintStreets({
      c: { setLineDash() {} },
      day,
      paths(layer, draw) {
        assert.equal(layer, "transportation");
        for (const type of Object.keys(roadWidths))
          draw(type, { class: type, brunnel }, []);
        draw("tunnel", { class: "primary", brunnel: "tunnel" }, []);
        draw("rail", { class: "rail", brunnel }, []);
        draw("path", { class: "path", brunnel }, []);
        if (day) draw("ashore", { class: "primary" }, []);
      },
      stroke(key, width) {
        if (!painted.has(key)) painted.set(key, []);
        painted.get(key).push(width);
      },
    });
    for (const [type, width] of Object.entries(roadWidths)) {
      assert(painted.get(type).includes(width));
      assert(clearedRoadWidth(type) > width);
    }
    assert.equal(painted.has("tunnel"), false);
    assert.deepEqual(painted.get("ashore"), day ? [roadWidths.primary] : undefined);
    assert.deepEqual(painted.get("rail"), day ? [3] : [3, 1]);
    assert.deepEqual(painted.get("path"), [2]);
  }
});

test("mapped bridge decks are laid over water only, without the metro's own", () => {
  const square = (x) => [[x, 0], [x + 9, 0], [x + 9, 9], [x, 9]].map(([x, y]) => ({ x, y }));
  const filled = [];
  let clipped;
  const c = {
    save() {}, restore() { clipped = null; }, beginPath() {}, lineTo() {},
    clip(p) { clipped = p; },
    moveTo(x) { filled.push([clipped, x]); },
    fill() {},
  };
  const layers = {
    water: [["sea", {}, [], 3]],
    transportation: [
      ["deck", { class: "bridge", brunnel: "bridge" }, [square(0), square(20)], 3],
      ["rails", { class: "transit", subclass: "subway", brunnel: "bridge" }, [[{ x: 24, y: -20 }, { x: 24, y: 30 }]], 2],
    ],
  };
  const paths = (name, draw) => { for (const row of layers[name]) draw(...row); };
  paintDecks({ c, paths, day: true });
  assert.deepEqual(filled, [["sea", 0]]);
});

const measured = (points) => {
  const line = [];
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i - 1], dx = points[i][0] - x, dy = points[i][1] - y, d = Math.hypot(dx, dy);
    if (d < 0.1) continue;
    line.push({ x, y, ux: dx / d, uy: dy / d, d, length });
    length += d;
  }
  return line;
};
// The metres at a place on the line, as the shader reads them.
const metresAt = (line, x, y) => {
  let best = Infinity, metres;
  for (const s of line) {
    const t = Math.max(0, Math.min(s.d, (x - s.x) * s.ux + (y - s.y) * s.uy)), off = Math.hypot(s.x + s.ux * t - x, s.y + s.uy * t - y);
    if (off < best) { best = off; metres = s.length + t; }
  }
  return metres;
};

test("dashes, cracks and kerb stones run on into the next tile", () => {
  const west = runOn(measured([[1000, 300], [1230, 340]]), 2, -1), east = runOn(measured([[-216, 300], [14, 340], [200, 380]]), 3, -1);
  for (const x of [1205, 1216, 1225]) {
    const y = 300 + (x - 1000) * 40 / 230;
    assert(Math.abs(metresAt(west, x, y) - metresAt(east, x - 1216, y)) < 1e-6);
  }
  // Across two edges: both ends agree with their neighbours, the joint lies in
  // a gap between two dashes and no metre is lost.
  const whole = measured([[-10, 500], [1230, 500]]), both = runOn(whole, 0, 0), jumps = [];
  assert.equal(both.reduce((sum, s) => sum + s.d, 0), whole[0].d);
  for (let i = 1; i < both.length; i++) if (Math.abs(both[i].length - both[i - 1].length - both[i - 1].d) > 1e-6) jumps.push(both[i - 1].length + both[i - 1].d);
  assert.equal(jumps.length, 1);
  assert(Math.abs(jumps[0] / 7.5 - Math.round(jumps[0] / 7.5)) < 1e-6);
  const inside = measured([[20, 20], [90, 90]]);
  assert.equal(runOn(inside, 0, 0), inside);
});

test("streets of the bundled tiles count the same metres on both sides of an edge", () => {
  const edges = new Map();
  for (const key of tileKeys()) {
    const [column, row] = localTile(key), layer = tileLayers(key).transportation;
    for (let i = 0; i < (layer?.length ?? 0); i++) {
      const f = layer.feature(i), { class: kind, brunnel } = f.properties, k = tileSize / f.extent;
      if (f.type !== 2 || !roadWidths[kind] || kind === "rail" || brunnel === "tunnel") continue;
      for (const path of f.loadGeometry()) {
        const line = runOn(measured(path.map((p) => [p.x * k, p.y * k])), column, row);
        for (const { x, y, ux, uy, d, length } of line)
          for (const [name, from, step, other, turn, own, across] of [["x", x, ux, y, uy, column, row], ["y", y, uy, x, ux, row, column]])
            for (const side of [0, 1]) {
              const t = (side * tileSize - from) / step, at = other + turn * t;
              if (!(t >= 0 && t < d) || at < 0 || at > tileSize) continue;
              const edge = name + (own + side), list = edges.get(edge) ?? [];
              list.push({ key, kind, at: across * tileSize + at, metres: length + t });
              edges.set(edge, list);
            }
      }
    }
  }
  let pairs = 0;
  for (const list of edges.values()) for (const a of list) {
    const b = list.filter((q) => q.key !== a.key && q.kind === a.kind).sort((p, q) => Math.abs(p.at - a.at) - Math.abs(q.at - a.at))[0];
    if (!b || Math.abs(b.at - a.at) > 0.5) continue;
    pairs++;
    assert(Math.abs(a.metres - b.metres) < 0.11, `${a.key} ${a.kind} ${a.metres} ${b.metres}`);
  }
  assert(pairs > 1300, String(pairs));
});
