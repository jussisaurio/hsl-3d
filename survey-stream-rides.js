import { Box3, Matrix4, Vector3 } from "three";

// A short extrapolation from past camera poses only. Reset at ride cuts.
// The captured path samples have no timestamps, so use frame units.
function predictor(manifest, frustum, details) {
  const pages = manifest.map(({ key, bounds: [a, b, c, d] }) => ({
    key,
    box: new Box3(new Vector3(a, -20, b), new Vector3(c, 160, d)),
  }));
  const world = new Matrix4(),
    eye = new Vector3(),
    last = new Vector3(),
    delta = new Vector3(),
    future = new Vector3();
  let first = true;
  return (inverse) => {
    eye.setFromMatrixPosition(world.fromArray(inverse).invert());
    if (!first) delta.lerp(future.subVectors(eye, last), 0.25);
    first = false;
    last.copy(eye);
    future.copy(delta).multiplyScalar(24).clampLength(0, 40).add(eye);
    for (const p of pages) {
      p.score =
        p.box.distanceToPoint(future) +
        (frustum.intersectsBox(p.box) ? 0 : 180) -
        (details.has(p.key) ? 24 : 0);
    }
    return pages
      .sort((a, b) => a.score - b.score)
      .slice(0, 4)
      .map((p) => p.key);
  };
}

async function digest(image) {
  return new Uint32Array(await crypto.subtle.digest("SHA-256", image)).join(
    ",",
  );
}

// Record real arrival frames, then replay them with dedicated buffers
// and direct draws. Readback serializes the test, not a frame-time sample.
export async function streamRides({
  rides,
  manifest,
  move,
  frustum,
  frame,
  details,
  load,
  toggle,
  arena,
}) {
  const pages = new Map(manifest.map((p) => [p.key, p]));
  const pending = new Map(),
    history = [],
    rows = [];
  let discarded = 0;
  function request(key) {
    const job = {};
    pending.set(key, job);
    job.done = load(pages.get(key)).then(
      (data) => {
        job.data = data;
      },
      (error) => {
        job.error = error;
      },
    );
  }
  for (const [name, path] of Object.entries(rides)) {
    const predict = predictor(manifest, frustum, details);
    const row = {
      name,
      frames: path.length,
      added: 0,
      retired: 0,
      refreshes: 0,
      changed: 0,
    };
    for (const args of path) {
      move(...args);
      const wanted = predict(args[1]);
      const changes = [];
      for (const [key, job] of pending) {
        if (job.error) throw job.error;
        if (!job.data) continue;
        pending.delete(key);
        if (!wanted.includes(key)) {
          job.data.bitmap.close();
          discarded++;
          continue;
        }
        // Keep the old page through loading. Publish both changes
        // before recording the next frame, with at most one upload.
        if (details.size === 4) {
          const old = [...details.keys()].find((k) => !wanted.includes(k));
          await toggle(old);
          changes.push(old);
          row.retired++;
        }
        await toggle(key, arena, job.data);
        changes.push(key);
        row.added++;
        break;
      }
      for (const key of wanted) {
        if (pending.size >= 2) break;
        if (!details.has(key) && !pending.has(key)) request(key);
      }
      const { image, refresh } = await frame("reuse", true);
      row.refreshes += Number(refresh);
      history.push({ args, changes, hash: await digest(image), row });
    }
    rows.push(row);
  }
  for (const job of pending.values()) {
    await job.done;
    if (job.error) throw job.error;
    job.data.bitmap.close();
  }
  for (const key of details.keys()) await toggle(key);
  if (arena.stats.liveBytes) throw Error("Leaked streamed geometry");
  const { allocations, requests, peakBytes } = arena.stats;
  arena.trim();
  if (arena.stats.reservedBytes || allocations >= requests)
    throw Error("No arena reuse or failed trim");
  console.log("Ride arena", { allocations, requests, peakBytes, discarded });
  for (const [i, { args, changes, hash }] of history.entries()) {
    move(...args);
    for (const key of changes) await toggle(key, null);
    if ((await digest((await frame("all", true)).image)) !== hash)
      throw Error("Stream mismatch at " + i);
  }
  for (const key of details.keys()) await toggle(key);
  for (const { args, hash, row } of history) {
    move(...args);
    if ((await digest((await frame("all", true)).image)) !== hash)
      row.changed++;
  }
  if (!rows.some((r) => r.retired) || rows.some((r) => !r.changed))
    throw Error("No visible detail or no eviction");
  return rows;
}
