import assert from "node:assert/strict";
import { detailLoader, detailIndex, isDetail } from "../detail-index.js";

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

// The first picture has the stops round the station. The others, the flat map and the
// plots of the suburbs are asked for behind the title.
for (const path of ["/stops/2_0.pack", "/stops/-2_1.pack", "/stops/0_-3.pack", "/stops/10_0.pack", "/vector/11/1165-592.pbf", "/plots/a.bin", "/ground/a.bin"]) assert.ok(isDetail(path), path);
for (const path of ["/stops/0_0.pack", "/stops/-1_1.pack", "/stops.json", "/centre.bin", "/low/a.webp"]) assert.ok(!isDetail(path), path);
