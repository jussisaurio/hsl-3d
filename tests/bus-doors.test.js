import assert from "node:assert/strict";
import { test } from "node:test";
import * as T from "three";
import { model, closeModel } from "../vehicle-model.js";
import { aperture } from "../bus-door-motion.js";
import { carriageBounds } from "../carriage-view.js";
import { indexVehicle } from "../fleet-buffers.js";

test("door actuator is continuous under reversals and never invents an opening", () => {
  const states = new WeakMap();
  const v = { doors: null, speed: 0 };
  assert.equal(aperture(states, v, 5), 0);
  v.doors = 0;
  aperture(states, v, 5.1);
  v.doors = 1;
  const partial = aperture(states, v, 5.4);
  assert(partial > 0 && partial < 1);
  v.doors = 0;
  assert(aperture(states, v, 5.5) < partial);
  v.doors = 1;
  assert.equal(aperture(states, v, 7), 1);
  v.speed = 12;
  assert.equal(aperture(states, v, 9), 0);
  assert.equal(aperture(states, { doors: 1, speed: null }, 10), 0);
  assert.equal(aperture(states, { doors: undefined, speed: 0 }, 10), 0);
});

test("both doorways clear the sill, paint, glazing, leaves and centre post", () => {
  const step = 12.34 / 9;
  const [body, glass] = closeModel("bus");
  const shell = model("bus", true);
  for (const geo of [body, glass, shell]) {
    const { position, coat } = geo.attributes;
    for (const attr of Object.values(geo.attributes))
      assert(attr.array.every(Number.isFinite));
    const mesh = new T.Mesh(
      geo,
      new T.MeshBasicMaterial({ side: T.DoubleSide }),
    );
    const hits = (y, z) =>
      new T.Raycaster(
        new T.Vector3(-3, y, z),
        new T.Vector3(1, 0, 0),
      ).intersectObject(mesh);
    for (const a of [-4 * step, step]) {
      for (const d of [-0.32, 0.32]) {
        const first = hits(geo === glass ? 1.86 : 0.85, a + d)[0];
        assert(first.point.x < -1.275);
        assert.equal(Math.floor(coat.getW(first.face.a) / 64), d < 0 ? 2 : 1);
      }
    }
    for (let i = 0; i < position.count; i++) {
      const code = coat.getW(i);
      if (code < 64) continue;
      position.setX(i, position.getX(i) - (code >= 128 ? 0.235 : 0.105));
      position.setZ(i, position.getZ(i) + (code >= 128 ? 1.408 : 0.741));
    }
    for (const a of [-4 * step, step])
      for (const offset of [-0.4, -0.23, 0, 0.32, 0.4])
        for (const h of [
          0.65, 0.7, 0.85, 1.1, 1.26, 1.33, 1.5, 1.8, 2, 2.25, 2.4,
        ]) {
          const first = hits(h, a + offset)[0];
          if (geo === shell)
            assert(first && first.point.x > -1.11 && first.point.x < -0.96);
          else assert(!first || first.point.x > -0.25);
        }
  }
});

test("cabin multi-draw bounds include both leaf paths", () => {
  const g = indexVehicle(closeModel("bus")[0]);
  const { position, coat } = g.attributes;
  const idx = g.index.array;
  const boxes = carriageBounds(position, idx, coat);
  let n = 0;
  for (let j = 0; j < idx.length; j++) {
    const i = idx[j],
      tag = coat.getW(i);
    if (tag < 64) continue;
    const k = Math.floor(j / 384) * 6;
    assert(boxes[k] <= position.getX(i) - (tag >= 128 ? 0.235 : 0.105));
    assert(boxes[k + 5] >= position.getZ(i) + (tag >= 128 ? 1.408 : 0.741));
    n++;
  }
  assert(n > 0);
});
