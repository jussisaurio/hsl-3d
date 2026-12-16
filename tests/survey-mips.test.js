import {
  readdirSync,
  readFileSync,
  openSync,
  readSync,
  closeSync,
} from "node:fs";
import assert from "node:assert/strict";
import { mipSteps, alignedSheet } from "../survey-mips.js";

function dimensions(key) {
  const fd = openSync("public/city/detail/" + key + ".webp", "r");
  const header = Buffer.alloc(30);
  try {
    assert.equal(readSync(fd, header), 30);
  } finally {
    closeSync(fd);
  }
  const tag = header.toString("ascii", 8, 16);
  if (tag === "WEBPVP8X")
    return [header.readUIntLE(24, 3) + 1, header.readUIntLE(27, 3) + 1];
  assert.equal(tag, "WEBPVP8 ");
  return [header.readUInt16LE(26) & 16383, header.readUInt16LE(28) & 16383];
}

function dispatches(w, h, reference) {
  reference ||= alignedSheet(w, h);
  let count = 0;
  while (w > 1 || h > 1) {
    const remaining = Math.floor(Math.log2(Math.max(w, h)));
    const n = mipSteps(w, h, remaining, reference);
    assert(n >= 1 && n <= Math.min(4, remaining));
    if (n === 4) {
      assert(w < 32 && h < 32 && remaining === 4);
    } else if (n > 1) {
      // The first step can handle an odd height. Later reads use
      // complete 2x2 groups within each 8x8 workgroup.
      assert.equal(w % (1 << n), 0);
      assert.equal((h >> 1) % (1 << (n - 1)), 0);
      assert(h >= 1 << n);
    }
    w = Math.max(1, w >> n);
    h = Math.max(1, h >> n);
    count++;
  }
  return count;
}
for (let w = 1; w <= 128; w++)
  for (let h = 1; h <= 128; h++)
    assert(dispatches(w, h, false) <= dispatches(w, h, true));
assert.equal(dispatches(1024, 937, false), 4);
const keys = new Set();
for (const file of readdirSync("public/city/detail")) {
  if (file.endsWith(".json")) {
    for (const { key } of JSON.parse(
      readFileSync("public/city/detail/" + file, "utf8"),
    ))
      keys.add(key);
  }
}
const sheets = [...keys].map(dimensions);
for (const size of [1024, 1536, 0]) {
  let old = 0,
    current = 0,
    improved = 0;
  for (const [x, y] of sheets) {
    const w = size || x,
      h = size ? Math.max(1, Math.round((y * w) / x)) : y;
    const a = dispatches(w, h, true),
      b = dispatches(w, h, false);
    assert(b <= a);
    if (b < a) improved++;
    old += a;
    current += b;
  }
  console.log(
    "Detail mip dispatches",
    size || "native",
    sheets.length,
    old,
    current,
    improved,
  );
  assert(current < old * 0.8);
}
