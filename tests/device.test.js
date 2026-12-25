import test from "node:test";
import assert from "node:assert/strict";

// The module asks the browser once, so every device needs a copy of its own.
async function device(name, { touch, memory }) {
  globalThis.matchMedia = () => ({ matches: touch });
  Object.defineProperty(globalThis, "navigator", { value: { hardwareConcurrency: 8, deviceMemory: memory }, configurable: true });
  return import("../device.js?" + name);
}

test("phones draw smooth edges, unless they say that they are small", async () => {
  const phone = await device("phone", { touch: true });
  assert(phone.compactDevice() && phone.smoothTouch, "Safari does not tell its memory");
  assert((await device("large", { touch: true, memory: 8 })).smoothTouch);
  const small = await device("small", { touch: true, memory: 2 });
  assert(small.compactDevice() && !small.smoothTouch);
});

test("a laptop with weak graphics gets nothing meant for phones", async () => {
  const laptop = await device("laptop", { touch: false, memory: 8 });
  assert(!laptop.compactDevice() && !laptop.smoothTouch);
  laptop.checkGraphics({ getExtension: () => ({}), getParameter: () => "Intel(R) UHD Graphics 620" });
  assert(laptop.compactDevice() && !laptop.smoothTouch);
});
