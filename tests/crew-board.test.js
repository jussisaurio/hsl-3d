import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { request } from "node:http";
import { serve, topics, unanswered } from "../tools/crew.js";

test("a question is open until somebody else replies in its topic", () => {
  const all = [{ id: 1, from: "a", kind: "say" }, { id: 2, from: "b", kind: "question", re: 1 }, { id: 3, from: "b", kind: "say", re: 1 }];
  assert(unanswered(all[1], all));
  all.push({ id: 4, from: "c", kind: "say", re: 1 });
  assert(!unanswered(all[1], all));
  assert.equal(topics(all)(all[1]).id, 1);
});

test("the board keeps messages, threads and strangers apart", async () => {
  const folder = mkdtempSync(join(tmpdir(), "crew-")), file = join(folder, "board.jsonl");
  let server = await serve({ port: 0, file, watch: false });
  const base = () => `http://localhost:${server.address().port}`;
  const post = (body, headers = {}) => fetch(base() + "/messages", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) });
  try {
    assert.equal((await post({ from: "roofs", text: "Copper or tin?", kind: "question" })).status, 201);
    assert.equal((await post({ from: "houses", text: "Copper", re: 1 })).status, 201);
    assert.equal((await post({ from: "houses", text: "Lost", re: 99 })).status, 400);
    assert.equal((await post({ from: "", text: "Who?" })).status, 400);
    assert.equal((await post({ from: "web", text: "Hello" }, { origin: "https://example.com" })).status, 403);
    assert.equal((await post({ from: "web", text: "Hello" }, { "content-type": "text/plain" })).status, 415);
    const status = await new Promise((done) => request(base() + "/messages", { headers: { host: "example.com" } }, (r) => { r.resume(); done(r.statusCode); }).end());
    assert.equal(status, 403, "another name for this address");
    await new Promise((done) => { server.close(done); server.closeAllConnections(); });
    server = await serve({ port: 0, file, watch: false });
    const kept = await (await fetch(base() + "/messages")).json();
    assert.deepEqual(kept.map(({ id, from, re }) => [id, from, re]), [[1, "roofs", undefined], [2, "houses", 1]]);
    assert.equal((await (await fetch(base() + "/messages?since=1")).json()).length, 1);
    assert.match(await (await fetch(base())).text(), /HSL 3D Crew Forum/);
  } finally {
    server.close(); server.closeAllConnections();
    rmSync(folder, { recursive: true });
  }
});
