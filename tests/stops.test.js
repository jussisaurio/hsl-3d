// One of the quick checks: npm run test:contracts
import { compileStopFurniture } from "../presentation/stop-furniture.js";
import {
  compileShelter,
  shelterDesign,
  shelterLayout,
} from "../domain/shelter.js";
import { finish } from "../presentation/stop-surfaces.js";
import { streetRegister } from "../street-register.js";
import { decodeStop } from "../street-stop-codec.js";
import fs from "node:fs";
import assert from "node:assert/strict";
import { createCanvas } from "@napi-rs/canvas";
import { Scene, Object3D, Color } from "three";
import { benchVisible, installStops, primeStops, updateStops } from "../stops.js";
import { zoomWork } from "../uploads.js";
import { boardUniforms, updateGuides } from "../boards.js";
import { stopLift } from "../islands.js";
import { heightAt, loadTerrain } from "../terrain.js";
function checkVariants(model) {
  const peak = {};
  for (const mode of ["bus", "tram"]) {
    for (const bin of [false, true]) {
      const pole = model.pole({ mode, bin });
      const shelters = [[]];
      for (const bench of [false, true])
        for (const display of [false, true])
          for (const map of [false, true]) {
            const parts = model.shelter({ bench, display }, map);
            assert.equal(
              parts.some((p) => p.kind === finish.map),
              map,
            );
            assert.equal(
              parts.some((p) => p.kind === finish.departure),
              display,
            );
            assert.equal(
              parts.some((p) => p.kind === finish.benchFloor),
              bench,
            );
            // The name sign hangs beside the departure display, not over it.
            const [name] = parts.filter((p) => p.kind === finish.header);
            for (const led of parts.filter((p) => p.kind === finish.departure))
              assert.ok(Math.abs(name.x - led.x) > (name.w + led.w) / 2);
            shelters.push(parts);
          }
      for (const shelter of shelters) {
        const counts = {};
        for (const { batch } of [...pole, ...shelter])
          counts[batch] = (counts[batch] ?? 0) + 1;
        for (const [batch, count] of Object.entries(counts))
          peak[batch] = Math.max(peak[batch] ?? 0, count);
      }
    }
  }
  assert.deepEqual(model.capacity, peak);
}
const hardware = compileStopFurniture();
checkVariants(hardware);
const fineBench = compileStopFurniture(
  compileShelter({
    ...shelterDesign,
    bench: {
      ...shelterDesign.bench,
      slats: 24,
      pitch: 0.014,
      slatDepth: 0.011,
    },
  }),
);
checkVariants(fineBench);
assert.deepEqual(fineBench.capacity, {
  ...hardware.capacity,
  frame: hardware.capacity.frame + 24 - shelterDesign.bench.slats,
});

const stops = JSON.parse(fs.readFileSync("public/stops.json"));
const codes = new Set();
for (const [x, z, a, f, code, name, routes, sx, sz] of stops) {
  assert.ok([x, z, a].every(Number.isFinite));
  assert.ok(!codes.has(code) && name && routes);
  codes.add(code);
  if (f & 2) assert.ok(Math.hypot(sx - x, sz - z) < 12);
}
global.document = { createElement: () => createCanvas(1024, 1024) };
// Deliberately exceed the label atlas at an isolated synthetic interchange.
const interchange = Array.from({ length: 80 }, (_, i) => [
  40000 + i,
  40000,
  0,
  2 | 4 | 8 | 16, // Roof, bench, electronic board and bin
  "S" + (1000 + i),
  "Test",
  "67",
  40000 + i,
  40002,
]);
global.fetch = async (p) =>
  new Response(
    p === "/stops.json"
      ? JSON.stringify([...stops, ...interchange])
      : fs.readFileSync("public" + p),
  );
