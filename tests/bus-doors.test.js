// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { test } from "node:test";
import * as T from "three";
import { closeModel } from "../cabin-model.js";
import { model } from "../vehicle-model.js";
import { coachDefines } from "../presentation/coach-shader.js";
import { finishStride, leafMotion } from "../domain/coach-doors.js";
import { aperture } from "../simulation/bus-door-motion.js";
import { coaches, compileCoach } from "../domain/coach.js";
import { carriageBounds, hingeRadius } from "../carriage-view.js";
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
  const layout = coaches[mode];
  const bays = layout.cars.flatMap((car) => car.bays.filter((bay) => bay.door));
  test(
    mode + " doorways clear the sill, paint, glazing, leaves and centre post",
    () => {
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
        for (const { z: a, cab } of bays) {
          for (const d of [-0.32, 0.32]) {
            const first = hits(geo === glass ? 1.86 : 0.85, a + d)[0];
            assert(first.point.x < -layout.entrance.flank);
            assert.equal(
              Math.floor(coat.getW(first.face.a) / finishStride),
              (layout.design.doorStyle === "split" && !cab ? 2 : 0) +
                (d < 0 ? 2 : 1),
            );
          }
        }
        for (let i = 0; i < position.count; i++) {
          const leaf = leafMotion(coat.getW(i), layout);
          if (!leaf) continue;
          position.setX(i, position.getX(i) - leaf.unplug);
          position.setZ(i, position.getZ(i) + leaf.travel);
        }
        for (const { z: a, cab } of bays)
          for (const offset of [-0.4, -0.23, 0, 0.32, 0.4])
            for (const h of [
              0.65, 0.7, 0.85, 1.1, 1.26, 1.33, 1.5, 1.8, 2, 2.25, 2.4,
            ]) {
              const first = hits(h, a + offset)[0];
              if (geo === shell)
                assert(
                  first &&
                    first.point.x > layout.entrance.shellCut &&
                    first.point.x < layout.entrance.shellCut + 0.15,
                );
              else
                assert(
                  !first || first.point.x > (tram && cab ? -0.631 : -0.25),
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
      const motion = leafMotion(tag, layout);
      if (!motion) continue;
      const k = Math.floor(j / 384) * 6;
      for (const f of [0, 1]) {
        const x = position.getX(i) - motion.unplug * f;
        const z = position.getZ(i) + motion.travel * f;
        assert(boxes[k] <= x && boxes[k + 3] >= x);
        assert(boxes[k + 2] <= z && boxes[k + 5] >= z);
      }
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

test("wider doorways clear both panels with stacked or split leaves on a rigid bus", () => {
  for (const doorStyle of ["stack", "split"]) {
    const layout = compileCoach({
      ...coaches.bus.design,
      doorStyle,
      length: 16.8,
    });
    const defines = coachDefines(layout);
    assert.equal("SPLIT_FRONT" in defines, doorStyle === "split");
    assert.equal("ARTICULATED" in defines, false);
    const { body, glass } = closeModel("bus", layout);
    for (const geo of [body, glass]) {
      const { position, coat } = geo.attributes;
      let moving = 0;
      for (let i = 0; i < position.count; i++) {
        const motion = leafMotion(coat.getW(i), layout);
        if (!motion) continue;
        const z = position.getZ(i);
        const bay = layout.doors.find(
          (d) => Math.abs(z - d) < layout.pitch / 2,
        );
        assert.ok(Number.isFinite(bay));
        const parked = z + motion.travel - bay;
        assert.ok(
          Math.abs(parked) >= layout.entrance.halfOpening - 1e-5,
          JSON.stringify({
            doorStyle,
            z,
            parked,
            gap: layout.entrance.halfOpening,
          }),
        );
        moving++;
      }
      assert.ok(moving);
    }
  }
});

test("long articulated cabins bound open leaves all the way around each pivot", () => {
  const layout = compileCoach({ ...coaches.tram.design, length: 34 });
  const defines = coachDefines(layout);
  assert.ok(Math.abs(+defines.HINGE_PIVOT - layout.segment / 2) < 1e-6);
  assert.equal(+defines.BODY_LENGTH, layout.length);
  const g = indexVehicle(closeModel("tram", layout).body);
  const { position, coat } = g.attributes;
  const boxes = carriageBounds(position, g.index.array, coat, layout);
  const radius = hingeRadius(boxes, layout.rail);
  let required = 0;
  for (let i = 0; i < position.count; i++) {
    const motion = leafMotion(coat.getW(i), layout);
    const x = position.getX(i) - (motion?.unplug ?? 0);
    const z = position.getZ(i) + (motion?.travel ?? 0);
    required = Math.max(
      required,
      Math.hypot(x, Math.abs(z) - layout.segment / 2),
    );
  }
  assert.ok(required > 10.1);
  assert.ok(radius >= required && radius < required + 1);
});

test("only installed door tracks are compiled into the shader", () => {
  for (const doors of [[0], [5], [0, 5]]) {
    const layout = compileCoach({
      ...coaches.bus.design,
      doorStyle: "split",
      sections: [{ doors, axleInset: 2.54 }],
    });
    const defines = coachDefines(layout);
    for (const side of ["FRONT", "REAR"]) {
      assert.equal("STACK_" + side in defines, doors.includes(0));
      assert.equal("SPLIT_" + side in defines, doors.includes(5));
    }
    for (const bay of layout.cars[0].bays) {
      if (!bay.door) assert.equal(bay.leaves, null);
      else {
        const [front, rear] = bay.leaves;
        assert(front.post && !rear.post);
        assert(front.centre < bay.z && rear.centre > bay.z);
        assert.equal(leafMotion(front.tag, layout).travel > 0, bay.cab);
        assert(leafMotion(rear.tag, layout).travel > 0);
      }
    }
  }
});
