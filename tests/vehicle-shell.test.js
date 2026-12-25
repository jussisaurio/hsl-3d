import test from "node:test";
import { vehiclePortrait } from "../presentation/vehicle-portrait.js";
import assert from "node:assert/strict";
import * as T from "three";
import {
  routeCode,
  alphabet,
  nearbySigns,
  selectedSign,
  signShader,
  digitSurface,
} from "../presentation/vehicle-signs.js";
import { rearShell } from "../vehicle-shell.js";
import { coaches, compileCoach } from "../domain/coach.js";
import { roofEquipment } from "../vehicle-roofs.js";
for (const mode of ["tram", "bus"]) {
  const tram = mode === "tram";
  const layout = coaches[mode];
  const w = layout.width;
  const body = rearShell(w, tram);
  const { position, normal, uv } = body.attributes;
  assert.ok(uv.array.every((v) => Number.isFinite(v) && v >= 0 && v <= 1));
  for (let i = 0; i < position.count; i++) {
    assert.ok(normal.getZ(i) > 0);
    assert.ok(Math.abs(position.getX(i)) < w / 2 + 0.02);
  }
  const extent = new T.Box3();
  let triangles = 0;
  function part(g, x, y, z) {
    g.computeBoundingBox();
    extent.union(g.boundingBox.translate(new T.Vector3(x, y, z)));
    assert.ok(g.attributes.normal.array.every(Number.isFinite));
    triangles += (g.index?.count || g.attributes.position.count) / 3;
  }
  const box = (x, y, z, w, h, d) => part(new T.BoxGeometry(w, h, d), x, y, z);
  for (const car of layout.cars) roofEquipment({ part, box, layout, car });
  assert.ok(triangles < 3000);
  assert.ok(extent.min.x >= -w / 2 && extent.max.x <= w / 2);
  if (tram) assert.ok(Math.abs(extent.max.y + 0.025 - 5.5) < 0.001);
}
const lines = new T.InstancedBufferAttribute(new Uint8Array(4), 4);
for (const name of ["1", "12", "1H", "600", "123A"]) {
  routeCode(lines, 0, name);
  assert.equal(
    Array.from(lines.array, (i) => alphabet[i])
      .join("")
      .trim(),
    name,
  );
}
assert(alphabet.length <= 64);
for (const first of alphabet) {
  routeCode(lines, 0, first + "23A", true);
  assert.equal(lines.getX(0), alphabet.indexOf(first) + 64);
  routeCode(lines, 0, first + "23A", true, true);
  assert.equal(lines.getX(0), alphabet.indexOf(first) + 192);
  assert.equal(lines.getX(0) % 64, alphabet.indexOf(first));
  assert.equal(lines.getW(0), alphabet.indexOf("A"));
  routeCode(lines, 0, first);
  assert.equal(lines.getX(0), alphabet.indexOf(first));
}
console.log("Vehicle body, line signs, roof geometry and pantograph passed");

test("every supported glyph fits the CPU atlas and shader grid", () => {
  const painted = [];
  digitSurface((width, height, draw) => {
    draw({
      fillRect() {},
      fillText(glyph, x, y) {
        assert(x > 0 && x < width && y > 0 && y < height);
        painted.push(glyph);
      },
    });
    assert(
      signShader().digits.includes(`vec2(${width / 64}.,${height / 64}.)`),
    );
  });
  assert.equal(painted.join(""), alphabet.trim());
});

test("atlas pins rows during a draw and replaces the least recently used destination", () => {
  const layout = { rows: 2, scale: 0.25 };
  const paints = [];
  const signs = nearbySigns(layout, {
    paint: (v, i) => paints.push([v.to, i]),
  });
  const v = { mode: "bus", line: "67", to: "A" };
  signs.begin();
  assert.equal(signs.index(v), 0);
  assert.equal(signs.index({ ...v, id: "other" }), 0);
  v.to = "B";
  assert.equal(signs.index(v), 1);
  v.to = "C";
  assert.equal(signs.index(v), -1);
  signs.begin();
  assert.equal(signs.index({ ...v, to: "A" }), 0);
  assert.equal(signs.index(v), 1);
  assert.deepEqual(paints, [
    ["A", 0],
    ["B", 1],
    ["C", 1],
  ]);
  assert(signShader(layout).nearby.includes("1.-row"));
  assert(signShader(layout).nearby.endsWith("/2.)"));
});

