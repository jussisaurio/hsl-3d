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
  laptop.checkGraphics({ vendor: "intel", architecture: "gen-9" });
  assert(laptop.compactDevice() && !laptop.smoothTouch);
});

test("WebGPU tells families of cards, and only where that is not enough the name is asked for", async () => {
  const { modestFamily, checkGraphics, compactDevice } = await device("families", { touch: false, memory: 8 });
  // As Dawn writes them, src/dawn/gpu_info.json.
  for (const architecture of ["gen-7", "gen-8", "gen-9", "gen-11", "gen-12lp", "gen-12-lp"]) assert.equal(modestFamily({ vendor: "intel", architecture }), true, architecture);
  for (const architecture of ["gen-12hp", "gen-12-hp", "xe-lpg", "xe-2-hpg"]) assert.equal(modestFamily({ vendor: "intel", architecture }), false, architecture);
  assert.equal(modestFamily({ vendor: "google", architecture: "swiftshader" }), true);
  assert.equal(modestFamily({ vendor: "apple", architecture: "metal-3" }), false);
  assert.equal(modestFamily({ vendor: "nvidia", architecture: "turing" }), false);
  for (const card of [{ vendor: "amd", architecture: "rdna-2" }, { vendor: "intel" }, {}, undefined]) assert.equal(modestFamily(card), undefined);
  let asked = 0;
  const say = (name) => () => { asked++; return name; };
  checkGraphics({ vendor: "apple", architecture: "metal-3" }, say("never"));
  assert.equal(asked, 0);
  checkGraphics({ vendor: "amd", architecture: "rdna-2" }, say("ANGLE (AMD, AMD Radeon(TM) Graphics Direct3D11)"));
  assert(compactDevice());
  checkGraphics({ vendor: "amd", architecture: "rdna-2" }, say("ANGLE (AMD, AMD Radeon RX 6800 XT Direct3D11)"));
  assert(!compactDevice());
});

test("a phone that proved slow gets the plain picture, and is measured again", async () => {
  globalThis.localStorage = { "hsl3d-pace": "0.55" };
  const phone = await device("slow", { touch: true });
  assert(!phone.smoothTouch && phone.plainTouch);
  localStorage["hsl3d-pace"] = "0.7";
  const better = await device("better", { touch: true });
  assert(better.smoothTouch && !better.plainTouch);
  delete globalThis.localStorage;
});
