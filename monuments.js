import { monumentsIn } from "./domain/monuments.js";
import { localTile } from "./domain/grid.js";
import { raise, raze } from "./monument-draw.js";
import { sampleTile } from "./surface.js";
import { heightAt } from "./terrain.js";
import { uploadSlot } from "./uploads.js";

// Model the monuments of each tile once it is on the map, and drop them when
// it goes. A worker builds one tile at a time and retires when none is left.
export function gatherMonuments(scene, material, finishes) {
  const up = new Map(), queue = [];
  let worker, keys = new Map();
  const done = () => { queue.shift(); next(); };
  function next() {
    while (queue.length && !keys.has(queue[0])) up.delete(queue.shift());
    if (!queue.length) { worker?.terminate(); worker = null; return; }
    if (!worker) {
      worker = new Worker(new URL("./monument.worker.js", import.meta.url), { type: "module" });
      worker.onerror = () => { console.warn("Monuments unavailable", queue[0]); worker.terminate(); worker = null; done(); };
      worker.onmessage = receive;
    }
    const [key] = queue;
    worker.postMessage({ key, sites: monumentsIn(key), grid: sampleTile(...localTile(key), heightAt), finishes });
  }
  async function receive({ data: { key, mesh, finishes: grown } }) {
    finishes = grown;
    const { value } = material.uniforms.landmarkFinishes;
    value.image.data.set(finishes.palette);
    value.needsUpdate = true;
    // The job stays queued until it stands, or a tile arriving meanwhile
    // would find the queue idle and post it twice.
    await uploadSlot();
    // The tile may have gone while its monuments were being built.
    if (keys.has(key)) up.set(key, raise(scene, mesh, material, monumentsIn(key)));
    else up.delete(key);
    done();
  }
  return (wanted) => {
    keys = wanted;
    for (const [key, mesh] of up) if (mesh && !keys.has(key)) { raze(mesh, monumentsIn(key)); up.delete(key); }
    const idle = !queue.length;
    for (const key of keys.keys()) {
      if (up.has(key) || !monumentsIn(key).length) continue;
      up.set(key, null);
      queue.push(key);
    }
    if (idle && queue.length) next();
  };
}
