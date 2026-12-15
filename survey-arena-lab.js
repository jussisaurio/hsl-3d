import { surveyArena } from "./survey-arena.js";
import { preparePage } from "./detail-mesh.js";
import { faceNormals } from "./survey-normals.js";
import { indexSurvey } from "./survey-index.js";
import { chunk } from "./survey-ranges.js";

// Stress the actual upload and compute path. Submit before reusing a slice,
// without a fence between pages. Read back only once per traversal.
export async function measureArena(device, engine, upload, keys, reverse) {
  const centre = new Set(
    (await (await fetch("/city/detail/index.json")).json()).map((p) => p.key),
  );
  const parts = [];
  for (const key of keys) {
    const r = await fetch("/city/detail/" + key + ".bin");
    if (!r.ok) throw Error(key + " " + r.status);
    const { vertices, boxes } = await preparePage({
      source: await r.blob(),
      key,
      centre: centre.has(key),
    });
    parts.push({
      ...indexSurvey(vertices, faceNormals(vertices, true)),
      boxes,
    });
  }
  const bytes = parts.reduce(
    (sum, p) => sum + Math.ceil(p.indices.length / chunk) * 20,
    0,
  );
  const read = device.createBuffer({
    size: bytes,
    usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST,
  });
  const pool = surveyArena(device);
  const order = reverse ? [1, 0, 0, 1] : [0, 1, 1, 0];
  const rows = [[], []];
  let reference;
  for (let trial = -2; trial < 12; trial++) {
    const mode = order[(trial + 4) % 4];
    const arena = mode ? pool : null;
    const before = pool.stats.allocations;
    const live = [];
    let cursor = 0;
    function retire() {
      const page = live.shift();
      page.batch.destroy();
      page.xyz.destroy();
      page.normals.destroy();
    }
    const start = performance.now();
    for (const part of parts) {
      if (live.length === 5) retire();
      const xyz = upload(part.vertices, arena);
      const normals = upload(part.normals, arena);
      const batch = engine.batch([part], 0.25, 0, arena);
      live.push({ batch, xyz, normals });
      const enc = device.createCommandEncoder();
      // Interval mode makes command addresses independent of atomic
      // scheduling. The image tests separately exercise compaction.
      engine.dispatch(enc, [batch], undefined, false);
      const size = batch.plan.words.length * 10;
      enc.copyBufferToBuffer(
        batch.indirect,
        batch.indirectOffset,
        read,
        cursor,
        size,
      );
      cursor += size;
      device.queue.submit([enc.finish()]);
    }
    while (live.length) retire();
    const submitted = performance.now();
    await read.mapAsync(GPUMapMode.READ);
    const done = performance.now();
    if (cursor !== bytes || pool.stats.liveBytes)
      throw Error("Incomplete detail traversal");
    const result = new Uint32Array(read.getMappedRange());
    if (!reference) reference = result.slice();
    else if (result.some((v, i) => v !== reference[i]))
      throw Error("Stale draw after page reuse");
    read.unmap();
    if (trial >= 0)
      rows[mode].push([
        submitted - start,
        done - start,
        mode ? pool.stats.allocations - before : parts.length * 7,
      ]);
  }
  read.destroy();
  pool.destroy();
  let active = 0;
  for (let i = 0; i < reference.length; i += 5) if (reference[i]) active++;
  if (!active || active === bytes / 20)
    throw Error("Need both visible and culled geometry");
  console.log(
    "Arena commands",
    bytes / 20,
    "active",
    active,
    "peak live bytes",
    pool.stats.peakLiveBytes,
    "peak reserved bytes including spills",
    pool.stats.peakBytes,
  );
  const median = (runs, i) => {
    const a = runs.map((r) => r[i]).sort((a, b) => a - b);
    return (a[2] + a[3]) / 2;
  };
  if (rows[1].some(([, , n]) => n >= parts.length))
    throw Error(
      "Fewer than six of seven allocations reused per page on average",
    );
  return rows.map((runs, i) => ({
    mode: i ? "arena" : "dedicated",
    pages: parts.length,
    submitMs: median(runs, 0),
    completedMs: median(runs, 1),
    buffers: median(runs, 2),
  }));
}