await loadTerrain();
// Moving away before the upload turn must leave no blank guide texture.
const row = decodeStop(stops.find((s) => s[3] & 2));
const { x: sx, z: sz } = row.shelter;
updateGuides([row], sx, sz, 50);
assert.equal(boardUniforms.guideSheet.value, null);
updateGuides([], sx, sz, 1500);
await new Promise(setImmediate);
assert.equal(boardUniforms.guideSheet.value, null);
updateGuides([row], sx, sz, 50);
assert.equal(boardUniforms.guideSlots.value.x, -1);
await new Promise(setImmediate);
assert.equal(boardUniforms.guideSlots.value.x, 0);
assert.equal(boardUniforms.guideSheet.value.image.width, 1024);
const scene = new Scene();
await streetRegister.load();
await installStops(scene);
await new Promise(setImmediate);
const group = scene.children[0];
// The labels of new stops are painted over several pictures, the furniture follows.
const arrive = (...view) => { for (let picture = 0; picture < 70; picture++) updateStops(...view); };
{
  // The title can cover a complete upload, or disappear mid-label batch.
  // Neither path publishes incomplete furniture or drops a label.
  const { now } = performance;
  let time = 0, uploads = 0, sheet;
  const renderer = { initTexture(texture) {
    assert(!group.visible);
    assert.equal(texture.layerUpdates.size, 64);
    texture.clearLayerUpdates();
    sheet = texture;
    uploads++;
  } };
  performance.now = () => time += 2;
  try {
    for (let i = 0; i < 64; i++) updateStops(40000, 40000, 2300, { renderer });
    assert.equal(uploads, 0);
    assert(!group.visible);
    updateStops(40000, 40000, 2300, { renderer });
    assert.equal(uploads, 1);
    const version = sheet.version;
    updateStops(40000, 40000, 90);
    assert(group.visible);
    assert.equal(sheet.version, version);
    // At the other end of the interchange 16 different stops fit the sheet.
    // The title's furniture must not appear while those labels are pending.
    updateStops(40000, 40000, 2300);
    for (let i = 0; i < 16; i++) {
      zoomWork(time);
      updateStops(40080, 40000, 90);
      if (i === 0) assert.equal(primeStops(renderer, 40080, 40000, 560), false);
      assert.equal(group.visible, i === 15);
      assert(!benchVisible({ code: "S1000" }));
    }
    assert(benchVisible({ code: "S1079" }));
    assert.equal(sheet.layerUpdates.size, 16);
    sheet.clearLayerUpdates();
    // Once visible, small changes of focus during the same pinch still wait.
    for (let i = 0; i < 20; i++) {
      zoomWork(time);
      updateStops(40000, 40000, 90);
      assert(benchVisible({ code: "S1079" }));
      assert.equal(sheet.layerUpdates.size, 0);
    }
    // Reverse the landing after two labels have already been overwritten.
    // Only those two slots need repainting to restore the previous set.
    updateStops(40080, 40000, 2300);
    updateStops(40000, 40000, 90);
    updateStops(40000, 40000, 90);
    updateStops(40080, 40000, 90);
    assert(!group.visible);
    updateStops(40080, 40000, 90);
    assert(benchVisible({ code: "S1079" }));
    assert.equal(sheet.layerUpdates.size, 2);
    sheet.clearLayerUpdates();
    time += 150;
    const shifted = sheet.version;
    updateStops(126, 439, 2300, { renderer });
    assert(!group.visible);
    assert.equal(sheet.version, shifted);
    arrive(126, 439, 80);
    assert(group.visible);
    assert(sheet.version > shifted);
    assert.equal(uploads, 1);
  } finally { zoomWork(-Infinity); performance.now = now; }
}
for (const [x, z] of [
  [126, 439],
  [440, 620],
  [10000, 500],
  [-9421, 520],
  [40000, 40000],
  [-40000, -40000],
]) {
  arrive(x, z, 80);
  if (x === 40000)
    assert.deepEqual(
      streetRegister.nearby(x, z).map((row) => row.code),
      interchange.map((row) => row[4]),
    );
  assert.equal(group.children.length, 5);
  for (const mesh of group.children) {
    if (x === 40000) {
      const batch = mesh.name.slice("stop-".length);
      assert.equal(mesh.instanceMatrix.count, 64 * hardware.capacity[batch]);
      // Outside poster coverage, each stop omits just the district map.
      assert.equal(
        mesh.count,
        mesh.instanceMatrix.count - (batch === "signs" ? 64 : 0),
      );
    }
    assert.ok(mesh.count <= mesh.instanceMatrix.count);
    assert.ok(mesh.instanceMatrix.array.every(Number.isFinite));
    assert.equal(mesh.visible, mesh.count > 0);
    if (mesh.count) {
      for (const attr of [
        mesh.instanceMatrix,
        mesh.instanceColor,
        mesh.geometry.attributes.kind,
      ]) {
        assert.deepEqual(attr.updateRanges, [
          { start: 0, count: mesh.count * attr.itemSize },
        ]);
      }
    }
  }
  if (x === 126) {
    assert.ok(group.children.every((mesh) => mesh.count > 0));
    // Recover each real shelter from the rendered slab centre, then
    // verify its pane transforms and slot without assuming draw order.
    const shells = streetRegister.nearby(x, z).filter((row) => row.shelter);
    const frame = group.getObjectByName("stop-frame");
    const glass = group.getObjectByName("stop-glass");
    const faces = new Map();
    for (let i = 0; i < frame.count; i++) {
      const tag = frame.geometry.attributes.kind;
      if (![finish.floor, finish.benchFloor].includes(tag.getX(i))) continue;
      const m = frame.instanceMatrix.array,
        k = i * 16;
      const row = shells.find(
        ({ shelter: s }) =>
          Math.hypot(s.x - m[k + 12], s.z - m[k + 14]) < 0.001,
      );
      assert(row);
      assert.equal(tag.getX(i) === finish.benchFloor, row.shelter.bench);
      faces.set(tag.getY(i), {
        row,
        // The lit poster case replaces the glass at one end.
        panes: new Set(shelterLayout.glass.panes.filter((p) => !p.poster)),
      });
    }
    assert(faces.size > 0);
    for (let i = 0; i < glass.count; i++) {
      const tag = glass.geometry.attributes.kind;
      const { row, panes } = faces.get(tag.getY(i));
      const m = glass.instanceMatrix.array,
        k = i * 16;
      const c = Math.cos(row.angle),
        s = Math.sin(row.angle);
      const dx = m[k + 12] - row.shelter.x,
        dz = m[k + 14] - row.shelter.z;
      const found = [...panes].find(
        (p) => Math.hypot(dx * c + dz * s - p.x, dz * c - dx * s - p.z) < 0.001,
      );
      assert(found);
      assert.equal(
        tag.getX(i),
        found.side ? finish.sideGlass : finish.rearGlass,
      );
      assert(Math.abs(Math.hypot(m[k], m[k + 2]) - found.width) < 0.0001);
      panes.delete(found);
    }
    for (const { panes } of faces.values()) assert.equal(panes.size, 0);
    // The first pole and both sign faces belong to the closest stop.
    const distance = ([u, v]) => (u - x) ** 2 + (v - z) ** 2;
    const [u, v, a] = stops.reduce((p, q) =>
      distance(p) < distance(q) ? p : q,
    );
    const y = heightAt(u, v) + stopLift(u, v);
    function compare(mesh, i, offset, rise, turn, scale, hex) {
      const expected = new Object3D();
      expected.position.set(
        u + offset * Math.cos(a),
        y + rise,
        v + offset * Math.sin(a),
      );
      expected.rotation.set(0, turn - a, 0);
      expected.scale.set(...scale);
      expected.updateMatrix();
      const color = new Color(hex).convertLinearToSRGB();
      for (let k = 0; k < 16; k++)
        assert(
          Math.abs(
            mesh.instanceMatrix.array[16 * i + k] -
              Math.fround(expected.matrix.elements[k]),
          ) < 1e-6,
        );
      assert.deepEqual(
        mesh.instanceColor.array.slice(3 * i, 3 * i + 3),
        new Float32Array(color.toArray()),
      );
    }
    compare(
      group.getObjectByName("stop-poles"),
      0,
      0,
      1.52,
      0,
      [0.104, 3.54, 0.104],
      0x939fa1,
    );
    for (const sign of [-1, 1])
      compare(
        group.getObjectByName("stop-signs"),
        (sign + 1) / 2,
        sign * 0.0645,
        2.95,
        (sign * Math.PI) / 2,
        [0.685, 0.48, 1],
        0xe6e5d7,
      );
  }
}
updateStops(0, 0, 1500);
assert.ok(!group.visible);
console.log(
  "Verified",
  stops.length,
  "unique stop references and near-field batches",
);

