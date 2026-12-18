import {
  readFileSync as read,
  writeFileSync,
  mkdtempSync,
  renameSync,
  mkdirSync,
  unlinkSync,
} from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
const { readWindows, packWindows } = await import(
  pathToFileURL(resolve("window-records.js"))
);
const here = dirname(fileURLToPath(import.meta.url)),
  stage = join(process.env.WALL_WORK || here, "panes"),
  root = resolve(process.env.PANE_TARGET || ".");
const mode = process.argv[2] || "--check";
assert(["--install", "--undo", "--undo-street", "--check"].includes(mode));
const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
const bytes = (path) => read(join(root, path));
const pretty = (obj) => Buffer.from(JSON.stringify(obj, null, 2) + "\n");
const plan = JSON.parse(read(join(stage, "plan.json"))),
  review = JSON.parse(read(join(here, "pane-review.json")));
assert.deepEqual(Object.keys(plan).sort(), Object.keys(review).sort());
const manifest = JSON.parse(bytes("public/city/walls/blocks.json"));
const counts = "district-openings.json",
  hashes = "window-infill.json",
  originalCounts = bytes(counts),
  originalHashes = bytes(hashes),
  index = JSON.parse(originalCounts),
  ledger = JSON.parse(originalHashes);
const changes = [];
function queue(path, prev, next) {
  if (!prev.equals(next)) changes.push({ path, prev, next });
}
function size(raw) {
  const encoded = packWindows(raw);
  assert.deepEqual(Buffer.from(readWindows(encoded.buffer).buffer), raw);
  const gz = (buf) => gzipSync(buf, { level: 9 }).length;
  return Math.min(gz(raw), gz(encoded));
}
let total = 0,
  street = 0,
  streetDelta = 0,
  delta = 0;
for (const [page, p] of Object.entries(plan)) {
  const { photos, ...expected } = review[page];
  assert.deepEqual(p, expected, page);
  assert.deepEqual(
    manifest[page]
      .filter((g) => g.key.includes("-corridor-"))
      .map((group) => ({
        group,
        sha: sha(bytes("public/city/walls/" + group.key + ".webp")),
      })),
    photos,
    page,
  );
  const path = "public/city/openings/" + page + ".bin",
    prev = bytes(path),
    current = sha(prev);
  assert(
    [p.before, p.upper, p.after].includes(current),
    "unknown source " + page,
  );
  assert.deepEqual(ledger[page], [p.anchors, current], page);
  assert.equal(index[page] * 32, prev.length, page);
  const next = read(join(stage, page + ".bin")),
    base = next.subarray(0, p.count * 32);
  const upper = next.subarray(0, p.upperCount * 32);
  assert.equal(sha(upper), p.upper, page);
  assert.equal(sha(next), p.after, page);
  assert.equal(sha(base), p.before, page);
  assert.deepEqual(next.subarray(0, prev.length), prev, page);
  const geometry = bytes("public/city/detail/" + page + ".bin");
  assert.equal(sha(geometry), p.geometry, page);
  const mesh = new Float32Array(Uint8Array.from(geometry).buffer);
  const rows = readWindows(Uint8Array.from(next).buffer),
    groups = {};
  for (let i = p.count * 8; i < rows.length; i += 8) {
    const [tag, x, y, z, nx, nz, w, h] = rows.subarray(i, i + 8);
    assert(
      Number.isInteger(tag) &&
        Number.isFinite(y) &&
        Math.abs(Math.hypot(nx, nz) - 1) < 1e-5,
    );
    const tri = tag < 0 ? ~tag >> 2 : tag;
    if (tag < 0)
      assert(i >= p.upperCount * 8 && (~tag & 3) !== 1, "unexpected sign");
    assert(
      Math.abs((x - mesh[tri * 15]) * nx + (z - mesh[tri * 15 + 2]) * nz) <
        0.04,
    );
    assert(
      w >= 9 / 16 &&
        w <= (tag < 0 ? 4.75 : 2.875) &&
        h >= 1 &&
        h <= (tag < 0 ? 4.25 : 3.75),
    );
    groups[tri] = (groups[tri] || 0) + 1;
    for (let j = 0; j < i; j += 8) {
      const dx = x - rows[j + 1],
        dz = z - rows[j + 3];
      if (
        Math.abs(y - rows[j + 2]) >= (h + rows[j + 7]) / 2 + 0.015 ||
        Math.abs(dx * nz - dz * nx) >= (w + rows[j + 6]) / 2 + 0.015 ||
        Math.abs(dx * nx + dz * nz) >= 0.1
      )
        continue;
      assert(
        nx * rows[j + 4] + nz * rows[j + 5] <= 0.975,
        "overlap " + page + " " + i / 8,
      );
    }
  }
  assert.deepEqual(groups, p.groups, page);
  const diff = size(next) - size(base),
    count = next.length / 32 - p.count;
  streetDelta += size(next) - size(upper);
  street += next.length / 32 - p.upperCount;
  delta += diff;
  total += count;
  console.log(page, count, "panes", diff, "packed bytes");
  const target =
    mode === "--undo" ? base : mode === "--undo-street" ? upper : next;
  queue(path, prev, target);
  index[page] = target.length / 32;
  ledger[page] = [p.anchors, sha(target)];
}
assert(total === 489 && delta < 6000 && street === 85 && streetDelta < 2500);
queue(counts, originalCounts, pretty(index));
queue(hashes, originalHashes, pretty(ledger));
console.log({ total, delta, street, streetDelta, mode, files: changes.length });
function replace(path, prev, next) {
  const file = join(root, path),
    temp = file + "." + process.pid + ".new";
  writeFileSync(temp, next, { flag: "wx" });
  try {
    assert.deepEqual(read(file), prev, "concurrent change " + path);
    renameSync(temp, file);
  } catch (error) {
    unlinkSync(temp);
    throw error;
  }
}
if (mode !== "--check" && changes.length) {
  const backup = mkdtempSync(join(stage, "backup-"));
  console.log("Backup", backup);
  for (const { path, prev } of changes) {
    const file = join(backup, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, prev, { flag: "wx" });
    assert.deepEqual(read(file), prev);
  }
  const written = [];
  try {
    for (const item of changes) {
      replace(item.path, item.prev, item.next);
      written.push(item);
    }
  } catch (error) {
    for (const item of written.reverse())
      replace(item.path, item.next, item.prev);
    throw error;
  }
}
