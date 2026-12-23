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
import { paintStreets } from "../street-raster.js";
import { markCrossings } from "../crossings.js";
import { crossingRails } from "../station-paint.js";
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
      assert.equal(crossingRails(raw).length > 0, kind === strip.tram);
      assert.equal(catenaryData(raw, grid).length > 0, kind === strip.tram);
    }
  }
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
