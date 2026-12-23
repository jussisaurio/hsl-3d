import { monumentsIn } from "./domain/monuments.js";
import { localTile } from "./domain/grid.js";
import { raise, finishTexture } from "./landmarks.js";
import { sampleTile } from "./surface.js";
import { heightAt } from "./terrain.js";
import { uploadSlot } from "./uploads.js";

// Model the monuments of each tile once it is on the map. A worker builds
// one at a time and retires when the queue is empty.
export function gatherMonuments(scene, monumentMaterial, shared) {
  const known = new Set(), queue = [];
  let worker, material, finishes;
  function next() {
    if (!queue.length) { worker?.terminate(); worker = null; return; }
    const { site, key } = queue[0];
    if (!worker) {
      worker = new Worker(new URL("./monument.worker.js", import.meta.url), { type: "module" });
      worker.onerror = () => { console.warn("Monument unavailable", queue.shift()?.site.id); worker?.terminate(); worker = null; next(); };
      worker.onmessage = receive;
    }
    worker.postMessage({ id: site.id, grid: sampleTile(...localTile(key), heightAt), finishes });
  }
  async function receive({ data }) {
    const { mesh } = data;
    finishes = data.finishes;
    // Keep the job queued until it stands, or a tile arriving meanwhile
    // would find the queue idle and post it twice.
    const { site } = queue[0];
    await uploadSlot();
    if (material) {
      const { image } = material.uniforms.landmarkFinishes.value;
      image.data.set(finishes.palette);
      material.uniforms.landmarkFinishes.value.needsUpdate = true;
    } else material = monumentMaterial({ ...shared, landmarkFinishes: finishTexture(finishes.palette.slice()) });
    raise(scene, mesh, material, site);
    queue.shift();
    next();
  }
  return (keys) => {
    const idle = !queue.length;
    for (const key of keys) {
      if (known.has(key)) continue;
      known.add(key);
      for (const site of monumentsIn(key)) queue.push({ site, key });
    }
    if (idle && queue.length) next();
  };
}
