import assert from "node:assert/strict";
import { test } from "node:test";
import * as T from "three";
import { closeModel } from "../cabin-model.js";
import { model } from "../vehicle-model.js";
import { finishStride } from "../coach-doors.js";
import { aperture } from "../simulation/bus-door-motion.js";
import { coaches, compileCoach } from "../domain/coach.js";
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

for (const mode of ["bus", "tram"]) {
  const tram = mode === "tram";
  const split = (z) => tram && z > -11.9;
  test(
    mode + " doorways clear the sill, paint, glazing, leaves and centre post",
    () => {
      const step = 12.34 / 9;
      const pitch = (28 / 3 - 0.92) / 6;
      const centres = tram
        ? [
            -28 / 3 - 2.5 * pitch,
            -28 / 3 + 0.5 * pitch,
            -1.5 * pitch,
            1.5 * pitch,
            28 / 3 - 0.5 * pitch,
          ]
        : [-4 * step, step];
      const { body, glass } = closeModel(mode);
      const shell = model(mode, true);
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
        for (const a of centres) {
          for (const d of [-0.32, 0.32]) {
            const first = hits(geo === glass ? 1.86 : 0.85, a + d)[0];
            assert(first.point.x < (tram ? -1.2 : -1.275));
            assert.equal(
              Math.floor(coat.getW(first.face.a) / 64),
              (split(a) ? 2 : 0) + (d < 0 ? 2 : 1),
            );
          }
        }
        for (let i = 0; i < position.count; i++) {
          const code = coat.getW(i);
          if (code < 64) continue;
          if (split(position.getZ(i))) {
            assert(code >= 192);
            position.setX(i, position.getX(i) - 0.145);
            position.setZ(i, position.getZ(i) + (code >= 256 ? -0.696 : 0.696));
            continue;
          }
          assert(code < 192);
          position.setX(i, position.getX(i) - (code >= 128 ? 0.235 : 0.105));
          position.setZ(i, position.getZ(i) + (code >= 128 ? 1.408 : 0.741));
        }
        for (const a of centres)
          for (const offset of [-0.4, -0.23, 0, 0.32, 0.4])
            for (const h of [
              0.65, 0.7, 0.85, 1.1, 1.26, 1.33, 1.5, 1.8, 2, 2.25, 2.4,
            ]) {
              const first = hits(h, a + offset)[0];
              if (geo === shell)
                assert(first && first.point.x > -1.11 && first.point.x < -0.96);
              else
                assert(
                  !first || first.point.x > (tram && a < -12 ? -0.631 : -0.25),
                  JSON.stringify({ mode, a, h, offset, x: first?.point.x }),
                );
            }
      }
    },
  );

  test(mode + " cabin multi-draw bounds include both leaf paths", () => {
    const g = indexVehicle(closeModel(mode).body);
    const { position, coat } = g.attributes;
    const idx = g.index.array;
    const boxes = carriageBounds(position, idx, coat, coaches[mode]);
    let n = 0;
    for (let j = 0; j < idx.length; j++) {
      const i = idx[j],
        tag = coat.getW(i);
      if (tag < 64) continue;
      const k = Math.floor(j / 384) * 6;
      if (split(position.getZ(i))) {
        assert(boxes[k] <= position.getX(i) - 0.145);
        const z = position.getZ(i) + (tag >= 256 ? -0.696 : 0.696);
        assert(boxes[k + 2] <= z && boxes[k + 5] >= z);
        n++;
        continue;
      }
      assert(boxes[k] <= position.getX(i) - (tag >= 128 ? 0.235 : 0.105));
      assert(boxes[k + 5] >= position.getZ(i) + (tag >= 128 ? 1.408 : 0.741));
      n++;
    }
    assert(n > 0);
  });
}

test("an altered entrance moves the cabin floor, sill and shell opening together", () => {
  for (const floor of [0.605, 0.695]) {
    const layout = compileCoach({ ...coaches.bus.design, width: 2.85, floor });
    const { body } = closeModel("bus", layout);
    const mesh = new T.Mesh(
      body,
      new T.MeshBasicMaterial({ side: T.DoubleSide }),
    );
    for (const z of layout.doors) {
      for (const x of [-0.75, -layout.width / 2 - 0.03]) {
        const ray = new T.Raycaster(
          new T.Vector3(x, 1, z),
          new T.Vector3(0, -1, 0),
        );
        const hit = ray.intersectObject(mesh)[0];
        assert.ok(hit && Math.abs(hit.point.y - floor) < 0.002, hit?.point.y);
      }
      const ray = new T.Raycaster(
        new T.Vector3(-2, floor + 0.01, z),
        new T.Vector3(1, 0, 0),
        0,
        1.1,
      );
      const fixed = ray
        .intersectObject(mesh)
        .filter((hit) => body.attributes.coat.getW(hit.face.a) < finishStride);
      assert.equal(fixed.length, 0);
    }
  }
});
