import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { idleStandIn } from "../idle-time.js";

function clock() {
  let time = 0, last = 0;
  const timers = new Map();
  const host = {
    setTimeout(run, ms) { timers.set(++last, { run, at: time + ms }); return last; },
    clearTimeout(id) { timers.delete(id); },
  };
  return {
    host, now: () => time,
    // Everything due runs `busy` ms late.
    pass(ms, busy = 0) {
      time += ms + busy;
      for (const [id, { run, at }] of [...timers]) if (at <= time) { timers.delete(id); run(); }
    },
    get left() { return timers.size; },
  };
}

test("a browser without idle time runs the work as soon as the page is not busy", () => {
  const c = clock(), { requestIdleCallback } = idleStandIn(c.host, c.now), seen = [];
  requestIdleCallback((deadline) => seen.push(deadline.timeRemaining() > 2, deadline.didTimeout));
  c.pass(16, 40);
  assert.deepEqual(seen, []);
  c.pass(16);
  assert.deepEqual(seen, [true, false]);
  assert.equal(c.left, 0);
});

test("a page that is always busy still gets it done in the end", () => {
  const c = clock(), { requestIdleCallback } = idleStandIn(c.host, c.now);
  let timedOut;
  requestIdleCallback((deadline) => { timedOut = deadline.didTimeout; }, { timeout: 100 });
  for (let i = 0; i < 3; i++) c.pass(16, 30);
  assert.equal(timedOut, true);
});

test("work called off never runs, also after waiting once more", () => {
  const c = clock(), { requestIdleCallback, cancelIdleCallback } = idleStandIn(c.host, c.now);
  const ticket = requestIdleCallback(() => assert.fail("ran"));
  c.pass(16, 40);
  cancelIdleCallback(ticket);
  c.pass(16);
  assert.equal(c.left, 0);
});

test("the stand-in is the first thing main.js loads", () => {
  assert.match(readFileSync("main.js", "utf8"), /^import "\.\/idle-time\.js";\n/);
});
