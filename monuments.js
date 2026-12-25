import { monumentsIn } from "./domain/monuments.js";
import { stationSites } from "./domain/landmarks.js";
import { localTile } from "./domain/grid.js";
import { raise, raze } from "./monument-draw.js";
import { sampleTile } from "./surface.js";
import { heightAt } from "./terrain.js";
import { uploadSlot } from "./uploads.js";
import { outlines } from "./monument-outlines.js";

// The cathedral takes as much memory as half the other monuments of its tile,
// so it goes to the graphics card on its own.
const batches = (tile) => {
  const sites = monumentsIn(tile), early = (site) => stationSites.includes(site);
  return [sites.filter(early), sites.filter((site) => !early(site))].filter((batch) => batch.length);
};

// Outlines stand first and stay. From `opened` on, model the monuments of each
// tile once it is on the map, and drop them when it goes. A worker builds one
// batch at a time and retires when none is left.
export function gatherMonuments(scene, material, opened) {
  const up = new Map(), queue = [];
  let finishes, worker, keys = new Map(), ready = false;
  const done = () => { queue.shift(); next(); };
  function next() {
    while (queue.length && !keys.has(queue[0].key)) up.delete(queue.shift().id);
    if (!queue.length) { worker?.terminate(); worker = null; return; }
    if (!worker) {
      worker = new Worker(new URL("./monument.worker.js", import.meta.url), { type: "module" });
      worker.onerror = () => { console.warn("Monuments unavailable", queue[0]?.key); worker.terminate(); worker = null; done(); };
      worker.onmessage = receive;
    }
    const [{ key, sites }] = queue;
    worker.postMessage({ key, sites, grid: sampleTile(...localTile(key), heightAt), finishes });
  }
  async function receive({ data: { mesh, finishes: grown } }) {
    const [job] = queue;
    finishes = grown;
    paint();
    // The job stays queued until it stands, or a tile arriving meanwhile
    // would find the queue idle and post it twice.
    await uploadSlot();
    // The tile may have gone while its monuments were being built.
    if (keys.has(job.key)) job.mesh = raise(scene, mesh, material, job.sites);
    else up.delete(job.id);
    if (job.sites.includes(stationSites[0])) performance.mark("hsl-landmarks");
    performance.mark("hsl-monuments");
    done();
  }
  const paint = () => {
    const { value } = material.uniforms.landmarkFinishes;
    value.image.data.set(finishes.palette);
    value.needsUpdate = true;
  };
  // They hold every landmark's place and skyline.
  outlines().then((found) => {
    finishes = found.finishes;
    paint();
    raise(scene, found.part, material, found.sites);
    performance.mark("hsl-outlines");
  }).catch((error) => console.warn("Monument outlines unavailable", error)).then(() => opened).then(() => { ready = true; update(keys); });
  function update(wanted) {
    keys = wanted;
    for (const { id, key, sites, mesh } of up.values())
      if (mesh && !keys.has(key)) { raze(mesh, sites); up.delete(id); }
    if (!ready) return;
    const idle = !queue.length;
    for (const key of keys.keys()) for (const [n, sites] of batches(key).entries()) {
      const id = key + ":" + n;
      if (up.has(id)) continue;
      const job = { id, key, sites };
      up.set(id, job);
      queue.push(job);
    }
    if (idle && queue.length) next();
  }
  // Models that are still on their way to the place of their outlines.
  update.coming = () => queue.length > 0;
  return update;
}
