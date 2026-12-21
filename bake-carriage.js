import { headFinish } from "./domain/head-parts.js";
import { train } from "./domain/train.js";
import { closeModel } from "./cabin-model.js";
import { layoutCarriage } from "./carriage-atlas.js";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { gzipSync } from "node:zlib";
import { execFileSync } from "node:child_process";

const movable = new Set([41, ...Object.values(headFinish), 13]);
const geometry = closeModel("train").body;
const { position, coat } = geometry.attributes;
const faces = [],
  charts = [];
for (let i = 0; i < position.count; i += 3) {
  const k = Math.floor(coat.getW(i));
  if (movable.has(k)) continue; // passengers can move
  if (
    [i, i + 1, i + 2].every((j) => position.getY(j) < 0.6) ||
    [i, i + 1, i + 2].every((j) => position.getY(j) > 3.25)
  )
    continue;
  faces.push(...position.array.subarray(i * 3, i * 3 + 9), k);
}
const { width, height, signature } = layoutCarriage(
  geometry,
  ({ x, y, w, h }, ids, p, n) => {
    charts.push(x, y, w, h);
    for (const i of ids)
      charts.push(
        ...p.array.subarray(i * 3, i * 3 + 3),
        ...n.array.subarray(i * 3, i * 3 + 3),
      );
  },
);
const scratch = mkdtempSync(join(tmpdir(), "carriage-"));
try {
  const exe = join(scratch, "trace"),
    input = join(scratch, "train"),
    out = join(scratch, "rg");
  writeFileSync(
    input,
    new Float32Array(
      [
        width,
        height,
        faces.length / 10,
        charts.length / 28,
        train.saloon.lo,
        train.saloon.hi,
      ].concat(faces, charts),
    ),
  );
  execFileSync("c++", [
    "-std=c++17",
    "-pthread",
    "-O3",
    "trace-carriage.cpp",
    "-o",
    exe,
  ]);
  execFileSync(exe, [input, out], { stdio: "inherit" });
  const bytes = readFileSync(out);
  if (bytes.length !== 2 * width * height) throw Error("Missing texels");
  const header = Buffer.alloc(12);
  [width, height, signature].forEach((value, i) =>
    header.writeUInt32LE(value, 4 * i),
  );
  const zipped = gzipSync(Buffer.concat([header, bytes]), { level: 9 });
  writeFileSync("public/carriage-light.bin", zipped);
  console.log({ width, height, signature, bytes: zipped.length });
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
