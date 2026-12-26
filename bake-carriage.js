import "./tools/in-turn.js";
import { rackSlots } from "./domain/carriage-materials.js";
import { train } from "./domain/train.js";
import { closeModel } from "./cabin-model.js";
import { layoutCarriage } from "./carriage-atlas.js";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { gzipSync } from "node:zlib";
import { execFileSync } from "node:child_process";

const geometry = closeModel("train").body;
const faces = [],
  charts = [];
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
  (vertices, start, albedo, slotted) => {
    faces.push(...vertices.subarray(start, start + 9), albedo, slotted);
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
        faces.length / 11,
        charts.length / 28,
        train.saloon.lo,
        train.saloon.hi,
        rackSlots.edge,
        rackSlots.frequency,
        rackSlots.halfGap,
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
