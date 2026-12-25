// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import {
  strip,
  clearedRoadWidth,
  roadWidths,
  stripCode,
  stripStride,
  stripType,
  stripWidth,
} from "../domain/street-strips.js";
import { paintDecks, paintStreets } from "../street-raster.js";
import { markCrossings } from "../crossings.js";
import { openRails, roads } from "../road-strips.js";
import { countStreet, joinStreets, nodeKey, shareNodes } from "../street-lines.js";
import { tileLayers, tileKeys } from "../building-survey.js";
import { tileSize } from "../domain/grid.js";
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

test("nobody sets a kerb of a few metres", () => {
  const line = (properties, ...points) => ({
    type: 2, properties, extent: 1216, loadGeometry: () => [points.map(([x, y]) => ({ x, y }))],
  });
  const area = (...points) => ({ ...line({ class: "path", subclass: "pedestrian" }, ...points, points[0]), type: 3 });
  const kerbs = (raised, ...features) => {
    const { road } = roads({ length: features.length, feature: (i) => features[i] }, [], "9327-4742", undefined, { raised, paved: () => false });
    const found = [];
    for (let i = 0; i < road.length; i += 36) {
      const kind = stripType(road[i + 5]);
      if (kind === strip.kerb || kind === strip.pavement) found.push({ kind, x: [road[i], road[i + 6]].sort((a, b) => a - b), z: road[i + 2] });
    }
    return found;
  };
  // A speck of asphalt inside a square.
  const square = area([100, 100], [200, 100], [200, 200], [100, 200]);
  assert.equal(kerbs((x, z) => !(z < 100 && x > 140 && x < 143), square).length, 0);
  // A crumb of paving beside a street.
  const street = line({ class: "secondary" }, [100, 300], [300, 300]);
  assert.equal(kerbs((x, z) => z > 300 && x > 200 && x < 203, street).length, 0);
  // The same length counts when it goes round a corner of the outline.
  const corner = kerbs((x, z) => x > 100 && z > 100 && x < 200 && z < 200 && x + z < 206, square);
  assert.equal(corner.length, 2);
  // The outline of a square behind the kerb of a street is not a second kerb.
  const beside = area([100, 305.6], [300, 305.6], [300, 340], [100, 340]);
  const near = kerbs((x, z) => z > 305.6 && z < 340, street, beside);
  assert(near.some(({ kind }) => kind === strip.pavement));
  assert(!near.some(({ kind, z }) => kind === strip.kerb && z < 320), "one kerb along the street");
  // Pavement that a crossing street covers leaves no crumb between two roads.
  const crossing = [line({ class: "secondary" }, [200, 100], [200, 500]), line({ class: "secondary" }, [212, 100], [212, 500])];
  for (const { kind, x } of kerbs(() => true, street, ...crossing))
    if (kind === strip.pavement && x[1] - x[0] > 1.5) assert(x[0] < 196 || x[1] > 216, "no crumb between two streets");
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

test("the ground shows no pier where a deck stands", () => {
  for (const day of [true, false]) {
    const painted = [];
    paintStreets({
      c: { setLineDash() {} }, day,
      paths: (layer, draw) => { for (const x of [10, 90]) draw(x, { class: "pier" }, [[{ x, y: 5 }]], 3); },
      stroke: (key) => painted.push(key),
      decked: (x) => x < 50,
    });
    assert.deepEqual(painted, [90]);
  }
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
const last = (line) => line.at(-1).length + line.at(-1).d * line.at(-1).rate;
const whole = (metres, unit) => Math.abs(metres / unit - Math.round(metres / unit)) * unit < 1e-6;

test("pieces of one street join, whichever way they were drawn", () => {
  const streets = [[[0, 0], [100, 0]], [[250, 0], [100, 0]], [[250, 0], [250, 80]]].map((points) => ({ half: 5, line: measured(points) }));
  const arms = new Map([[nodeKey(100, 0), [1, 2]], [nodeKey(250, 0), [1, 2]]]);
  const [joined, ...rest] = joinStreets(streets, arms);
  assert.equal(rest.length, 0);
  assert.equal(joined.line.reduce((sum, s) => sum + s.d, 0), 330);
  assert.deepEqual(joined.line.map((s) => s.length), [0, 100, 250]);
  // A third street or another width keeps them apart.
  arms.set(nodeKey(100, 0), [1, 2, 3]);
  assert.equal(joinStreets(streets, arms).length, 2);
  streets[2].half = 4;
  assert.equal(joinStreets(streets, arms).length, 3);
});

test("a street reaches a junction and a tile edge at a seam", () => {
  const none = () => undefined, line = measured([[100, 500], [300, 500], [460, 500]]);
  const mouth = (a, b) => (a && b ? { before: 7, after: 9 } : undefined);
  const [before, after] = countStreet(line, mouth, 0, 0);
  assert(whole(before.length + 193 * before.rate, 7.5));
  assert(whole(after.length + 9 * after.rate, 7.5));
  const both = countStreet(line, (a, b) => (a && b ? undefined : { before: 6, after: 6 }), 0, 0);
  assert(whole(both[0].length + 6 * both[0].rate, 30) && whole(last(both) - 6 * both[0].rate, 30));
  assert(Math.abs(both[0].rate - 1) < 1 / 6);
  // Two tiles find the same number at their common edge. A line across two
  // edges changes its count once, at a seam.
  const west = countStreet(measured([[1000, 300], [1230, 340]]), none, 2, -1), east = countStreet(measured([[-216, 300], [14, 340], [200, 380]]), none, 3, -1);
  const y = 300 + 216 * 40 / 230, d = Math.hypot(216, y - 300);
  assert(Math.abs(west[0].length + d - east[0].length - d) < 1e-6);
  const across = countStreet(measured([[-10, 500], [1230, 500]]), none, 0, 0);
  assert.equal(across.length, 2);
  assert(Math.abs(across[0].d + across[1].d - 1240) < 1e-6);
  assert(whole(across[1].length, 30) && whole(last(across.slice(0, 1)), 30));
  assert.equal(countStreet(measured([[20, 20], [90, 90]]), none, 0, 0)[0].length, 0);
});

test("a side street without a point on the long one still makes a junction", () => {
  const street = (half, ...points) => ({ half, base: 0.012, line: measured(points) });
  const long = street(4.5, [0, 0], [200, 1]), side = street(3.5, [80, 60], [80, 0.6]), over = street(3.5, [140, -50], [140, 50]);
  const [a, b, c] = shareNodes([long, side, over]);
  const points = ({ line }) => [...line.map(({ x, y }) => nodeKey(x, y)), nodeKey(line.at(-1).x + line.at(-1).ux * line.at(-1).d, line.at(-1).y + line.at(-1).uy * line.at(-1).d)];
  assert.equal(a.line.length, 3);
  assert.equal(points(a)[1], points(b)[1], "the side street ends on the long one");
  assert.equal(points(a)[2], points(c)[1], "two that cross share the point");
  assert(Math.abs(last({ at: (i) => ({ ...a.line.at(i), rate: 1 }) }) - Math.hypot(200, 1)) < 0.01, "the long one keeps its length");
  // Nothing joins a bridge from below, or a street it only passes by.
  const bridge = { ...long, base: 1 }, aside = street(3.5, [120, 60], [120, 3]);
  assert.deepEqual(shareNodes([bridge, side, aside]), [bridge, side, aside]);
});

test("a short stretch between two junctions holds whole dashes or none", () => {
  const both = () => ({ before: 5, after: 5 });
  for (let free = 1; free < 30; free += 0.7) {
    const [s] = countStreet(measured([[100, 500], [110 + free, 500]]), both, 0, 0), from = (s.length + 5 * s.rate) / 7.5, to = (s.length + (5 + free) * s.rate) / 7.5;
    assert(whole(from * 7.5, 7.5));
    // A dash covers the laps from .29 to .71.
    if (free < 5.6) assert(to - from < 0.29, String(free));
    else assert(whole(to * 7.5, 7.5) && s.rate > 0.66 && s.rate < 1.36, `${free} ${s.rate}`);
  }
});

test("lane lines of the bundled tiles meet at every edge", () => {
  let edges = 0;
  for (const key of tileKeys()) {
    const { road } = roads(tileLayers(key).transportation, [], key);
    for (let i = 0; i < road.length; i += stripStride) {
      if (stripType(road[i + 5]) !== strip.road || Math.abs(road[i + 3]) < 4) continue;
      // Both ends of the centre line and the metres there.
      const at = (a, b) => [(road[i + a] + road[i + b]) / 2, (road[i + a + 2] + road[i + b + 2]) / 2, road[i + a + 4]], a = at(0, 24), b = at(6, 12);
      for (const axis of [0, 1]) for (const edge of [0, tileSize]) {
        const t = (edge - a[axis]) / (b[axis] - a[axis]), across = a[1 - axis] + (b[1 - axis] - a[1 - axis]) * t;
        if (!(t >= 0 && t < 1) || across < 0 || across > tileSize) continue;
        const metres = a[2] + (b[2] - a[2]) * t;
        edges++;
        assert(Math.abs(metres / 30 - Math.round(metres / 30)) * 30 < 0.2, `${key} ${metres}`);
      }
    }
  }
  assert(edges > 300, String(edges));
});
