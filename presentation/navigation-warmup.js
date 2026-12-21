import { stopRadius, stopPreparationRange } from "../domain/street.js";
import { linkCity } from "../optics.js";
import { primeHiddenMesh } from "../prime-mesh.js";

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
  field,
  stops,
  signals,
  atlas,
  photos,
}) {
  const jobs = new Set();
  const materials = new Map();
  let ticket,
    generation = 0,
    scanning = false,
    scanned = false,
    stopsReady = false;

  function cancel() {
    generation++;
    if (ticket !== undefined) host.cancelIdleCallback?.(ticket);
    ticket = undefined;
    jobs.clear();
    materials.clear();
    scanning = false;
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

  function prime(mesh) {
    const current = currentView();
    primeHiddenMesh(renderer, scene, camera, mesh, (draw) => {
      if (current())
        offer(() => {
          if (attached(mesh)) draw();
        });
    });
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

  function crowd(batches) {
    if (!host.requestIdleCallback || !allowed() || !parallel()) return;
    for (const mesh of batches) materials.set(mesh.material, mesh);
    if (materials.size) offer(linkNext);
  }

  const parallel = () => renderer.extensions.has("KHR_parallel_shader_compile");
  function scan() {
    if (scanning || scanned) return;
    if (!parallel()) {
      scanned = true;
      return;
    }
    const panes = template();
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
      offer(cabins);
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

  function imagery(deadline) {
    if (deadline.timeRemaining() < 4) return;
    const { x, z, distance } = view();
    if (distance < 1750) photos(x, z, distance, currentView());
  }

  function sample(now, rate, targetRate) {
    if (!allowed()) return cancel();
    if (now > 1500 && (!stopsReady || !atlas.prepared || !scanned))
      offer(overview);
    if (!compact && now > 5000 && rate >= 11 && targetRate === 12)
      offer(imagery);
  }

  return { cancel, sample, crowd, start: () => offer(cabins) };
}
