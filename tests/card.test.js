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
  const device = {
    lost: new Promise((done) => { lose = (reason = "unknown") => done({ reason, message: "" }); }),
    createTexture(wish) { if (wish) throw wish; return "a texture"; },
  };
  whenLost({ canvas, page, device, ours, startOver: (looked) => seen.push(looked ? "starts over" : "starts over, nobody looked") });
  return { seen, page, lose, device };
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
  assert.deepEqual(seen, ["lost", "starts over, nobody looked"]);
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

test("Calls that throw because the card is gone count as its end, a wrong wish does not", async () => {
  const { seen, device } = city();
  assert.equal(device.createTexture(), "a texture");
  assert.throws(() => device.createTexture(new TypeError("Unsupported texture format")), TypeError);
  await settle();
  assert.deepEqual(seen, []);
  for (let i = 0; i < 3; i++) assert.throws(() => device.createTexture(new DOMException("Unable to create texture.", "InvalidStateError")));
  await settle();
  assert.deepEqual(seen, ["lost", "starts over"]);
});

function visits(phone = true) {
  const clock = { time: 1e12 }, shelf = () => {
    const held = new Map();
    return { getItem: (key) => held.get(key) ?? null, setItem: (key, text) => held.set(key, String(text)), removeItem: (key) => held.delete(key) };
  };
  const store = shelf(), long = shelf();
  return { clock, load: (tab = store) => placeKept({ store: tab, long, phone, now: () => clock.time }), shelf };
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

test("A card that goes after half a minute each time does not load the page for ever", () => {
  const { clock, load } = visits(), seen = [];
  for (let i = 0; i < 5; i++) {
    const page = load();
    clock.time += 32000;
    seen.push([page.again, page.less, page.leave(view)]);
    if (!seen.at(-1)[2]) break;
  }
  assert.deepEqual(seen, [[0, false, true], [1, true, true], [2, true, false]]);
});

test("Lost before the city stood, the place is still known", () => {
  const { clock, load } = visits();
  load().leave(view);
  clock.time += 3000;
  load().leave(undefined);
  assert.deepEqual(load().view, view);
});

test("In the background it means nothing, and a good while begins the count anew", () => {
  const { clock, load } = visits();
  for (let i = 0; i < 6; i++) {
    const page = load();
    clock.time += 30000;
    assert(page.leave(view, false));
    assert.equal(page.less, false);
  }
  for (let i = 0; i < 6; i++) {
    const page = load();
    clock.time += 400000;
    assert(page.leave(view));
  }
});

test("A phone keeps the smaller city for a day, a computer never gets it", () => {
  const { clock, load, shelf } = visits();
  load().leave(view);
  clock.time += 3600000;
  assert.equal(load(shelf()).less, true, "in another tab, an hour later");
  clock.time += 86400000;
  assert.equal(load(shelf()).less, false);
  const computer = visits(false);
  computer.load().leave(view);
  assert.equal(computer.load().less, false);
});
