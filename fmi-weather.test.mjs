import test from "node:test";
import assert from "node:assert/strict";
import {
  decodeRate,
  intensity,
  latestRadar,
  stationReading,
} from "./fmi-weather.mjs";

function tiff(le) {
  const b = new ArrayBuffer(416 + 32768);
  const d = new DataView(b);
  const u16 = (at, v) => d.setUint16(at, v, le);
  const u32 = (at, v) => d.setUint32(at, v, le);
  u16(0, le ? 0x4949 : 0x4d4d);
  u16(2, 42);
  u32(4, 8);
  let p = 10,
    offset = 208;
  function add(tag, type, ...values) {
    u16(p, tag);
    u16(p + 2, type);
    u32(p + 4, values.length);
    const length = { 2: 1, 3: 2, 4: 4, 12: 8 }[type];
    const start = length * values.length <= 4 ? p + 8 : offset;
    if (start === offset) {
      u32(p + 8, offset);
      offset += values.length * length;
    }
    values.forEach((v, i) => {
      const at = start + i * length;
      if (type === 2) d.setUint8(at, v);
      else if (type === 3) u16(at, v);
      else if (type === 4) u32(at, v);
      else d.setFloat64(at, v, le);
    });
    p += 12;
  }
  for (const [tag, value] of [
    [256, 128],
    [257, 128],
    [258, 16],
    [259, 1],
    [262, 1],
    [277, 1],
    [278, 32],
    [339, 1],
  ])
    add(tag, 3, value);
  add(273, 4, 416, 8608, 16800, 24992);
  add(279, 4, 8192, 8192, 8192, 8192);
  add(
    34264,
    12,
    1.8 / 128,
    0,
    0,
    24,
    0,
    -0.9 / 128,
    0,
    60.7,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
  );
  add(34735, 3, 1, 1, 0, 3, 1024, 0, 1, 2, 1025, 0, 1, 1, 2048, 0, 1, 4326);
  add(42113, 2, 48, 46, 48, 0);
  u16(8, (p - 10) / 12);
  u16(416, 100);
  u16(416 + 2 * 127, 234);
  u16(416 + 2 * 128 * 127, 65535);
  u16(b.byteLength - 2, 567);
  return b;
}
const time = Date.parse("2026-12-18T07:50Z");
test("16 bit WMS strips in either byte order locate corners correctly", () => {
  for (const le of [true, false]) {
    const grid = { time, values: decodeRate(tiff(le)) };
    const sample = (lat, lon, t = time) => intensity(grid, lat, lon, t);
    assert.equal(sample(60.7, 24), 1);
    assert.equal(sample(60.699, 25.799), 2.34);
    assert.equal(sample(59.801, 25.799), 5.67);
    assert.equal(sample(59.801, 24), null);
    assert.equal(sample(60.175, 24.94), null);
    assert.equal(sample(60.7, 24, time + 1200001), null);
    assert.equal(sample(60.7, 24, time - 1), null);
    assert.equal(sample(60.7, 25.8), null);
  }
});
test("reject truncated and wrong raster formats", () => {
  const b = tiff(false);
  assert.throws(() => decodeRate(b.slice(0, 1000)));
  new DataView(b).setUint16(10 + 2 * 12 + 8, 8);
  assert.throws(() => decodeRate(b));
});
test("catalog rejects wrong layers and old or future samples", () => {
  const ref = (t, layer = "suomi_rr_eureffin") =>
    "<gml:fileReference>https://openwms.fmi.fi/geoserver/Radar/wms?layers=Radar:" +
    layer +
    "&amp;time=" +
    new Date(t).toISOString() +
    "</gml:fileReference>";
  const stale =
    ref(time - 1800000) + ref(time + 10000) + ref(time - 1000, "other");
  assert.equal(latestRadar(stale, time), null);
  assert.equal(latestRadar(stale + ref(time) + ref(time - 300000), time), time);
});
test("station reads a single timestamp and distinguishes measured zero from NaN", () => {
  const element = (name, value, t = time) =>
    "<BsWfs:BsWfsElement><BsWfs:Time>" +
    new Date(t).toISOString() +
    "</BsWfs:Time><BsWfs:ParameterName>" +
    name +
    "</BsWfs:ParameterName><BsWfs:ParameterValue>" +
    value +
    "</BsWfs:ParameterValue></BsWfs:BsWfsElement>";
  const xml =
    element("t2m", -0.4) +
    element("r_1h", "NaN") +
    element("ri_10min", 0) +
    element("r_1h", 23, time - 1000);
  assert.deepEqual(stationReading(xml, time), {
    time,
    stationId: 100971,
    t2m: -0.4,
    ri_10min: 0,
  });
  assert.equal(stationReading(xml, time + 1800001), null);
});
