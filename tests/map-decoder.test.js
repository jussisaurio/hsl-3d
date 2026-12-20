import { test } from "node:test";
import assert from "node:assert/strict";
import { createMapDecoder } from "../decode-map.js";

function fixture() {
  const posts = [],
    recovered = [];
  const worker = Object.assign(new EventTarget(), {
    stops: 0,
    postMessage(data) {
      posts.push(data);
    },
    terminate() {
      this.stops++;
    },
    reply(index, image) {
      this.onmessage({ data: { id: posts[index].id, image } });
    },
  });
  const decode = createMapDecoder(
    () => worker,
    async ({ source }) => {
      recovered.push(source);
      return { image: source };
    },
  );
  return { worker, decode, posts, recovered };
}

test("aborting a retired page releases its late image and leaves neighbours live", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { worker, decode, posts, recovered } = fixture();
  const controller = new AbortController();
  const request = { signal: controller.signal };
  const old = decode("old", {}, request);
  const next = decode("next");
  controller.abort();
  await assert.rejects(old, { name: "AbortError" });
  await assert.rejects(decode("already stale", {}, request), {
    name: "AbortError",
  });
  assert.equal(posts.length, 2);
  assert(!("signal" in posts[0]));
  let closed = 0;
  worker.reply(0, {
    close() {
      closed++;
    },
  });
  worker.reply(1, "current");
  assert.equal(await next, "current");
  assert.equal(closed, 1);
  t.mock.timers.runAll();
  assert.equal(worker.stops, 0);
  assert.deepEqual(recovered, []);
});

test("a silent decoder recovers only outstanding requests once", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { worker, decode, recovered } = fixture();
  const old = new AbortController();
  const cancelled = decode("retired", {}, { signal: old.signal });
  old.abort();
  await assert.rejects(cancelled, { name: "AbortError" });
  const pending = [decode("a"), decode("b"), decode("c")];
  worker.reply(1, "done");
  t.mock.timers.runAll();
  worker.onerror();
  assert.deepEqual(await Promise.all(pending), ["done", "b", "c"]);
  assert.deepEqual(recovered, ["b", "c"]);
  assert.equal(worker.stops, 1);
});

test("cancellation during local bitmap creation disposes the result", async () => {
  const controller = new AbortController();
  const bitmap = Promise.withResolvers();
  let closed = 0;
  const decode = createMapDecoder(
    () => {
      throw Error("blocked");
    },
    () => bitmap.promise,
  );
  const pending = decode("a", {}, { signal: controller.signal });
  controller.abort();
  bitmap.resolve({
    image: {
      close() {
        closed++;
      },
    },
  });
  await assert.rejects(pending, { name: "AbortError" });
  assert.equal(closed, 1);
});

test("flat detail recovery matches the real worker's geometry and image options", async (t) => {
  const prior = Object.getOwnPropertyDescriptor(globalThis, "self");
  const bitmap = Object.getOwnPropertyDescriptor(
    globalThis,
    "createImageBitmap",
  );
  t.after(() => {
    if (prior) Object.defineProperty(globalThis, "self", prior);
    else delete globalThis.self;
    if (bitmap) Object.defineProperty(globalThis, "createImageBitmap", bitmap);
    else delete globalThis.createImageBitmap;
  });
  let reply;
  globalThis.self = {
    postMessage(data) {
      reply = data;
    },
  };
  globalThis.createImageBitmap = async (source, options) => ({
    source,
    options,
  });
  await import("../decode-map.worker.js");
  const page = {
    flat: true,
    source: new Blob([
      new Float32Array([
        0, 0, 0, 0.3, 0.5, 5, 0, 0, 0.3, 0.5, 0, 8, 0, 0.3, 0.5,
      ]),
    ]),
  };
  const options = { resizeWidth: 1536 };
  await self.onmessage({ data: { id: 1, source: "photo", page, options } });
  assert.equal(reply.mesh.indices.length, 3);
  const local = createMapDecoder(() => {
    throw Error("blocked");
  });
  const result = await local("photo", options, { page });
  assert.deepEqual(result, { image: reply.image, mesh: reply.mesh });
});
