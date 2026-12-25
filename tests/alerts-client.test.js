// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { boardContexts } from "../domain/notices.js";

const file = new URL("../service-notices.js", import.meta.url);
const js = readFileSync(file, "utf8")
  .replace('import "./service-notices.css";', "")
  .replaceAll(
    /from "(\.\/[^"]+)"/g,
    (_, s) => 'from "' + new URL(s, file).href + '"',
  );
const { attachNotices } = await import(
  "data:text/javascript;base64," + Buffer.from(js).toString("base64")
);

class Element {
  children = [];
  dataset = {};
  classList = { add() {} };
  append(...rows) {
    this.children.push(...rows);
  }
  replaceChildren(...rows) {
    this.children = rows;
  }
  remove() {
    this.detached = true;
  }
}
test("shared alert fetch aborts on hide and expired advisories disappear through outage", async (t) => {
  const now = Date.now();
  let time = now;
  t.mock.method(Date, "now", () => time);
  const doc = (globalThis.document = Object.assign(new EventTarget(), {
    createDocumentFragment: () => new Element(),
    createElement: () => new Element(),
  }));
  globalThis.location = new URL("https://example.org/hsl-3d/?stop=H1234");
  let reply;
  const f = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url.href, "https://api.example.org/api/alerts?api=1");
    assert.ok(["en", "fi", "sv"].includes(JSON.parse(options.body)));
    return new Promise((resolve) => {
      reply = resolve;
      options.signal.addEventListener("abort", () =>
        resolve(new Response(null, { status: 499 })),
      );
    });
  });
  const a = new Element(),
    b = new Element();
  const subscribe = (node) =>
    attachNotices(node, "https://api.example.org/api/journey?private=1", (at) =>
      boardContexts(1234567, [], at),
    );
  const first = subscribe(a),
    second = subscribe(b);
  t.after(() => {
    first.dispose();
    second.dispose();
    delete globalThis.document;
    delete globalThis.location;
  });
  const settle = () => new Promise((resolve) => setImmediate(resolve));
  assert.equal(f.mock.callCount(), 1);
  function hide(hidden) {
    doc.hidden = hidden;
    doc.dispatchEvent(new Event("visibilitychange"));
  }
  hide(true);
  assert.equal(f.mock.calls[0].arguments[1].signal.aborted, true);
  hide(false);
  assert.equal(f.mock.callCount(), 2);
  reply(
    Response.json({
      time: now,
      rows: [
        {
          id: "1",
          severity: "WARNING",
          title: "Elevator closed",
          effect: "ACCESSIBILITY_ISSUE",
          lang: "en",
          lines: [],
          codes: [],
          scopes: [{ stop: "HSL:1234567" }],
          periods: [{ from: null, to: now + 200000 }],
        },
      ],
    }),
  );
  await settle();
  assert.equal(a.hidden, false);
  assert.equal(b.hidden, false);
  time += 65000;
  first.refresh();
  reply(Response.json({ time: now - 1000, rows: [] }));
  await settle();
  assert.equal(
    a.hidden,
    false,
    "an older empty snapshot must not clear a warning",
  );
  time += 30000;
  first.refresh();
  reply(new Response(null, { status: 502 }));
  await settle();
  assert.equal(a.hidden, false);
  time = now + 120000;
  second.refresh();
  assert.equal(b.hidden, true);
  assert.equal(a.hidden, true);
  time += 5000;
  first.refresh();
  first.dispose();
  const latest = f.mock.calls.at(-1).arguments[1].signal;
  assert.equal(latest.aborted, false);
  second.dispose();
  assert.equal(latest.aborted, true);
  hide(false);
  assert.equal(f.mock.callCount(), 5);
});

import { createNoticeFeed } from "../application/notice-feed.js";
test("separate notice sources isolate failures, dispose timers and reject retired replies", async () => {
  const document = new EventTarget();
  const timers = new Map(),
    jobs = [],
    seen = [];
  let time = 1000000;
  const watch = createNoticeFeed({
    document,
    now: () => time,
    clock: {
      setTimeout(fn, delay) {
        timers.set(fn, delay);
        return fn;
      },
      clearTimeout(fn) {
        timers.delete(fn);
      },
    },
    request(endpoint, signal) {
      const job = Promise.withResolvers();
      jobs.push({ ...job, endpoint, signal });
      return job.promise;
    },
  });
  const settle = () => new Promise((resolve) => setImmediate(resolve));
  const view = (name) => (data, now, error) => {
    seen.push([name, data?.time, error]);
  };
  const first = watch("A", view("one")),
    second = watch("A", view("two")),
    other = watch("B", view("other"));
  assert.deepEqual(
    jobs.map((job) => job.endpoint),
    ["A", "B"],
  );
  first.dispose();
  assert(!jobs[0].signal.aborted);
  jobs[1].reject({ minimum: 2 });
  jobs[0].resolve({ time, rows: [] });
  await settle();
  assert.deepEqual(seen.slice(-2), [
    ["other", undefined, "update"],
    ["two", time, undefined],
  ]);
  assert.equal(timers.size, 2);
  other.dispose();
  assert.equal(timers.size, 1);
  const count = seen.length;
  first.refresh();
  assert.equal(seen.length, count);
  time += 65000;
  second.refresh();
  second.dispose();
  assert(jobs[2].signal.aborted);
  assert.equal(timers.size, 0);
  const next = watch("A", view("back"));
  assert.deepEqual(seen.at(-1), ["back", time - 65000, undefined]);
  jobs[2].resolve({ time, rows: [] });
  jobs[3].resolve({ time, rows: [{ id: "bad", title: "incomplete" }] });
  await settle();
  assert.deepEqual(seen.at(-1), ["back", time - 65000, "unavailable"]);
  next.dispose();
  assert.equal(timers.size, 0);
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(jobs.length, 4);
});
