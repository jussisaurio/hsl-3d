import assert from "node:assert/strict";
import { detailLoader, detailIndex } from "../detail-index.js";

const files = { "/centre.bin": "original" };
let calls = 0;
const load = detailLoader(files, async (path) => {
  assert.equal(path, detailIndex);
  if (++calls === 1) return new Response(null, { status: 503 });
  if (calls === 2) return new Response("truncated");
  return Response.json({ "/city/detail/a.bin": "deferred" });
});
const first = load();
assert.equal(load(), first);
await assert.rejects(first, /503/);
await assert.rejects(load(), SyntaxError);
assert.deepEqual(files, { "/centre.bin": "original" });
await Promise.all([load(), load()]);
await load();
assert.equal(calls, 3);
assert.deepEqual(files, { "/centre.bin": "original", "/city/detail/a.bin": "deferred" });