// Compare compact worker output with the original RGBA bytes, including
// the station names, route numbers and both destination panel backgrounds.
const { compileCard, stopCard } = await import("../presentation/stop-card.js");
const { paintLabel } = await import("../stop-label.js");
// A non-square card crosses the old 14-bit offset boundary. Exercise
// every address, including the last texel, between two occupied layers.
{
  const wide = compileCard({
    width: 149,
    height: 139,
    headerEnd: 31,
    displayStart: 67,
  });
  const source = Uint32Array.from(
    { length: wide.pixels },
    (_, i) => 0xff000000 + i,
  );
  const target = new Uint32Array(3 * wide.pixels).fill(17);
  const colors = new Map();
  const packed = wide.pack(source, colors, wide.scratch());
  wide.restore(target, wide.pixels, packed, Uint32Array.from(colors.keys()));
  assert.deepEqual(target.subarray(wide.pixels, 2 * wide.pixels), source);
  assert.equal(target[wide.pixels - 1], 17);
  assert.equal(target[wide.pixels * 2], 17);
  assert.throws(
    () => wide.pack(source.subarray(1), colors, wide.scratch()),
    RangeError,
  );
}
const context = createCanvas(128, 128).getContext("2d", { alpha: false });
const colors = new Map(),
  scratch = stopCard.scratch();
