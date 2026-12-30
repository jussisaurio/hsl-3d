import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { sheetBlocks } from "../compile-sheet.js";
import { readSheet as compiled } from "../compiled-sheet.js";
import { readSheet as original } from "../survey-sheet.js";
import feet from "../survey-feet.json" with { type: "json" };

// The release reads compiled sheets and everything else the originals.
// tests/packed compares all of them, but only while a release is under way.
test("lowered houses are the same in the release", () => {
  const names = Object.keys(feet).filter((name) => existsSync(`public/city/${name}.bin`));
  assert(names.length > 0);
  for (const name of names) {
    const key = name.replace(/-\d+$/, ""), raw = readFileSync(`public/city/${name}.bin`);
    const want = original(Uint8Array.from(raw).buffer, key, name);
    const got = compiled(Uint8Array.from(Buffer.concat(sheetBlocks(raw, key, name))).buffer);
    for (const part of ["vertices", "normals", "indices", "boxes"])
      assert(Buffer.from(got[part].buffer, got[part].byteOffset, got[part].byteLength)
        .equals(Buffer.from(want[part].buffer, want[part].byteOffset, want[part].byteLength)), name + " " + part);
  }
});
