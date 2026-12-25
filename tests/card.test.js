import test from "node:test";
import assert from "node:assert/strict";

const adapter = (features = []) => ({ features: new Set(features), requestDevice: async (wish) => ({ wish }) });
globalThis.hslCard = Promise.resolve(Object.assign(adapter(["timestamp-query"]), { early: true }));
const { NoWebGPU, openCard, placeKept, whenLost } = await import("../gpu/card.js");

test("The first device comes from the card the page asked for, the next from a new one", async () => {
  let asked = 0;
  const gpu = { requestAdapter: async () => { asked++; return adapter(); } };
  const first = await openCard({ gpu, wish: ["timestamp-query", "shader-f16"] });
  assert(first.adapter.early);
  assert.deepEqual(first.device.wish.requiredFeatures, ["timestamp-query"], "only what the card has");
  assert.equal(asked, 0);
  assert.deepEqual((await openCard({ gpu, wish: ["timestamp-query"] })).device.wish.requiredFeatures, []);
  assert.equal(asked, 1);
});

test("No browser support, no card and a refused device are one kind of error", async () => {
  const refused = { features: new Set(), requestDevice: async () => { throw Error("limit"); } };
  for (const gpu of [undefined, { requestAdapter: async () => null }, { requestAdapter: async () => refused }])
    await assert.rejects(openCard({ gpu }), NoWebGPU);
});

function city(hidden = false, ours) {
  const seen = [], canvas = new EventTarget(), page = Object.assign(new EventTarget(), { hidden });
  canvas.addEventListener("webglcontextlost", () => seen.push("lost"));
  let lose;
  const device = { lost: new Promise((done) => { lose = (reason = "unknown") => done({ reason, message: "" }); }) };
  whenLost({ canvas, page, device, ours, startOver: () => seen.push("starts over") });
  return { seen, page, lose };
}
const settle = () => new Promise((done) => setTimeout(done, 5));

test("A lost card stops the drawing, and the page starts over", async () => {
  const { seen, lose } = city();
  lose();
  await settle();
  assert.deepEqual(seen, ["lost", "starts over"]);
});

test("In the background the page waits until it is seen again", async () => {
  const { seen, page, lose } = city(true);
  lose();
  await settle();
  page.dispatchEvent(new Event("visibilitychange"));
  await settle();
  assert.deepEqual(seen, ["lost"], "still hidden");
  page.hidden = false;
  page.dispatchEvent(new Event("visibilitychange"));
  await settle();
  assert.deepEqual(seen, ["lost", "starts over"]);
});

test("A device we destroy ourselves is not missed", async () => {
  const { seen, lose } = city(false, () => true);
  lose("destroyed");
  await settle();
  assert.deepEqual(seen, []);
});

test("When Safari's graphics process dies it says \"destroyed\" too, and the page starts over", async () => {
  const { seen, lose } = city();
  lose("destroyed");
  await settle();
  assert.deepEqual(seen, ["lost", "starts over"]);
});

function visits() {
  const held = new Map(), clock = { time: 0 };
  const store = { getItem: (key) => held.get(key) ?? null, setItem: (key, text) => held.set(key, text), removeItem: (key) => held.delete(key) };
  return { clock, load: () => placeKept({ store, now: () => clock.time }) };
}
const view = { x: 5, z: 7 };

test("The page comes back to its place once, and forgets it after two minutes", () => {
  const { clock, load } = visits();
  assert.equal(load().view, undefined);
  assert(load().leave(view));
  assert.deepEqual(load().view, view);
  assert.equal(load().view, undefined, "an ordinary reload afterwards starts at home");
  assert(load().leave(view));
  clock.time += 200000;
  assert.equal(load().view, undefined);
});

test("A card that goes at once ends after two loads, one that a phone takes now and then never does", () => {
  const { clock, load } = visits();
  assert(load().leave(view));
  const second = load();
  clock.time += 3000;
  assert(second.leave(), "lost before the city stood");
  const third = load();
  assert.deepEqual(third.view, view, "the place is not forgotten for that");
  assert(!third.leave(view));
  for (let i = 0; i < 6; i++) {
    const page = load();
    clock.time += 30000;
    assert(page.leave(view));
  }
});