test("selected destination changes independently of portrait capture, with one texture owner", () => {
  const front = {},
    rail = {};
  let paints = 0,
    disposed = 0;
  const sync = selectedSign(front, rail, () => ({
    texture: {
      dispose() {
        disposed++;
      },
    },
    paint() {
      paints++;
    },
  }));
  const v = { id: "1", mode: "bus", line: "67", to: "A" };
  const texture = sync(v, "coach");
  assert.equal(front.value, texture);
  assert.equal(sync({ ...v, id: "2" }, "coach"), texture);
  assert.equal(paints, 1);
  v.to = "B";
  assert.equal(sync(v, "coach"), texture);
  assert.equal(paints, 2);
  v.mode = "train";
  sync(v, "rail");
  assert.equal(front.value, null);
  assert.equal(rail.value, texture);
  assert.equal(paints, 3);
  sync({ mode: "ferry" }, "ferry");
  sync();
  assert.equal(rail.value, null);
  assert.equal(disposed, 1);
  assert.notEqual(sync(v, "rail"), texture);
  assert.equal(paints, 4);
});

test("failed portrait capture restores the viewport, releases its scene and can retry", () => {
  const original = new T.Vector4(13, 24, 160, 90);
  const viewport = original.clone();
  let scene,
    copies = 0;
  const show = vehiclePortrait({
    renderer: {
      domElement: { width: 800, height: 600 }, getContext: () => ({ flush() {} }),
      getPixelRatio: () => 2,
      getViewport: (out) => out.copy(viewport),
      setViewport: (x, y, w, h) =>
        x.isVector4 ? viewport.copy(x) : viewport.set(x, y, w, h),
      render(s) {
        scene = s;
        assert.equal(s.children.length, 2);
      },
    },
    card: {
      getContext: () => ({
        drawImage() {
          if (!copies++) throw Error("copy failed");
        },
      }),
    },
    paintShader: new T.ShaderMaterial(),
    geometry: () => new T.BufferGeometry(),
  });
  const v = { mode: "train", id: "X", line: "Z", to: "Lahti" };
  const display = new T.Texture();
  show(v, "rail", display, true, true);
  assert.equal(copies, 0);
  assert.throws(() => show(v, "rail", display, true, false), /copy failed/);
  assert.deepEqual(viewport, original);
  assert.equal(scene.children.length, 0);
  // The picture is copied in tiles. A second frame must not repeat them.
  show(v, "rail", display, true, false);
  const tiles = copies - 1;
  assert(tiles >= 1 && tiles <= 6);
  show(v, "rail", display, true, false);
  assert.equal(copies, tiles + 1);
  show(v, "rail", display, false, false);
  assert.equal(copies, 2 * tiles + 1);
  assert.deepEqual(viewport, original);
});

test("the contact strips move with the specified collector section", () => {
  const { design } = coaches.tram;
  const [front, middle, rear] = design.sections;
  const layout = compileCoach({
    ...design,
    sections: [
      { ...front, roof: middle.roof },
      { ...middle, roof: front.roof },
      rear,
    ],
  });
  const contacts = [];
  for (const car of layout.cars) {
    roofEquipment({
      layout,
      car,
      part(g) {
        g.dispose();
      },
      box(x, y, z, w, h) {
        if (Math.abs(y + h / 2 + 0.025 - 5.5) < 1e-6) contacts.push(z);
      },
    });
  }
  assert.equal(contacts.length, 2);
  assert(
    Math.abs((contacts[0] + contacts[1]) / 2 - layout.cars[0].centre) < 1e-8,
  );
  assert.throws(
    () =>
      compileCoach({
        ...design,
        sections: [front, { ...middle, roof: "unknown" }, rear],
      }),
    /roof equipment/,
  );
});

test("a portrait is taken again as long as WebGPU leaves something out of it", () => {
  let gaps = 2, copies = 0;
  const context = { skipped: 7, flush() {} };
  const show = vehiclePortrait({
    renderer: {
      domElement: { width: 1600, height: 900 }, getContext: () => context, getPixelRatio: () => 2,
      getViewport() {}, setViewport() {}, render() { if (gaps > 0) { gaps--; context.skipped++; } },
    },
    card: { getContext: () => ({ drawImage() { copies++; } }) },
    paintShader: new T.ShaderMaterial(), geometry: () => new T.BufferGeometry(),
  });
  const v = { mode: "bus", id: "A", line: "67", to: "Kamppi" }, taken = [];
  for (let i = 0; i < 6; i++) {
    const before = copies;
    show(v, "coach", null, true, false);
    taken.push(copies > before);
  }
  assert(taken[0] && taken[1], "again after a gap");
  assert(!taken[4] && !taken[5], "once it is whole it stays");
});
