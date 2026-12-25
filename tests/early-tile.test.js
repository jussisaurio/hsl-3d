import test from "node:test";
import assert from "node:assert/strict";
import { fetchEarly, tileFetch } from "../early-tile.js";

const table = Object.fromEntries(["/tiles/a.pbf", "/city/a.mask", "/city/a-0.bin", "/city/compact/a-0.webp",
  "/city/a-1.bin", "/city/compact/a-1.webp", "/low/a.webp", "/city/b-0.bin"].map((path) => [path, "data" + path]));

test("the files of a block are asked for once and handed over once", async () => {
  const asked = [];
  globalThis.fetch = async (path, options) => (asked.push([path, options?.priority]), new Response(path));
  fetchEarly("a", table);
  await new Promise(setImmediate);
  assert.deepEqual(asked.map(([path]) => path).sort(), Object.keys(table).filter((path) => !path.includes("b-")).sort());
  assert(asked.every(([, priority]) => priority === "low"), "they stand behind the page's own code");
  const before = asked.length;
  assert.equal(await (await tileFetch("/city/a-1.bin")).text(), "/city/a-1.bin");
  assert.equal(asked.length, before, "nothing travels twice");
  await tileFetch("/city/a-1.bin");
  assert.equal(asked.length, before + 1, "a body is only read once, so a second reader asks again");
});

test("an early file that failed is asked for again", async () => {
  let fail = true;
  globalThis.fetch = async (path) => {
    if (fail && path.endsWith(".bin")) throw Error("offline");
    return new Response(path, { status: fail && path.endsWith(".mask") ? 503 : 200 });
  };
  fetchEarly("a", table);
  await new Promise(setImmediate);
  fail = false;
  for (const path of ["/city/a-0.bin", "/city/a.mask"]) {
    const response = await tileFetch(path);
    assert(response.ok);
    assert.equal(await response.text(), path);
  }
});

test("the start of the block is over once every file is in or lost", async () => {
  let give;
  globalThis.fetch = (path) => path.endsWith("-1.bin") ? new Promise((done) => { give = done; })
    : path.endsWith(".mask") ? Promise.reject(Error("offline")) : Promise.resolve(new Response(path));
  let over = false;
  const all = fetchEarly("a", table).then(() => { over = true; });
  await new Promise(setImmediate);
  assert.equal(over, false, "the neighbours would take the line from it");
  give(new Response("late"));
  await all;
});
