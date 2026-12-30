import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { compressSheet, sheetBlocks } from "../compile-sheet.js";

test("survey lanes share one lossless gzip stream, including tiny sheets", async () => {
  for (const name of ["9327-4742-0", "9328-4740-1"]) {
    const raw = readFileSync(`public/city/${name}.bin`);
    const blocks = sheetBlocks(raw, name.replace(/-\d+$/, ""), name);
    const expected = Buffer.concat(blocks);
    const packed = await compressSheet(blocks);
    const decoded = new Response(packed).body.pipeThrough(new DecompressionStream("gzip"));
    assert.deepEqual(Buffer.from(await new Response(decoded).arrayBuffer()), expected);
    const baseline = gzipSync(expected, { level: 9 });
    if (expected.length < 16384) assert.deepEqual(packed, baseline);
    else assert.ok(packed.length < baseline.length);
  }
});