const central = stops.filter(([x, z]) => x * x + z * z <= 2700 ** 2);
const layers = central.map((row) =>
  stopCard.pack(paintLabel(context, decodeStop(row)), colors, scratch),
);
const palette = Uint32Array.from(colors.keys());
const words = new Uint32Array(3 * 16384).fill(0x12345678);
for (const [i, row] of central.entries()) {
  stopCard.restore(words, 16384, layers[i], palette);
  const bytes = new Uint8ClampedArray(words.buffer, 65536, 65536);
  assert.deepEqual(bytes, paintLabel(context, decodeStop(row)));
  assert.equal(words[16383], 0x12345678);
  assert.equal(words[32768], 0x12345678);
}
const bytes =
  palette.byteLength + layers.reduce((sum, l) => sum + l.byteLength, 0);
assert(bytes < central.length * 16384);
console.log("Lossless stop signs", central.length, "bytes", bytes);
const signs = group.getObjectByName("stop-signs");
const texture = signs.material.uniforms.labels.value;
assert(texture.isDataArrayTexture && texture.generateMipmaps && !texture.flipY);
assert.equal(texture.image.data.byteLength, 64 * 65536);
texture.clearLayerUpdates();
{
  // One label takes longer than its share here: one in each picture, and nothing is sent before the last.
  const { now } = performance, places = () => signs.instanceMatrix.array.slice(0, 16 * signs.count).join(), before = places();
  let clock = 0, pictures = 0;
  performance.now = () => clock += 2;
  while (!texture.layerUpdates.size) { assert.equal(places(), before); updateStops(126, 439, 120); assert(++pictures < 65); }
  performance.now = now;
  assert.equal(pictures, texture.layerUpdates.size);
  assert.notEqual(places(), before);
}
arrive(126, 439, 120);
const count = texture.layerUpdates.size;
assert(count > 0 && count < 64);
const start = signs.geometry.attributes.kind.getY(0) * 65536;
const nearest = stops.reduce((a, b) =>
  Math.hypot(a[0] - 126, a[1] - 439) < Math.hypot(b[0] - 126, b[1] - 439)
    ? a
    : b,
);
assert.deepEqual(
  texture.image.data.subarray(start, start + 65536),
  new Uint8Array(paintLabel(context, decodeStop(nearest))),
);
texture.clearLayerUpdates();
arrive(127, 441, 120);
assert.equal(texture.layerUpdates.size, 0);
arrive(206, 439, 120);
assert(texture.layerUpdates.size > 0 && texture.layerUpdates.size < count);
console.log(
  "Stop layers at arrival and after 80 m",
  count,
  texture.layerUpdates.size,
);

// Guard the electronic display at the exact UV crop used in stops.js.
const { paintPanel, paintDepartures, panelWidth, splitRoutes, supported } =
  await import("../stop-led.js");
const { printedLines } = await import("../stop-label.js");
const display = new Uint32Array(128 * 128);
{
  const label = stopCard.words(paintLabel(context, decodeStop(nearest)));
  const boundary = stopCard.displayStart * stopCard.width;
  const printed = label.slice(0, boundary);
  paintDepartures(label, ["600  2 MIN", "67  4 MIN"]);
  assert.deepEqual(label.subarray(0, boundary), printed);
  assert(label.subarray(boundary).includes(0xffffffff));
  const blank = (from, to) =>
    label.subarray(from * 128, to * 128).every((color) => color === 0xff000000);
  for (const line of ["600 2 MIN", "Ä 12:45"]) {
    paintDepartures(label, [line, line]);
    // The shader samples y from .55 to .94, leaving 49 complete rows.
    assert(blank(64, 71) && blank(120, 128));
    assert(!blank(71, 95) && !blank(95, 120));
    const first = label.slice(71 * 128, 95 * 128);
    paintDepartures(label, [line]);
    assert.deepEqual(label.subarray(71 * 128, 95 * 128), first);
    assert(blank(95, 128));
  }
}
let wrapped = 0;
for (const [, , , , code, name, services] of stops) {
  assert(supported(name + services), code);
  const routes = printedLines(services);
  assert.equal(routes, services.split(" ").slice(0, 7).join(" "));
  const split = splitRoutes(routes);
  const lines =
    split < 0 ? [routes] : [routes.slice(0, split), routes.slice(split + 1)];
  assert.equal(lines.join(" "), routes);
  for (const text of [name, ...lines]) {
    assert(
      text.trim() && panelWidth(text.toUpperCase()) <= 118,
      code + " " + text,
    );
  }
  display.fill(0);
  paintPanel(display, name, routes);
  assert(display.subarray(70 * 128, 90 * 128).some(Boolean));
  assert(display.subarray(91 * 128, 105 * 128).some(Boolean));
  if (split >= 0) {
    wrapped++;
    assert(display.subarray(106 * 128, 120 * 128).some(Boolean));
  }
  assert(!display.subarray(0, 70 * 128).some(Boolean));
  assert(!display.subarray(120 * 128).some(Boolean));
}
assert(wrapped > 0);
console.log("Electronic panels", stops.length, "two-row route lists", wrapped);
