// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { createDialog } from "../presentation/dialog.js";

function fixture(t) {
  const panel = {
    showModal() {
      this.open = true;
    },
    close() {
      this.open = false;
    },
    remove() {
      this.connected = false;
    },
  };
  const button = {};
  const stats = { disposed: 0 };
  const document = {
    body: {
      append(node) {
        node.connected = true;
      },
    },
  };
  const original = globalThis.document;
  globalThis.document = document;
  t.after(() => {
    if (original) globalThis.document = original;
    else delete globalThis.document;
  });
  const dialog = createDialog(panel, {
    closeButton: button,
    backdrop: true,
    dispose: () => stats.disposed++,
  });
  return { panel, button, stats, dialog };
}

test("a queued close cannot dispose a resumed journey", (t) => {
  const { panel, button, stats, dialog } = fixture(t);
  dialog.open();
  button.onclick();
  assert.equal(stats.disposed, 1);
  assert(!panel.connected);
  dialog.open();
  panel.onclose();
  assert(panel.connected && panel.open);
  panel.onclick({ target: button });
  assert(panel.open);
  panel.onclick({ target: panel });
  panel.onclose();
  assert.equal(stats.disposed, 2);
});

test("native close and failed mounting both release exactly once", (t) => {
  const { panel, stats, dialog } = fixture(t);
  dialog.open();
  panel.close();
  panel.onclose();
  panel.onclose();
  assert.equal(stats.disposed, 1);
  panel.showModal = () => {
    throw Error("cannot show");
  };
  assert.throws(() => dialog.open(), /cannot show/);
  assert(!panel.connected);
  assert.equal(stats.disposed, 2);
});

test("a parent dismisses its own dialog, never a later occupant", (t) => {
  const { panel, stats, dialog } = fixture(t);
  const old = new AbortController();
  dialog.open(null, old.signal);
  dialog.close();
  const current = new AbortController();
  dialog.open(null, current.signal);
  old.abort();
  assert(panel.open);
  current.abort();
  assert(!panel.open);
  panel.onclose();
  assert.equal(stats.disposed, 2);
  assert.throws(() => dialog.open(null, old.signal), { name: "AbortError" });
  assert(!panel.connected);
});
