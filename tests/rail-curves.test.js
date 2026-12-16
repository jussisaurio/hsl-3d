import assert from "node:assert/strict";
import { railCurves } from "../rail-curves.js";
for (const angle of [-0.54, -0.22, -0.06, 0.08, 0.28, 0.69]) {
  const x = Math.cos(angle),
    y = Math.sin(angle);
  const line = [
    { x: -7, y: 0, ux: 1, uy: 0, d: 7, length: 0 },
    { x: 0, y: 0, ux: x, uy: y, d: 8, length: 7 },
  ];
  const curve = railCurves(line);
  assert(curve.length > 2);
  let a = -7,
    b = 0,
    t = 0,
    last = 0;
  for (const p of curve) {
    assert(Math.hypot(p.x - a, p.y - b) < 1e-8);
    assert.equal(p.length, t);
    assert(p.d > 0);
    const yaw = Math.atan2(p.uy, p.ux);
    assert(Math.abs(yaw - last) < Math.abs(angle) * 0.55);
    last = yaw;
    for (let i = 0; i <= 10; i++) {
      const px = p.x + (p.ux * p.d * i) / 10,
        py = p.y + (p.uy * p.d * i) / 10;
      const dist = Math.min(
        Math.hypot(Math.max(px, 0), py),
        Math.hypot(Math.min(px * x + py * y, 0), py * x - px * y),
      );
      assert(dist <= 0.145001);
    }
    a += p.ux * p.d;
    b += p.uy * p.d;
    t += p.d;
  }
  assert(Math.hypot(a - 8 * x, b - 8 * y) < 1e-8);
  assert(t < 15);
}
console.log("Track curve continuity, endpoints and displacement verified");

import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { readFileSync, readdirSync } from "node:fs";

// Check both sides of each miter on the actual Helsinki tram lines.
let original = 0,
  rendered = 0;
for (const file of readdirSync("public/tiles")) {
  if (!file.endsWith(".pbf")) continue;
  const layer = new VectorTile(
    new PbfReader(readFileSync("public/tiles/" + file)),
  ).layers.transportation;
  for (let i = 0; i < layer?.length; i++) {
    const f = layer.feature(i),
      p = f.properties;
    if (
      f.type !== 2 ||
      p.brunnel === "tunnel" ||
      p.class !== "transit" ||
      !["tram", "light_rail"].includes(p.subclass)
    )
      continue;
    const k = 1216 / f.extent;
    for (const ring of f.loadGeometry()) {
      const line = [];
      let length = 0;
      for (let j = 1; j < ring.length; j++) {
        const a = ring[j - 1],
          b = ring[j],
          dx = (b.x - a.x) * k,
          dy = (b.y - a.y) * k,
          d = Math.hypot(dx, dy);
        if (d < 0.1) continue;
        line.push({
          x: a.x * k,
          y: a.y * k,
          ux: dx / d,
          uy: dy / d,
          d,
          length,
        });
        length += d;
      }
      const curve = railCurves(line);
      original += line.length;
      rendered += curve.length;
      function offset(a, b) {
        if (!a || !b) return 0;
        return (
          (0.83 * (a.ux * b.uy - a.uy * b.ux)) /
          Math.max(0.55, 1 + a.ux * b.ux + a.uy * b.uy)
        );
      }
      for (let j = 0; j < curve.length; j++) {
        const s = curve[j];
        const clearance =
          s.d - Math.abs(offset(curve[j - 1], s) + offset(s, curve[j + 1]));
        assert(clearance > 0, JSON.stringify({ file, i, j, s, clearance }));
      }
    }
  }
}
assert(rendered > original && original > 1000);
console.log({ original, rendered });
