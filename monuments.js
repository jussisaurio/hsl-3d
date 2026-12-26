import { dresses, monumentsIn } from "./domain/monuments.js";
import { stationSites } from "./domain/landmarks.js";
import { localTile } from "./domain/grid.js";
import { fullRange, raise, raze, razeFull } from "./monument-draw.js";
import { sampleTile } from "./surface.js";
import { heightAt } from "./terrain.js";
import { uploadSlot } from "./uploads.js";
import { outlines } from "./monument-outlines.js";

// The cathedral takes as much memory as half the other monuments of its tile,
// so it goes to the graphics card on its own. What dresses a surveyed house waits for it.
const batches = (tile) => {
  const sites = monumentsIn(tile), early = (site) => stationSites.includes(site);
  return [sites.filter(early), sites.filter((site) => !early(site) && !dresses(site)), sites.filter(dresses)];
};

// Outlines stand first and stay. From `opened` on, model the monuments of each
// tile once it is on the map, and drop them when it goes. A worker builds one
// batch at a time and retires when none is left.
// Of 19 MB in all models 4 MB are the light copies. Only those come with a tile. A
// full form is built when the eye comes near, a little before it is drawn, and goes
// when the eye has been away for a while. Until then neither page nor card holds it.
const ahead = fullRange + 280, behind = ahead + 300, patience = 15000;
export function gatherMonuments(scene, material, opened) {
  const up = new Map(), queue = [];
  const full = new Map(), eye = { x: Infinity, y: 0, z: 0 };
  let finishes, worker, keys = new Map(), ready = false;
  const range = ({ survey: { x, z } }) => Math.hypot(eye.x - x, eye.y, eye.z - z);
  const here = ({ key, sites }) => keys.has(key) && (keys.get(key) > 0 || !dresses(sites[0]));
  const forget = (job) => { if (job.near) full.delete(job.id); else up.delete(job.id); };
  const done = () => { queue.shift(); next(); };
  function next() {
    while (queue.length && (!here(queue[0]) || queue[0].near && range(queue[0].near) > behind)) forget(queue.shift());
    if (!queue.length) { worker?.terminate(); worker = null; return; }
    if (!worker) {
      worker = new Worker(new URL("./monument.worker.js", import.meta.url), { type: "module" });
      worker.onerror = () => { console.warn("Monuments unavailable", queue[0]?.key); worker.terminate(); worker = null;
        // Asked for again only when its tile returns. The light copy stands in.
        for (const one of full.values()) if (!one.mesh && queue[0]?.sites.includes(one.near)) one.failed = true;
        done();
      };
      worker.onmessage = receive;
    }
    const [{ key, sites, near }] = queue, wanted = near ? [near] : sites.filter((site) => !full.has(site.id) && range(site) < ahead);
    if (!near) for (const site of wanted) full.set(site.id, { key, near: site });
    worker.postMessage({ key, sites, grid: sampleTile(...localTile(key), heightAt), finishes, near: wanted.map(({ id }) => id), light: !near });
  }
  async function receive({ data: { light, full: models, finishes: grown } }) {
    const [job] = queue;
    finishes = grown;
    paint();
    // The job stays queued until it stands, or a tile arriving meanwhile
    // would find the queue idle and post it twice.
    if (light) {
      await uploadSlot();
      // The tile may have gone while its monuments were being built.
      if (here(job)) job.mesh = raise(scene, light, material, job.sites);
      else up.delete(job.id);
    }
    for (const model of models) {
      await uploadSlot();
      const id = model.parts[0].site, one = full.get(id);
      if (!one) continue;
      if (!here(job)) { full.delete(id); continue; }
      one.mesh = raise(scene, model, material, [one.near]);
      one.seen = performance.now();
    }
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
    for (const job of up.values())
      if (job.mesh && !here(job)) { raze(job.mesh, job.sites); up.delete(job.id); }
    for (const [id, { key, near, mesh, failed }] of full)
      if (!here({ key, sites: [near] }) && (mesh || failed)) { if (mesh) razeFull(mesh, near); full.delete(id); }
    if (!ready) return;
    const idle = !queue.length;
    for (const key of keys.keys()) for (const [n, sites] of batches(key).entries()) {
      const id = key + ":" + n;
      const job = { id, key, sites };
      if (!sites.length || up.has(id) || !here(job)) continue;
      up.set(id, job);
      queue.push(job);
    }
    if (idle && queue.length) next();
  }
  update.approach = ({ x, y, z }, now = performance.now()) => {
    Object.assign(eye, { x, y, z });
    if (!ready) return;
    const idle = !queue.length;
    for (const { key, sites, mesh } of up.values()) if (mesh) for (const near of sites) {
      const one = full.get(near.id), away = range(near);
      if (!one) {
        if (away > ahead) continue;
        const job = { id: near.id, key, sites: [near], near };
        full.set(near.id, job);
        queue.push(job);
      } else if (one.mesh) {
        if (away < behind) one.seen = now;
        else if (now - one.seen > patience) { razeFull(one.mesh, near); full.delete(near.id); }
      }
    }
    if (idle && queue.length) next();
  };
  // Models that are still on their way to the place of their outlines. A full form in
  // place of its light copy casts the same shadow, nothing waits for that.
  update.coming = () => queue.some((job) => !job.near);
  return update;
}
