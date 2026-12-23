import test from "node:test";
import assert from "node:assert/strict";
import { installQuiet } from "../presentation/quiet.js";

function mockPage() {
  const names = new Set(), listeners = {};
  return {
    names, listeners, busy: null,
    body: { classList: { add: (n) => names.add(n), remove: (n) => names.delete(n) } },
    querySelector() { return this.busy; },
    addEventListener: (type, fn) => (listeners[type] = fn),
  };
}

test("controls rest only aboard, return on any input and stay while in use", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const page = mockPage();
  let aboard = true;
  const stir = installQuiet(page, () => aboard);
  t.mock.timers.tick(4000);
  assert(page.names.has("quiet"));
  for (const type of ["pointermove", "pointerdown", "wheel", "keydown", "focusin"]) {
    page.listeners[type]();
    assert(!page.names.has("quiet"));
    t.mock.timers.tick(4000);
    assert(page.names.has("quiet"));
  }
  page.busy = {};
  stir();
  t.mock.timers.tick(9000);
  assert(!page.names.has("quiet"));
  page.busy = null;
  t.mock.timers.tick(4000);
  assert(page.names.has("quiet"));
  aboard = false;
  stir();
  t.mock.timers.tick(9000);
  assert(!page.names.has("quiet"));
});
