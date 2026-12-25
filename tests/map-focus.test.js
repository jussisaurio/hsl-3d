// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { createMapFocus } from "../application/map-focus.js";
import * as path from "../simulation/flyover.js";
const { flyover } = path;

function fixture() {
  const events = [];
  const focus = createMapFocus((mode) => events.push(mode), path);
  function ship(x) {
    const track = { x, z: 12, speed: 5 };
    let close,
      alive = true,
      disposed = 0;
    focus.follow({
      x,
      z: 12,
      height: 4,
      mount(release) {
        close = release;
        return {
          track,
          minRange: 25,
          update: () => alive,
          dispose() {
            disposed++;
          },
        };
      },
    });
    return {
      track,
      close,
      lose() {
        alive = false;
      },
      get disposed() {
        return disposed;
      },
    };
  }
  return { focus, events, ship };
}

test("a stopped or lost ship releases the camera target and only its own controls", () => {
  const { focus, ship } = fixture();
  const old = ship(20),
    current = ship(50);
  old.close();
  assert.equal(old.disposed, 1);
  assert(focus.tracking);
  current.track.x++;
  assert.equal(focus.sampleShip(0, false).minRange, 25);
  assert.deepEqual(focus.subject, { x: 51, z: 12, height: 4 });
  current.lose();
  assert.equal(focus.sampleShip(100, false), undefined);
  assert(!focus.subject && !focus.tracking);
  current.close();
  assert.equal(current.disposed, 1);
  const next = ship(75);
  next.close();
  assert(!focus.subject && !focus.tracking);
  assert.equal(next.disposed, 1);
});

test("regional exit and moving away from a fixed target restore free map focus", () => {
  const { focus, ship } = fixture();
  const current = ship(20);
  focus.sampleShip(0, true);
  assert.equal(current.disposed, 1);
  focus.place(10, -5, 6);
  focus.moved(15, -6);
  assert.equal(focus.subject.height, 6);
  focus.moved(100, -6);
  assert(!focus.subject);
});

test("a tour takes the camera from the ship, waits for scenery and resumes without advancing through pause", () => {
  const { focus, events, ship } = fixture();
  const current = ship(20);
  focus.play();
  assert(!focus.subject && !focus.tracking && focus.playing);
  assert.equal(current.disposed, 1);
  const shot = (now, ready = false, hidden = false) =>
    focus.sampleTour(now, ready, hidden, 1000, 600);
  assert.deepEqual(shot(0), flyover(0));
  assert.deepEqual(shot(3000), flyover(0));
  const moving = shot(3210);
  assert.notDeepEqual(moving, flyover(0));
  focus.pause();
  assert(!focus.playing && focus.paused);
  assert.equal(shot(3300), undefined);
  focus.play();
  assert.deepEqual(shot(3360), moving);
  assert.deepEqual(shot(3400, true, true), moving);
  assert.notDeepEqual(shot(3416, true), moving);
  focus.place(0, 0, 5);
  assert.equal(shot(3450), undefined);
  assert.deepEqual(events, ["playing", "paused", "playing", "idle"]);
});

test("manual cancellation forgets the paused position and resets the opening wait", () => {
  const { focus } = fixture();
  focus.play();
  focus.sampleTour(0, true, false, 800, 600);
  focus.sampleTour(20, true, false, 800, 600);
  focus.pause();
  focus.interrupt();
  focus.play();
  const shot = focus.sampleTour(5000, false, false, 390, 844);
  assert.equal(shot.distance, flyover(0).distance * ((0.85 * 844) / 390));
  assert.deepEqual(focus.sampleTour(5300, false, false, 390, 844), shot);
});
