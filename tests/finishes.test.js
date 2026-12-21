import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { buildingFootprints } from "../building-footprints.js";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import {
  alphabet,
  buildingStyle,
  facade,
  readFinish,
} from "../building-style.js";
import { packedFinish } from "../wall-style.js";
import {
  pitch,
  slopes,
  gable,
  flue,
  measuredRoof,
  offsets,
} from "../pitched-roof.js";
import { loadImage, createCanvas } from "@napi-rs/canvas";
import { facadeMask } from "../facade-mask.js";
import { compactPhoto } from "../mobile-assets.js";
import { fitProfile } from "../roof-profile.js";
import { extrude } from "../buildings.js";
function style(material, use, year) {
  return (
    buildingStyle(
      { c_julkisivu: material, c_kayttark: use, c_valmpvm: String(year) },
      0,
      0,
      9,
    ) % 9
  );
}
assert.equal(style("5", "011", 1930), 4);
assert.equal(style("2", "532", 2000), 2);
assert.equal(style("2", "039", 2019), 8);
assert.equal(style("2", "691", 1920), 7);
assert.equal(style("7", "039", 1910), 6);
assert.equal(style("7", "039", 1930), 0);
assert.equal(style("7", "039", 1941), 1);
assert.equal(style("1", "039", 1977), 3);
assert.equal(style("6", "131", 2019), 5);
for (let i = 0; i < 63; i++) {
  const code = packedFinish(i, 26);
  assert.equal((code - 1) % 64, i);
  assert(Math.floor((code - 1) / 64) >= 6);
}
const styles = JSON.parse(read("building-styles.json"));
let count = 0;
for (const [key, codes] of Object.entries(styles)) {
  assert.equal(
    JSON.parse(read("public/props/" + key + ".json")).finishes,
    codes,
  );
  const layer = new VectorTile(
    new PbfReader(read("public/tiles/" + key + ".pbf")),
  ).layers.building;
  const { ridges } = JSON.parse(read("public/props/" + key + ".json"));
  const remaining = new Set(Object.keys(ridges || {}));
  for (const { id, finish, ridge } of buildingFootprints(layer, {
    key,
    finishes: codes,
    ridges,
  })) {
    assert.equal(alphabet[finish.code], codes[id]);
    if (ridge !== undefined) remaining.delete(String(id));
  }
  assert.equal(remaining.size, 0, "orphan ridge in " + key);
  count += codes.length;
}
assert(count > 17000);
const rect = [
  [10, 10],
  [34, 10],
  [34, 20],
  [10, 20],
].map(([x, y]) => ({ x, y }));
const r = pitch(rect, 9, facade.timber);
assert.equal(r.width, 10);
for (const family of [undefined, 0, 1, 2, 3, 6]) assert(pitch(rect, 9, family));
for (const family of [5, 7, 8]) assert.equal(pitch(rect, 9, family), undefined);
assert.equal(pitch(rect, 14), undefined);
assert.equal(
  pitch(
    rect.map((p) => ({ ...p, x: p.x * 2 })),
    9,
    2,
  ),
  undefined,
);
assert(r.rise > 3 && r.rise < 4);
assert(flue(rect, r));
let area = 0,
  roof = [];
for (const [a, b, c] of [
  [0, 2, 1],
  [0, 3, 2],
])
  slopes(rect[a], rect[b], rect[c], r, (p, h, side) => {
    assert(h <= 0 && h >= -r.rise - 1e-6);
    assert((p.y - 15) * side >= -1e-6);
    roof.push(p);
    if (roof.length === 3) {
      const [a, b, c] = roof;
      const twice = (b.y - a.y) * (c.x - a.x) - (b.x - a.x) * (c.y - a.y);
      assert(twice > 0);
      area += twice / 2;
      roof = [];
    }
  });
