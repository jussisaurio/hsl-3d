import { coaches } from "../domain/coach.js";
import { drawOrder } from "../domain/draw-order.js";
import * as T from "three";
import { vehicleProfiles } from "../domain/fleet-assets.js";
import { detail } from "../domain/fleet-detail.js";
import { fleetCapacity, vehicleInstances } from "../fleet-instances.js";
import { mirrorRadius } from "../fleet-envelope.js";
import { indexVehicle, unpackVehicle } from "../fleet-buffers.js";
import { warmup } from "./warmup-state.js";

// Only a cabin is cut into carriages. Its code comes behind the title, not on the way down.
const carriageView = () => import("../carriage-view.js");
warmup.opened.then(carriageView).catch(() => {});

// Keep empty batches available for one initial upload. Subsequent empty
// draws hide the batch before Three sorts and binds materials.
export function warmBatch(mesh) {
  mesh.frustumCulled = false;
  mesh.count = 0;
  mesh.geometry.attributes.position.onUpload(() => {
    mesh.userData.resident = true;
  });
}

function configure(mesh, mode, near, body, glass) {
  vehicleInstances(mesh, mode, near, mesh.glazing);
  mesh.userData.mode = mode;
  if (mesh.glazing) mesh.glazing.userData.mode = mode;
  const profile = vehicleProfiles[mode];
  if (profile.deck) mesh.layers.enable(2);
  if (profile.family === "coach") {
    mesh.scale.x = -1;
    if (mesh.glazing) mesh.glazing.scale.x = -1;
  }
  // Workers measure both parts before transferring their geometry.
  // The synchronous opening fallback has no worker packet.
  mesh.userData.mirrorRadius = Math.max(
    body?.mirrorRadius ?? mirrorRadius(mesh.geometry.attributes, coaches[mode]),
    mesh.glazing
      ? (glass?.mirrorRadius ??
          mirrorRadius(mesh.glazing.geometry.attributes, coaches[mode]))
      : 0,
  );
  warmBatch(mesh);
}

function variant({ vertexShader, fragmentShader, uniforms, defines }, flag) {
  return new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    defines: { ...defines, [flag]: 1 },
  });
}

