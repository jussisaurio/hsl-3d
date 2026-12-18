import assert from "node:assert/strict";
import {
  readFileSync as read,
  writeFileSync as write,
  existsSync,
} from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = dirname(fileURLToPath(import.meta.url));
const { flatDetail } = await import(process.cwd() + "/detail-flat.js");
const { compileDetail } = await import(process.cwd() + "/compile-detail.js");
const { preparePage } = await import(process.cwd() + "/compiled-detail.js");

const variants = process.argv.includes("--all")
  ? ["refined", "karhu", "toolo", "toolo-south", "hanken"]
  : [process.env.WALL_VARIANT || "refined"];
const staged = new Map();
let totalBytes = 0,
  totalSpans = 0,
  totalPixels = 0;

const blocks = JSON.parse(read("public/city/walls/blocks.json"));
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
for (const variant of variants) {
  const dir = join(process.env.WALL_WORK || root, variant);
  const updates = JSON.parse(read(join(dir, "groups.json")));
  for (const [key, groups] of Object.entries(updates)) {
    assert(/^\d{4}-\d{4}-[\d-]+$/.test(key));
    const old = blocks[key] || [];
    const previous = old.filter((g) => g.key.includes("-corridor-"));
    if (previous.length)
      assert.deepEqual(previous, groups, "Conflicting corridor patch");
    const bin = read("public/city/detail/" + key + ".bin");
    const hash = read(join(dir, "geometry.sha256"), "utf8").trim();
    assert.equal(digest(bin), hash, "Stale geometry");
    const source = new Blob([await compileDetail(bin, key, false)]);
    const { vertices } = await preparePage({ source });
    const compact = await preparePage({ source }, flatDetail);
    assert(compact.indices);
    const owners = new Uint16Array(vertices.length / 5);
    let group = 0,
      bytes = 0,
      points = 0,
      spans = 0,
      pixels = 0;
    for (const entry of groups) {
      assert(
        entry.key.startsWith(key + "-corridor-") &&
          /^[0-9]+$/.test(entry.key.slice((key + "-corridor-").length)),
      );
      const bitmap = read(join(dir, entry.key + ".webp"));
      bytes += bitmap.length;
      staged.set(entry.key, bitmap);
      const w = bitmap.readUInt16LE(26),
        h = bitmap.readUInt16LE(28);
      assert.equal(bitmap.toString("ascii", 8, 16), "WEBPVP8 ");
      assert.equal(entry.width, w);
      assert(Math.max(w, h) <= 1024);
      pixels += w * h;
      for (const [first, n, s, t, u, v, ...box] of entry.spans) {
        assert(
          !(first % 3 || n % 3) &&
            n >= 3 &&
            first >= 0 &&
            first + n <= owners.length,
        );
        spans++;
        group++;
        for (let i = first; i < first + n; i++) {
          assert(!owners[i]);
          owners[i] = group;
          points++;
          const pos = i * 5,
            x = vertices[pos + 3] * s + u,
            y = vertices[pos + 4] * t + v;
          assert(x * w > 2 && (1 - x) * w > 2 && y * h > 2 && (1 - y) * h > 2);
          for (let j = 0; j < 3; j++)
            assert(
              vertices[pos + j] >= box[j] - 0.001 &&
                vertices[pos + j] <= box[j + 3] + 0.001,
            );
        }
      }
    }
    // Remove only the promoted triangles, retaining all other vertices and UV scales.
    const remaining = [];
    for (const entry of old) {
      if (entry.key.includes("-corridor-")) continue;
      const spans = [];
      for (const span of entry.spans) {
        const [first, n] = span;
        const used = owners.subarray(first, first + n);
        if (used.every((owner) => !owner)) spans.push(span);
        else
          assert(
            used.every((owner) => owner === used[0]),
            "Partial existing photo remap",
          );
      }
      assert(spans.length, "Empty atlas");
      remaining.push({ ...entry, spans });
      for (const [first, n] of spans) {
        group++;
        for (let j = first; j < first + n; j++) {
          assert(!owners[j]);
          owners[j] = group;
        }
      }
    }
    const slots = new Map();
    for (let i = 0; i < owners.length; i++) {
      const slot = compact.indices[i];
      if (slots.has(slot))
        assert.equal(slots.get(slot), owners[i], "UV registration conflict");
      else slots.set(slot, owners[i]);
    }
    console.log({ key, points, spans, bytes, pixels, groups: groups.length });
    blocks[key] = [...remaining, ...groups];
    assert(bytes <= (variant === "refined" ? 170000 : 120000), variant);
    totalBytes += bytes;
    totalPixels += pixels;
    totalSpans += spans;
  }
}
console.log({ totalBytes, totalPixels, totalSpans, textures: staged.size });
assert(totalBytes <= 500000 && totalPixels <= 6200000);
if (process.argv.includes("--install")) {
  for (const [key, data] of staged) {
    const path = "public/city/walls/" + key + ".webp";
    if (existsSync(path)) assert(data.equals(read(path)));
    else write(path, data, { flag: "wx" });
  }
  write("public/city/walls/blocks.json", JSON.stringify(blocks));
  write(
    "block-pages.json",
    JSON.stringify(Object.keys(blocks).sort(), null, 2) + "\n",
  );
}