assert.equal(area, 240);
let peak = 0;
gable(rect[1], rect[2], r, (_, h) => {
  peak = Math.max(peak, h);
});
assert.equal(peak, r.rise);
// Ten-metre span with a three-metre rise. Each roof plane must match
// the measured cross-section all the way from its eave to the ridge.
for (const [block, offset] of offsets.entries()) {
  const centre = 15 + offset * 10;
  const drop = (y) =>
    (3 * Math.abs(y - centre)) / (y < centre ? centre - 10 : 20 - centre);
  const samples = Array.from({ length: 240 }, (_, i) => {
    const x = 10.5 + (i % 24),
      z = 10.5 + Math.floor(i / 24);
    return { x, z, h: 12 - drop(z) };
  });
  const code = fitProfile(rect, 9, samples);
  assert.equal(code, block * 18000 + 9030);
  const ridge = measuredRoof(rect, 9, code);
  assert(Math.abs(ridge.mid - centre) < 1e-8);
  let area = 0;
  const face = [];
  for (const [a, b, c] of [
    [0, 2, 1],
    [0, 3, 2],
  ]) {
    slopes(rect[a], rect[b], rect[c], ridge, (p, h, side, gradient) => {
      assert(Math.abs(h + drop(p.y)) < 1e-8);
      assert(
        Math.abs(gradient - 3 / (side < 0 ? centre - 10 : 20 - centre)) < 1e-8,
      );
      face.push(p);
      if (face.length === 3) {
        const [a, b, c] = face;
        const twice = (b.y - a.y) * (c.x - a.x) - (b.x - a.x) * (c.y - a.y);
        assert(twice > 0);
        area += twice / 2;
        face.length = 0;
      }
    });
  }
  assert(Math.abs(area - 240) < 1e-8);
  let peak = 0;
  gable(rect[1], rect[2], ridge, (p, h) => {
    if (h) assert(Math.abs(h + drop(p.y) - 3) < 1e-8);
    peak = Math.max(peak, h);
  });
  assert.equal(peak, 3);
  assert.equal(
    fitProfile(
      rect,
      9,
      samples.filter((q) => q.z < centre),
    ),
    undefined,
  );
  assert.equal(
    fitProfile(
      rect,
      9,
      samples.map((q) => ({ ...q, h: 8 })),
    ),
    0,
  );
}
const layer = {
  length: 1,
  feature: () => ({
    properties: { render_height: 9 },
    extent: 1216,
    loadGeometry: () => [
      ...[0, 50].map((d) =>
        [...rect, rect[0]].map(({ x, y }) => ({ x: x + d, y })),
      ),
    ],
  }),
};
// A hidden feature, an empty vertical span and a courtyard consume no
// extra slots. A replacement still owns its slot, even if never drawn.
{
  const skipped = [
    { properties: { hide_3d: true } },
    { properties: { render_height: 7, render_min_height: 7 } },
  ];
  const source = layer.feature();
  const [first, second] = source.loadGeometry();
  const hole = first
    .map(({ x, y }) => ({ x: 10 + x / 2, y: 7 + y / 2 }))
    .reverse();
  const features = [
    ...skipped,
    { ...source, id: 45, loadGeometry: () => [first, hole, second] },
    { ...source, id: 46, loadGeometry: () => [second] },
  ];
  const fixture = { length: features.length, feature: (i) => features[i] };
  const decode = (finishes) => [
    ...buildingFootprints(fixture, {
      key: "fixture",
      finishes,
      ridges: { 1: 0, 2: 731 },
    }),
  ];
  const parts = decode("ECA");
  assert.deepEqual(
    parts.map((p) => [
      p.id,
      p.feature.id,
      p.rings.length,
      p.finish.family,
      p.ridge,
    ]),
    [
      [0, 45, 2, facade.timber, undefined],
      [1, 45, 1, facade.brick, 0],
      [2, 46, 1, facade.classic, 731],
    ],
  );
  assert.throws(() => decode("EC"), /Invalid building finish fixture at 2/);
  assert.throws(() => decode("ECAA"), /Mismatched building finishes/);
  assert.throws(() => readFinish("_"), /Invalid building finish/);
}
const model = extrude(
  layer,
  "fixture",
  null,
  null,
  null,
  alphabet[4] + alphabet[2],
);
assert.deepEqual(
  [...new Set(model.styles.filter((_, i) => !(i % 2)).map(Math.floor))],
  [4, 2],
);
assert(model.normals.some((y, i) => i % 3 === 1 && y > 0 && y < 127));
assert(model.xyz.every(Number.isFinite));
const full = read("public/facades.webp");
assert(full.length < 683464);
for (const bytes of [full, await compactPhoto(full)]) {
  const image = await loadImage(bytes);
  const { data, width } = facadeMask(
    createCanvas(image.width, image.height).getContext("2d"),
    image,
  );
  const size = width / 3;
  for (let j = 0; j < 9; j++) {
    let panes = 0,
      total = 0;
    for (
      let y = Math.ceil(Math.floor(j / 3) * size);
      y < Math.floor((Math.floor(j / 3) + 1) * size);
      y++
    )
      for (
        let x = Math.ceil((j % 3) * size);
        x < Math.floor(((j % 3) + 1) * size);
        x++
      ) {
        panes += data[(y * width + x) * 4 + 3] / 255;
        total++;
      }
    assert(
      panes / total > 0.05 && panes / total < 0.65,
      "Mask " + width + " cell " + j,
    );
  }
  console.log(width, bytes.length, "bytes, nine glass masks");
}

// Zero is a measured flat roof. Missing entries retain the fallback.
let shifted = 0,
  fitted = 0,
  level = 0;
for (const [key, codes] of Object.entries(styles)) {
  const { ridges } = JSON.parse(read("public/props/" + key + ".json"));
  for (const [id, code] of Object.entries(ridges ?? {})) {
    assert(codes[id]);
    if (code === 0) level++;
    else {
      assert(
        Number.isInteger(code) && code >= 8 && code < 18000 * offsets.length,
      );
      assert(code % 100 >= 8 && code % 100 <= 70);
      if (code >= 18000) shifted++;
      fitted++;
    }
  }
}
assert(fitted >= 550 && shifted >= 230 && level >= 140);
