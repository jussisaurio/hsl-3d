import test from "node:test";
import assert from "node:assert/strict";

const adapter = (features = []) => ({ features: new Set(features), requestDevice: async (wish) => ({ wish }) });
globalThis.hslCard = Promise.resolve(Object.assign(adapter(["timestamp-query"]), { early: true }));
const { NoWebGPU, keepCard, openCard, placeKept } = await import("../gpu/card.js");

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

function city(answers) {
  const seen = [], canvas = new EventTarget(), page = Object.assign(new EventTarget(), { hidden: false });
  for (const name of ["webglcontextlost", "webglcontextrestored"]) canvas.addEventListener(name, () => seen.push(name.slice(12)));
  const device = (name) => { const one = { name }; one.lost = new Promise((done) => { one.lose = (reason = "unknown") => done({ reason, message: "" }); }); return one; };
  const world = { time: 0, seen, page, device, first: device("first") };
  world.kept = keepCard({
    canvas, page, device: world.first, context: { adopt: (next) => { world.now = next; seen.push(next.name); } },
    again: async () => { const answer = answers.shift(); if (!answer) throw Error("no card"); return { device: world.next = device(answer) }; },
    giveUp: () => seen.push("gave up"), now: () => world.time, sleep: async (ms) => { world.time += ms; },
  });
  return world;
}
const settle = () => new Promise((done) => setTimeout(done, 5));

test("A lost card comes back, the new device before the word that all is well", async () => {
  const world = city([null, "second"]);
  world.first.lose();
  await settle();
  assert.deepEqual(world.seen, ["lost", "second", "restored"]);
});

test("In the background the page waits until it is seen again", async () => {
  const world = city(["second"]);
  world.page.hidden = true;
  world.first.lose();
  await settle();
  assert.deepEqual(world.seen, ["lost"]);
  world.page.hidden = false;
  world.page.dispatchEvent(new Event("visibilitychange"));
  await settle();
  assert.deepEqual(world.seen, ["lost", "second", "restored"]);
});

test("Lost again at once, or no card for a while: the page starts over", async () => {
  const twice = city(["second", "third"]);
  twice.first.lose();
  await settle();
  twice.next.lose();
  await settle();
  assert.deepEqual(twice.seen, ["lost", "second", "restored", "lost", "gave up"]);
  const later = city(["second", "third"]);
  later.first.lose();
  await settle();
  later.time += 60000;
  later.next.lose();
  await settle();
  assert.deepEqual(later.seen.slice(-3), ["lost", "third", "restored"]);
  const never = city([]);
  never.first.lose();
  await settle();
  assert.deepEqual(never.seen, ["lost", "gave up"]);
});

test("A device we destroy ourselves is not missed", async () => {
  const world = city(["second"]);
  world.first.lose("destroyed");
  await settle();
  assert.deepEqual(world.seen, []);
});

test("When the canvases are gone as well, the page starts over instead of showing blank signs", async () => {
  const seen = [], canvas = new EventTarget(), page = Object.assign(new EventTarget(), { hidden: false });
  let lose;
  const device = { lost: new Promise((done) => { lose = () => done({ reason: "unknown", message: "" }); }) };
  keepCard({ canvas, page, device, context: { adopt: () => seen.push("adopted") }, again: async () => ({ device: {} }), intact: () => false, giveUp: () => seen.push("gave up"), sleep: async () => {} });
  lose();
  await settle();
  assert.deepEqual(seen, ["gave up"]);
});

test("The page comes back to its place, twice at most, and forgets it after two minutes", () => {
  const held = new Map(), store = { getItem: (key) => held.get(key) ?? null, setItem: (key, text) => held.set(key, text), removeItem: (key) => held.delete(key) };
  let time = 0;
  const load = () => placeKept({ store, now: () => time }), view = { x: 5, z: 7 };
  assert.equal(load().view, undefined);
  assert(load().leave(view));
  const second = load();
  assert.deepEqual(second.view, view);
  assert.equal(load().view, undefined, "an ordinary reload afterwards starts at home");
  time += 20000;
  assert(second.leave(view));
  assert(!load().leave(view), "a third time in a row does not help");
  assert(load().leave(view));
  time += 200000;
  assert.equal(load().view, undefined);
});
