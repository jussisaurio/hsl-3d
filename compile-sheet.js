import { constants, createGzip, gzipSync } from "node:zlib";
import { repairSheet } from "./survey-sheet.js";
import { surveyBlocks } from "./survey-codec.js";
import { magic, headerSize } from "./compiled-sheet.js";
import { footSurvey } from "./survey-feet.js";
import { repairOpenings } from "./survey-openings.js";

// The predictor produces lanes with very different byte frequencies.
// Give each substantial lane its own Huffman tree, retaining the shared
// dictionary and a single gzip stream for the worker.
export async function compressSheet(blocks) {
  // For tiny sheets extra block headers cost more than they save.
  if (blocks.reduce((sum, b) => sum + b.length, 0) < 16384)
    return gzipSync(Buffer.concat(blocks), { level: 9 });
  const zip = createGzip({ level: 9, strategy: constants.Z_FILTERED });
  let pending = 0;
  for (const block of blocks) {
    if (!block.length) continue;
    if (pending >= 1024) {
      zip.flush(constants.Z_BLOCK);
      pending = 0;
    }
    zip.write(block);
    pending += block.length;
  }
  zip.end();
  const chunks = [];
  for await (const chunk of zip) chunks.push(chunk);
  return Buffer.concat(chunks);
}

// Store a run of triangles and two shared heights, not a unique pair of
// texture coordinates per vertex. This preserves the atlas dictionary.
export function sheetBlocks(raw, key, path) {
  if (!raw.length || raw.length % 60 || raw.length / 60 > 65535)
    throw Error("Invalid sheet triangle count");
  const source = new Float32Array(
    raw.buffer,
    raw.byteOffset,
    raw.length / 4,
  ).slice();
  const fitted = source.slice();
  const runs = [],
    heights = [];
  let previous;
  const { min, max, center, radius } = repairSheet(
    fitted,
    key,
    (triangle, group) => {
      if (group === previous && triangle === runs.at(-2)) {
        runs[runs.length - 2]++;
        return;
      }
      if (group.id === undefined) {
        group.id = heights.length / 2;
        heights.push(group.min, group.max);
      }
      // Ten bits address up to 1024 groups per sheet. Put the finish in
      // the unused six bits instead of perturbing the survey UV predictor.
      if (group.id >= 1024) throw Error("Too many wall groups");
      runs.push(triangle, triangle + 1, group.id | ((group.finish & 63) << 10));
      previous = group;
    },
    path,
  );
  footSurvey(source, path);
  const footed = source.slice();
  // Bake station openings. Reject future edits that would also change
  // a fitted wall, since those require the opposite operation order.
  if (repairOpenings(source, key, "tile")) {
    for (let i = 0; i < runs.length; i += 3)
      for (let j = runs[i] * 15; j < runs[i + 1] * 15; j += 5)
        if (
          source[j + 1] !== footed[j + 1] ||
          source[j + 3] !== footed[j + 3]
        )
          throw Error("Station opening overlaps fitted wall");
  }
  const header = new ArrayBuffer(headerSize);
  new Uint32Array(header, 0, 4).set([
    magic,
    source.length / 5,
    heights.length / 2,
    runs.length / 3,
  ]);
  new Float64Array(header, 16).set([...min, ...max, ...center, radius]);
  return [
    Buffer.from(header),
    Buffer.from(Float32Array.from(heights).buffer),
    Buffer.from(Uint16Array.from(runs).buffer),
    ...surveyBlocks(Buffer.from(source.buffer)),
  ];
}
