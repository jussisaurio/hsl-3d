// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { createRegionalMap } from "../application/regional-map.js";
import { regionalStart } from "../domain/projection.js";

function fixture(load, touch = false) {
  const view = { range: regionalStart * 2, idle: false, now: 0, errors: [] };
  const atlas = createRegionalMap({
    load,
    touch,
    idle: () => view.idle,
    calm: () => !view.dragging,
    distance: () => view.range,
    target: () => view.target ?? view.range,
    clock: () => view.now,
    report: (error) => view.errors.push(error),
  });
  const pose = [10, 20, 0.5, 800, 400];
  view.update = () => atlas.update(...pose, view.idle);
  view.draw = () => atlas.draw(...pose);
  view.warm = atlas.warm;
  return view;
}

test("single loading attempt across frames, bounded retry after failure, sticky regional boundary", async () => {
  let attempts = 0;
  const paints = [];
  const map = Object.assign((...args) => paints.push(args), { resume() {} });
  const view = fixture(async () => {
    if (++attempts === 1) throw Error("offline");
    return () => map;
  });
  assert.equal(view.update(), false);
  assert.equal(view.update(), false);
  await view.warm();
  assert.equal(view.errors.length, 1);
  view.now = 1999;
  assert.equal(view.update(), false);
  await view.warm();
  assert.equal(attempts, 1);
  view.now++;
  await view.warm();
  assert.equal(attempts, 2);
  assert.equal(view.update(), true);
  view.draw();
  view.range = regionalStart + 1;
  assert.equal(view.update(), true);
  view.range = regionalStart - 1;
  assert.equal(view.update(), false);
  view.draw();
  view.range = regionalStart + 1;
  assert.equal(view.update(), false);
  assert.deepEqual(paints, [[10, 20, regionalStart * 2, 0.5, 800, 400, true]]);
});

test("a ride starting during import defers mounting until idle", async () => {
  const ready = Promise.withResolvers();
  let mounts = 0,
    resumes = 0;
  const paints = [];
  const view = fixture(() => ready.promise);
  const loaded = view.warm();
  view.range = 5;
  ready.resolve(() => {
    mounts++;
    return Object.assign((...args) => paints.push(args), {
      resume() {
        resumes++;
      },
    });
  });
  await loaded;
  assert.equal(view.update(), false);
  assert.equal(mounts, 0);
  view.range = 1500;
  view.idle = true;
  assert.equal(view.update(), false);
  assert.equal(mounts, 1);
  assert.equal(resumes, 1);
  assert.deepEqual(paints, [[10, 20, regionalStart, 0.5, 800, 400, false]]);
});

test("failed hidden paint removes its context before another mount", async () => {
  let disposed = 0;
  const view = fixture(
    () => () =>
      Object.assign(
        () => {
          throw Error("paint");
        },
        {
          dispose() {
            disposed++;
          },
        },
      ),
  );
  view.range = 1500;
  view.idle = true;
  await view.warm(true);
  view.update();
  assert.equal(view.errors.length, 0);
  await view.warm(false);
  assert.equal(view.update(), false);
  assert.equal(view.errors.length, 1);
  assert.equal(disposed, 1);
});

test("a phone has no flat map until somebody zooms out to where it is shown", async () => {
  let loads = 0, mounts = 0;
  const view = fixture(async () => {
    loads++;
    return () => { mounts++; return Object.assign(() => {}, { resume() {} }); };
  }, true);
  view.idle = true;
  // The opening comes down from here.
  view.range = 2300;
  view.target = 0;
  view.update();
  await view.warm();
  assert.equal(loads, 0);
  // Loaded on the way out, but the visitor is back home before it is there.
  view.target = view.range = regionalStart - 1;
  view.update();
  await view.warm();
  assert.equal(loads, 0, "high above the city is still the city");
  view.target = regionalStart;
  view.update();
  await view.warm();
  view.target = view.range = 1370;
  view.update();
  assert.deepEqual([loads, mounts], [1, 0]);
  view.target = view.range = regionalStart * 2;
  assert.equal(view.update(), true, "shown in the picture that builds it");
  assert.deepEqual([loads, mounts], [1, 1]);
});

test("the flat map starts and is built between two gestures, but does not wait for ever", async () => {
  let loads = 0, mounts = 0;
  const load = async () => { loads++; return () => { mounts++; return Object.assign(() => {}, { resume() {} }); }; };
  const view = fixture(load, true);
  view.dragging = true;
  view.update();
  assert.equal(loads, 0);
  view.dragging = false;
  view.update();
  await view.warm();
  view.dragging = true;
  view.now = 100;
  view.update();
  assert.deepEqual([loads, mounts], [1, 0]);
  view.dragging = false;
  assert.equal(view.update(), true);
  assert.deepEqual([loads, mounts], [1, 1]);
  // Somebody who never lets go.
  const held = fixture(load, true);
  held.dragging = true;
  held.update();
  held.now = 1600;
  held.update();
  await held.warm();
  assert.equal(held.update(), true);
  assert.deepEqual([loads, mounts], [2, 2]);
});

test("a speculative map aims once per approach and a direct jump uses the actual camera", async () => {
  const calls = [];
  let at;
  const view = fixture(async needed => (x, z) => {
    at = [x, z];
    return Object.assign((...pose) => calls.push([needed(), ...pose]), { resume() {} });
  });
  view.idle = true;
  view.range = 1370;
  await view.warm();
  assert.equal(view.update(), false);
  assert.deepEqual(at, [10, 20]);
  assert.equal(calls[0][0], false);
  view.target = 30000;
  view.dragging = true;
  view.update();
  view.update();
  assert.deepEqual(calls.slice(1), [[true, 10, 20, regionalStart, 0.5, 800, 400, false]]);
  view.target = 1370;
  view.update();
  view.range = 2800;
  view.update();
  assert.equal(calls.length, 3);
  view.range = 1370;
  view.update();
  view.range = view.target = 30000;
  assert.equal(view.update(), true);
  view.draw();
  assert.deepEqual(calls.slice(3), [[true, 10, 20, 30000, 0.5, 800, 400, true]]);
});
