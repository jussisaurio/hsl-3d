import assert from "node:assert/strict";
import { scheduleOverview } from "../overview-schedule.js";

const queue = [];
const saved = globalThis.requestIdleCallback;
try {
  globalThis.requestIdleCallback = (fn) => queue.push(fn);
  let visible = false,
    idle = true,
    foreground = 0,
    background = 0;
  const map = {
    triggerRepaint() {
      foreground++;
    },
    redraw() {
      background++;
    },
  };
  const resume = scheduleOverview(
    map,
    () => visible,
    () => idle,
  );
  for (let i = 0; i < 10; i++) map.triggerRepaint();
  assert.equal(queue.length, 1);
  // A ride superseded an idle draw. Keep the pending invalidation.
  idle = false;
  queue.shift()();
  resume();
  assert.deepEqual([foreground, background, queue.length], [0, 0, 0]);
  idle = true;
  resume();
  queue.shift()();
  resume();
  assert.deepEqual([foreground, background, queue.length], [0, 1, 0]);

  // A zoom crosses the boundary before the idle callback. The queued
  // callback cannot draw the same change a second time after returning.
  map.triggerRepaint();
  visible = true;
  resume();
  visible = false;
  queue.shift()();
  assert.deepEqual([foreground, background], [1, 1]);
  delete globalThis.requestIdleCallback;
  map.triggerRepaint();
  visible = true;
  resume();
  map.triggerRepaint();
  assert.deepEqual([foreground, background], [3, 1]);
} finally {
  if (saved) globalThis.requestIdleCallback = saved;
  else delete globalThis.requestIdleCallback;
}
