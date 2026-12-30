import { stopRadius, stopPreparationRange } from "../domain/street.js";
import { linkCity } from "../optics.js";
import { primeHiddenMesh } from "../prime-mesh.js";
import { sendAhead } from "./tile-binding.js";

// Each overview owns its speculative work. A camera cut, input or suspension
// retires the whole queue, including continuations of outstanding GL links.
export function navigationWarmup({
  host = window,
  allowed,
  view,
  compact,
  stationReady,
  saveData,
  scene,
  camera,
  renderer,
  template,
  cabins,
  offered = () => undefined,
  expect,
  field,
  stops,
  signals,
  atlas,
}) {
  const jobs = new Set();
  const materials = new Map();
  let ticket,
    generation = 0,
    scanning = false,
    scanned = false,
    stopsReady = false,
    awaited,
    since;

  function cancel() {
    generation++;
    if (ticket !== undefined) host.cancelIdleCallback?.(ticket);
    ticket = undefined;
    jobs.clear();
    materials.clear();
    scanning = false;
    awaited = undefined;
  }

  function schedule() {
    if (ticket !== undefined || !jobs.size) return;
    const owner = generation;
    ticket = host.requestIdleCallback((deadline) => {
      if (owner !== generation) return;
      ticket = undefined;
      if (!allowed()) return cancel();
      if (deadline.timeRemaining() > 2) {
        const job = jobs.values().next().value;
        jobs.delete(job);
        try {
          job(deadline);
        } finally {
          schedule();
        }
      } else schedule();
    });
  }

  function offer(job) {
    if (!host.requestIdleCallback || !allowed()) return;
    jobs.add(job);
    schedule();
  }

  function currentView() {
    const owner = generation;
    return () => owner === generation && allowed();
  }

  // Once the first picture is ready there may be a few quiet frames still
  // under the title. The opening never waits for these jobs.
  function beforeReveal({ covered, sheltersReady, shelters, company, sun }) {
    const current = currentView();
    function queue(work) {
      if (!current() || !covered()) return;
      offer(function attempt(deadline) {
        if (!covered()) return;
        if (deadline.didTimeout || deadline.timeRemaining() < 4) return offer(attempt);
        const { x, z } = view();
        work(x, z);
      });
    }
    // Send the nearest signal mesh before the first street frame.
    // It remains detached until the camera actually reaches it.
    queue((x, z) => signals.prepare(x, z, mesh => {
      try { sendAhead(renderer, camera, [mesh]); }
      catch (error) { console.warn("Signal preview unavailable", error); }
    }));
    if (!saveData()) queue(company);
    if (sun) queue(() => sun(renderer, scene, queue));
    Promise.resolve(sheltersReady).then(() => queue(shelters));
  }

  function prime(mesh) {
    const current = currentView();
    primeHiddenMesh(renderer, scene, camera, mesh, (draw) => {
      if (current())
        offer(() => {
          if (attached(mesh)) draw();
        });
    }, view().quality);
  }

  function attached(object) {
    for (let node = object.parent; node; node = node.parent)
      if (node === scene) return true;
    return false;
  }

  function linkNext() {
    const [material, object] = materials.entries().next().value;
    materials.delete(material);
    if (materials.size) offer(linkNext);
    else if (scanning) {
      scanning = false;
      scanned = true;
    }
    if (
      object.material !== material ||
      renderer.properties.has(material) ||
      (!attached(object) && object !== template())
    )
      return;
    const current = currentView();
    // linkCity restores and releases its temporary target synchronously.
    // No target survives into a later idle callback, even on a failed link.
    try {
      linkCity(renderer, object, camera, view().quality, scene)
        .then(() => {
          if (
            current() &&
            object.material === material &&
            (attached(object) || object === template()) &&
            renderer.properties.has(material)
          )
            renderer.properties.get(material).currentProgram?.getUniforms();
        })
        .catch(() => {});
    } catch {
      // The normal draw path can still compile after a context restore.
    }
  }

  function crowd(batches, underTitle = false) {
    // On the first dive the distant figures appear before the navigation
    // idle queue can run. Upload their buffers without showing the actors.
    if (underTitle && sendAhead(renderer, camera, batches)) return;
    if (!host.requestIdleCallback || !allowed()) return;
    for (const mesh of batches) materials.set(mesh.material, mesh);
    if (materials.size) offer(linkNext);
  }

  function scan() {
    if (scanning || scanned) return;
    const panes = template();
    // Its module may still be on the way. The next overview asks again.
    if (!panes) return;
    materials.set(panes.material, panes);
    const shaders = new Set();
    function enqueue(object) {
      const m = object.material;
      if (
        !object.isMesh ||
        object.children.length ||
        !m?.isMaterial ||
        renderer.properties.has(m)
      )
        return;
      if (m.isShaderMaterial) {
        const key =
          m.vertexShader +
          m.fragmentShader +
          JSON.stringify(m.defines) +
          !!object.isInstancedMesh +
          !!object.instanceColor +
          m.side;
        if (shaders.has(key)) return;
        shaders.add(key);
      }
      materials.set(m, object);
    }
    const instanced = (o) =>
      o.isInstancedMesh || o.geometry?.isInstancedBufferGeometry;
    for (const child of scene.children) if (instanced(child)) enqueue(child);
    scene.traverse((object) => {
      if (object.parent !== scene || !instanced(object)) enqueue(object);
    });
    scanning = true;
    offer(linkNext);
  }

  function overview(deadline) {
    const { x, z, distance, now } = view();
    if (compact && !stationReady() && now < 9500) return;
    if (distance >= stopRadius && distance < stopPreparationRange) {
      if (!compact) field(deadline);
      if (!scanned && !scanning) offer(scan);
      signals.warm(x, z, prime);
      if (!compact) offer(cabins);
      if (!stopsReady) {
        const mesh = stops(renderer, x, z, distance);
        if (mesh) {
          stopsReady = true;
          prime(mesh);
        }
        return;
      }
    }
    if (!atlas.prepared) atlas.warm(saveData());
  }

  // One tap from the button "Ride this tram" one sits inside, so a phone gets that one
  // inside once the map has rested with the offer for a second. It only starts a worker,
  // so it needs no idle time, which not every browser tells.
  function awaitRide(now) {
    const mode = offered();
    if (mode !== awaited) {
      awaited = mode;
      since = now;
    } else if (mode && now - since >= 1000) expect(mode);
  }

  function sample(now) {
    if (!allowed()) return cancel();
    if (compact) awaitRide(now);
    if (now > 1500 && (!stopsReady || !atlas.prepared || !scanned))
      offer(overview);
  }

  return {
    cancel, sample, crowd, beforeReveal,
    // A phone sends for the one it offers, see awaitRide, and for others when somebody
    // comes near or picks one: together they are 8 MB on the card.
    start: () => { if (!compact) offer(cabins); },
  };
}