// Pending programs and partial meshes never appear in the render list.
// A successful publication is also the only signal the camera needs.
export function fleetBatches({ scene, paint, link, furnish, load = () => import("../vehicle-model.js") }) {
  const active = new Map(),
    pending = new Set(),
    unseen = new Set(),
    shells = new Map(),
    stored = new Map();
  const key = (mode, tier) => mode + ":" + tier;
  // A cabin that a film has yet to rehearse leaves the vehicle its exterior.
  function has(mode, tier) {
    const mesh = active.get(key(mode, tier));
    return !!mesh && !warmup.holds(mesh.material);
  }
  // Whether the near body, which a deck belongs to, is there. Asks for it as well.
  function deckReady(mode) {
    const id = key(mode, detail.exterior);
    batch(mode, detail.exterior);
    return active.has(id) && !unseen.has(id);
  }
  function offerShell({ kind, mode, parts }) {
    const tier = kind === "opening" ? detail.distant : detail.exterior;
    const id = key(mode, tier);
    if (!active.has(id) && !shells.has(id)) shells.set(id, parts.body);
  }
  // The worker normally delivers every shell. Without it, fetch the models
  // and build them here. Until then a distant body stands in, or nothing.
  let model, loading;
  function standIn(mode) {
    loading ??= load().then((module) => { model = module.model; }, (error) => {
      console.warn("Vehicle models unavailable", error);
      setTimeout(() => { loading = undefined; }, 15000);
    });
    return farBody(mode);
  }
  const farBody = (mode) => active.get(key(mode, detail.distant)) ??
    (shells.has(key(mode, detail.distant)) ? batch(mode, detail.distant) : undefined);
  function batch(mode, tier) {
    const id = key(mode, tier);
    const resident = active.get(id);
    if (resident) return unseen.has(id) ? farBody(mode) ?? resident : resident;
    if (tier === detail.interior)
      throw Error("Cabin still unavailable: " + mode);
    const near = tier === detail.exterior;
    const packet = shells.get(id);
    if (!packet && !model) return standIn(mode);
    const material = paint(mode, near);
    const geometry = packet
      ? unpackVehicle(packet)
      : indexVehicle(model(mode, near));
    const mesh = new T.InstancedMesh(geometry, material, fleetCapacity);
    try {
      configure(mesh, mode, near, packet);
      mesh.userData.distant = !near;
      // The picture of a chosen vehicle draws the same shape in full.
      if (geometry.userData.ends) {
        mesh.onBeforeRender = () => geometry.setDrawRange(0, geometry.userData.shown ?? Infinity);
        mesh.onAfterRender = () => geometry.setDrawRange(0, Infinity);
      }
      scene.add(mesh);
      active.set(id, mesh);
      shells.delete(id);
      // The body for afar stands in until this one can be drawn.
      const far = near && farBody(mode);
      if (!far) return mesh;
      unseen.add(id);
      const seen = () => { unseen.delete(id); };
      Promise.resolve(link(mesh)).then(seen, seen);
      return far;
    } catch (error) {
      mesh.removeFromParent();
      mesh.dispose();
      geometry.dispose();
      throw error;
    }
  }

  // The inside of a kind that nobody is near: its shape and its light leave the card. Its
  // paint and programs stay, so that it is soon there again.
  function store(mode) {
    const id = key(mode, detail.interior), mesh = active.get(id);
    if (!mesh) return false;
    active.delete(id);
    stored.set(id, mesh);
    mesh.parent.removeFromParent();
    mesh.dispose();
    for (const { geometry } of [mesh, mesh.glazing]) geometry.dispose();
    mesh.material.uniforms.cabLight?.value?.dispose();
    return true;
  }

  async function install({ mode, parts, layout }) {
    const id = key(mode, detail.interior);
    if (active.has(id) || pending.has(id)) return;
    pending.add(id);
    const staging = new T.Group(), before = stored.get(id);
    const resources = [];
    function own(resource) {
      resources.push(resource);
      return resource;
    }
    let timer;
    try {
      const rail = vehicleProfiles[mode].carriage;
      const base = paint(mode, true);
      const body = own(unpackVehicle(parts.body));
      const pane = own(unpackVehicle(parts.glass));
      const material = before?.material ?? own(variant(base, rail ? "CARRIAGE" : "CABIN"));
      const transparent = before?.glazing.material ?? own(variant(base, "GLAZING"));
      transparent.transparent = true;
      transparent.depthWrite = false;
      transparent.side = T.DoubleSide;
      transparent.forceSinglePass = true;

      const mesh = before ?? own(new T.InstancedMesh(body, material, fleetCapacity));
      const glass = before?.glazing ?? own(new T.InstancedMesh(pane, transparent, 1));
      mesh.geometry = body;
      glass.geometry = pane;
      mesh.userData.resident = false;
      // Seats and walls hide most of the street. Draw them before it.
      mesh.renderOrder = -4;
      glass.frustumCulled = false;
      glass.renderOrder = drawOrder.cabinGlass;
      glass.count = 0;
      mesh.glazing = glass;
      if (!before) mesh.loadLight = furnish?.()?.(mode, material, transparent, layout);
      configure(mesh, mode, true, parts.body, parts.glass);
      if (parts.body.boxes) (await carriageView()).clipCarriage(mesh, parts.body.boxes, coaches[mode]);
      staging.add(mesh, glass);

      await Promise.race([
        link(staging),
        new Promise((_, reject) => {
          timer = setTimeout(
            () => reject(Error("Cabin link timed out: " + mode)),
            30000,
          );
        }),
      ]);
      await warmup.rehearsed([mesh, glass]);
      scene.add(staging);
      stored.delete(id);
      active.set(id, mesh);
    } catch (error) {
      staging.removeFromParent();
      for (const resource of resources.reverse()) resource.dispose();
      throw error;
    } finally {
      clearTimeout(timer);
      pending.delete(id);
    }
  }
  return { batch, has, deckReady, offerShell, install, store, values: () => active.values() };
}
