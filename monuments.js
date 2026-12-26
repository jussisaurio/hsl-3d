import { batches, formPath } from "./presentation/landmark-files.js";
import { dresses } from "./domain/monuments.js";
import { stationSites } from "./domain/landmarks.js";
import { fullRange, raise, raze, razeFull } from "./monument-draw.js";
import { workerErrors } from "./infrastructure/worker-errors.js";
import { assetFetch } from "./asset-url.js";
import { uploadSlot } from "./uploads.js";
import { outlines } from "./monument-outlines.js";

// Outlines stand first and stay. From `opened` on, fetch the monuments of each
// tile once it is on the map, and drop them when it goes. They come ready made from
// tools/bake-monuments.js; a worker unpacks one file at a time and retires when none is left.
// Of 21 MB in all models 3 MB are the light copies. Only those come with a tile. A
// full form comes a little before it is drawn, or when the eye is on its way there, and
// goes when the eye has been away for a while. Until then neither page nor card holds it.
const ahead = 1.2 * fullRange, behind = 1.3 * fullRange, patience = 15000;
// Where the eye gets in this time at its present pace counts as well. A faster eye
// was set down somewhere else, metres in a millisecond.
const foresight = 2500, fastest = 4;
// A flight across the map says where it ends, and it takes 3.4 s at most. The goal
// lapses a little later, also when somebody breaks the flight off.
const heading = 5000;
// A file that did not arrive is asked for again after this. The outline or the light copy stands in.
const pause = 10000, longest = 30000;
async function fetchForm(id) {
  const response = await assetFetch(formPath(id), { signal: AbortSignal.timeout(longest) });
  if (!response.ok) throw Error("Landmark " + id + " " + response.status);
  return response.arrayBuffer();
}
export function gatherMonuments(scene, material, opened) {
  // Batches and full forms that are asked for or stand, by their file.
  const up = new Map(), full = new Map(), queue = [], eye = { x: Infinity, y: 0, z: 0, at: -Infinity }, way = { x: 0, y: 0, z: 0 };
  let goal, finishes, worker, working = false, keys = new Map(), ready = false;
  // The nearest that the eye comes to a landmark on the stretch before it, or at its goal.
  const range = ({ survey }) => {
    const x = eye.x - survey.x, z = eye.z - survey.z, long = way.x ** 2 + way.y ** 2 + way.z ** 2;
    const t = long ? Math.min(1, Math.max(0, -(x * way.x + eye.y * way.y + z * way.z) / long)) : 0;
    const near = Math.hypot(x + t * way.x, eye.y + t * way.y, z + t * way.z);
    return goal ? Math.min(near, Math.hypot(goal.x - survey.x, goal.y, goal.z - survey.z)) : near;
  };
  const here = ({ key, sites }) => keys.has(key) && (keys.get(key) > 0 || !dresses(sites[0]));
  const wanted = (job) => here(job) && !(job.near && range(job.near) > behind);
  const forget = (job) => (job.near ? full : up).delete(job.id);
  // The next one is on its way while this one is unpacked.
  const bytesOf = (job) => {
    if (!job.bytes) (job.bytes = fetchForm(job.id)).catch(() => {});
    return job.bytes;
  };
  function unpack(bytes) {
    worker ??= new Worker(new URL("./monument.worker.js", import.meta.url), { type: "module" });
    return new Promise((resolve, reject) => {
      workerErrors(worker, () => { worker.terminate(); worker = null; reject(Error("Landmark worker failed")); });
      worker.onmessage = ({ data }) => data.error ? reject(Error(data.error)) : resolve(data);
      worker.postMessage({ bytes, finishes }, [bytes]);
    });
  }
  async function place(job) {
    const bytes = bytesOf(job);
    if (queue[1] && wanted(queue[1])) bytesOf(queue[1]);
    const { mesh, finishes: grown } = await unpack(await bytes);
    finishes = grown;
    paint();
    await uploadSlot();
    // The tile may have gone meanwhile.
    if (!wanted(job)) return forget(job);
    job.mesh = raise(scene, mesh, material, job.sites);
    job.seen = performance.now();
    if (job.sites.includes(stationSites[0])) performance.mark("hsl-landmarks");
    performance.mark("hsl-monuments");
  }
  async function work() {
    if (working) return;
    working = true;
    // The job stays queued until it stands, or a tile arriving meanwhile
    // would find the queue idle and post it twice.
    for (; queue.length; queue.shift()) {
      // What the eye comes nearest to goes first. A full form is only asked for once its light
      // copy stands, and one that is near does not wait for the light copies of far blocks.
      const nearest = new Map(queue.map((job) => [job, Math.min(...job.sites.map(range))]));
      queue.sort((a, b) => nearest.get(a) - nearest.get(b) || 0);
      const [job] = queue;
      if (!wanted(job)) { forget(job); continue; }
      try { await place(job); } catch (error) {
        console.warn("Landmark unavailable", job.id, error);
        job.again = performance.now() + pause;
      }
      job.bytes = undefined;
    }
    worker?.terminate();
    worker = null;
    working = false;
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
  function update(tiles) {
    keys = tiles;
    for (const job of [...up.values(), ...full.values()]) if ((job.mesh || job.again) && !here(job)) {
      if (job.mesh) job.near ? razeFull(job.mesh, job.near) : raze(job.mesh, job.sites);
      forget(job);
    }
    if (!ready) return;
    for (const key of keys.keys()) for (const job of batches(key)) {
      if (up.has(job.id) || !here(job)) continue;
      up.set(job.id, job);
      queue.push(job);
    }
    work();
  }
  // Where the eye will stand when a flight that begins now is over.
  update.heads = ({ x, y, z }, now = performance.now()) => { goal = { x, y, z, until: now + heading }; };
  update.approach = ({ x, y, z }, now = performance.now()) => {
    if (now > goal?.until) goal = undefined;
    const took = now - eye.at, far = Math.hypot(x - eye.x, y - eye.y, z - eye.z);
    const share = took > 0 && took < 250 && far < fastest * took ? foresight / took : 0;
    Object.assign(way, share ? { x: share * (x - eye.x), y: share * (y - eye.y), z: share * (z - eye.z) } : { x: 0, y: 0, z: 0 });
    Object.assign(eye, { x, y, z, at: now });
    if (!ready) return;
    for (const jobs of [up, full]) for (const job of jobs.values()) if (now > job.again) {
      job.again = undefined;
      queue.push(job);
    }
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
    if (queue.length) work();
  };
  // Models that are still on their way to the place of their outlines. A full form in
  // place of its light copy casts the same shadow, nothing waits for that.
  update.coming = () => queue.some((job) => !job.near);
  return update;
}
