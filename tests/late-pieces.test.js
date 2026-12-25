import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";
import { sendFor, tileFetch, waitAtMost } from "../early-tile.js";
import { streetTrees } from "../tree-register.js";
import { createTileScheduler } from "../infrastructure/tile-scheduler.js";
import { createTileResidency } from "../infrastructure/tile-residency.js";
import { openingStream } from "../opening-stream.js";

// A server that answers each path after so many milliseconds, or not at all.
async function slow(t, answers) {
  const asked = [], server = createServer((request, reply) => {
    asked.push(request.url);
    const { after = 0, body, status = 200 } = answers[request.url] ?? { status: 404 };
    const timer = setTimeout(() => { reply.writeHead(status); reply.end(body); }, after);
    reply.on("close", () => clearTimeout(timer));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const real = globalThis.fetch, root = `http://127.0.0.1:${server.address().port}`;
  globalThis.fetch = (path, options) => real(root + path, options);
  t.after(() => { globalThis.fetch = real; waitAtMost(Infinity); server.closeAllConnections(); server.close(); });
  return asked;
}

test("a file that comes late goes on travelling and is there for the next one who asks", async (t) => {
  const asked = await slow(t, { "/city/a-0.bin": { after: 300, body: "houses" } });
  await assert.rejects(tileFetch("/city/a-0.bin", 40), /late/);
  await assert.rejects(tileFetch("/city/a-0.bin", 40), /late/);
  await wait(400);
  assert.equal(await (await tileFetch("/city/a-0.bin", 40)).text(), "houses");
  assert.deepEqual(asked, ["/city/a-0.bin"], "it was sent once");
});

test("the rest of a late block sets out before anybody waits for it", async (t) => {
  const asked = await slow(t, { "/city/b-4.bin": { after: 100, body: "more" } });
  sendFor(["/city/b-4.bin"]);
  sendFor(["/city/b-4.bin"]);
  await wait(200);
  assert.equal(await (await tileFetch("/city/b-4.bin", 10)).text(), "more");
  assert.equal(asked.length, 1);
});

test("a file that fails is asked for again", async (t) => {
  const answers = { "/x": { status: 503 } }, asked = await slow(t, answers);
  await assert.rejects(tileFetch("/x"), /unavailable/);
  answers["/x"] = { body: "now" };
  assert.equal(await (await tileFetch("/x")).text(), "now");
  assert.equal(asked.length, 2);
});

test("trees behind a slow server are missed and then found", async (t) => {
  const answers = { "/trees/index.json": { body: JSON.stringify({ a: 1 }) }, "/trees/a.bin": { after: 250, body: Buffer.alloc(6) } };
  const asked = await slow(t, answers), lacking = [];
  waitAtMost(80);
  assert.equal(await streetTrees("a", (what) => lacking.push(what)), undefined);
  assert.deepEqual(lacking, ["trees"]);
  await wait(300);
  assert.equal((await streetTrees("a", (what) => lacking.push(what))).byteLength, 6);
  assert.equal(await streetTrees("b", (what) => lacking.push(what)), undefined, "no trees there, which is no fault");
  assert.deepEqual(lacking, ["trees"]);
  assert.equal(asked.filter((path) => path.endsWith("a.bin")).length, 1);
});

// The scheduler with the real registry of blocks. `lacks` is what the worker says.
function city(lacks) {
  const opening = openingStream(), shown = new Set(), gone = [], sent = [], reported = [];
  let time = 0, moving = false, inside = false, empty = 0;
  const { active, publish } = createTileResidency({
    layer: { add: (group) => { shown.add(group); }, remove: (group) => { shown.delete(group); } },
    setLamps() {}, walkers() {}, tramTile() {}, signalTile() {}, dispose: (entry) => gone.push(entry),
  });
  const scheduler = createTileScheduler({
    active, opening, settling: () => moving, now: () => time, replaceable: () => !inside,
    report: (entry, error) => reported.push(error.message),
  });
  opening.begin(false);
  scheduler.start(2, {
    spawn: () => Object.assign(new EventTarget(), {
      terminate() {},
      postMessage(input, transfer) {
        const data = structuredClone(input, { transfer });
        sent.push({ ...data, finish: () => this.onmessage({ data: { ...data, ...lacks(data) } }) });
      },
    }),
    sample: (_, grid) => grid ?? new Float32Array(2),
    consume(entry, data) {
      if (data.error) throw Error(data.error);
      entry.lacking = data.lacking;
      entry.group = {};
      publish(entry, data);
      if (!shown.size) empty++;
    },
  });
  return {
    active, sent, shown, gone, reported, set: (value) => ({ moving, inside } = { moving, inside, ...value }), empty: () => empty,
    look(ms, ...keys) { time += ms; scheduler.plan(keys.map((key, range) => ({ key, range })), 100); scheduler.pump(); },
    ready: () => scheduler.ready(),
  };
}

test("a block without its trees stands at once and is replaced when they are here", async () => {
  let here = false;
  const c = city(({ again }) => here ? {} : again ? { error: "Still without trees" } : { lacking: ["trees"] });
  c.look(0, "a");
  await c.sent[0].finish();
  const first = c.active.get("a");
  assert(c.ready() && c.shown.size === 1);
  c.look(0, "a");
  c.look(1999, "a");
  assert.equal(c.sent.length, 1);
  c.look(1, "a");
  assert.equal(c.sent[1].again, true);
  await c.sent[1].finish();
  assert.equal(c.active.get("a"), first, "it stays as long as nothing better is here");
  assert.deepEqual(c.reported, [], "quietly");
  here = true;
  let n = 2;
  for (let s = 0; s < 40 && c.sent.length === 2; s++) c.look(1000, "a");
  assert.equal(c.sent.length, ++n);
  await c.sent[2].finish();
  assert.notEqual(c.active.get("a"), first);
  assert.deepEqual([c.gone, c.shown.size, c.empty()], [[first], 1, 0]);
  for (let s = 0; s < 60; s++) c.look(1000, "a");
  assert.equal(c.sent.length, 3, "a whole block is not asked for again");
});

test("other blocks go first, and nothing is replaced on the move or around a visitor", async () => {
  const c = city(({ key, again }) => key === "a" && !again ? { lacking: ["houses"] } : {});
  c.look(0, "a");
  await c.sent[0].finish();
  c.look(0, "a");
  c.set({ moving: true });
  c.look(5000, "a");
  c.set({ moving: false, inside: true });
  c.look(5000, "a");
  assert.equal(c.sent.length, 1);
  c.set({ inside: false });
  c.look(0, "a", "b");
  assert.deepEqual(c.sent.slice(1).map(({ key }) => key), ["b"]);
  await c.sent[1].finish();
  c.look(0, "a", "b");
  assert.deepEqual([c.sent[2].key, c.sent[2].again], ["a", true]);
  await c.sent[2].finish();
});
