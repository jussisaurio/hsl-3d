import { shipWash } from "./ais-wash.js";
import * as T from "three";
import { shipMaterial, paintFor } from "./ship-material.js";
import { freshAIS, maxVessels } from "./ais-data.js";
import { shipClass, nearFerry, shipFix, shipPose } from "./ais-motion.js";
import { hullGeometry } from "./ais-hull.js";

// Every visible instance is tied to a measured AIS fix and a dimensional
// record. The roofscape, paint, glazing, wakes and deck lights are simulated.
export function createShips(scene, project) {
  const tracks = new Map(),
    buckets = new Map(),
    staticData = new Map(),
    ferries = [];
  const mat = shipMaterial(),
    transform = new T.Object3D(),
    tint = new T.Color();
  const group = new T.Group();
  scene.add(group);
  const wash = shipWash();
  group.add(wash.mesh);
  function batch(kind, near) {
    const key = kind + (near ? 1 : 0);
    let b = buckets.get(key);
    if (b) return b;
    const data = hullGeometry(kind, near);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(data.positions, 3));
    g.setAttribute("finish", new T.BufferAttribute(data.finish, 4));
    g.setIndex(new T.BufferAttribute(data.indices, 1));
    const mesh = new T.InstancedMesh(g, mat, maxVessels);
    mesh.layers.enable(2);
    mesh.frustumCulled = false;
    mesh.count = 0;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    group.add(mesh);
    b = {
      mesh,
      instances: [],
      length: data.length,
      width: data.beam,
      airDraft: data.airDraft,
    };
    buckets.set(key, b);
    return b;
  }
  function onLocation(fix) {
    let t = tracks.get(fix.mmsi);
    if (!t) {
      if (tracks.size >= maxVessels) return;
      t = { visible: false, meta: staticData.get(fix.mmsi) };
      tracks.set(fix.mmsi, t);
    }
    shipFix(t, fix, project);
  }
  function onMetadata(meta) {
    if (staticData.size >= maxVessels * 2)
      staticData.delete(staticData.keys().next().value);
    staticData.set(meta.mmsi, meta);
    const t = tracks.get(meta.mmsi);
    if (t) t.meta = meta;
  }
  function update(camera, vehicles, now = Date.now() / 1000) {
    if (!tracks.size) return;
    wash.mesh.count = 0;
    ferries.length = 0;
    for (const v of vehicles) if (v.mode === "ferry") ferries.push(v);
    for (const { mesh } of buckets.values()) mesh.count = 0;
    const eye = camera.position;
    for (const [id, t] of tracks) {
      t.visible = false;
      if (!t.fix || !freshAIS(t.fix, now)) {
        tracks.delete(id);
        continue;
      }
      const m = t.meta;
      if (!m) continue;
      if (t.model !== m) {
        t.model = m;
        t.kind = shipClass(m, id);
        t.length = m.length;
        t.width = m.width;
        t.changed = true;
      }
      if (!t.kind || !shipPose(t, now) || nearFerry(t, ferries)) continue;
      const dist = Math.hypot(eye.x - t.x, eye.y, eye.z - t.z);
      if (dist > Math.min(8000, Math.max(1500, t.length * 80))) continue;
      t.near = dist < Math.max(250, t.length * 6) * (t.near ? 1.18 : 1);
      const { mesh, instances, length, width, airDraft } = batch(t.kind, t.near);
      const scale = t.length / length,
        sy = Math.sqrt((scale * t.width) / width);
      const phase = now * 1.1 + (id % 149);
      t.airDraft = airDraft * sy;
      transform.scale.set(t.width / width, sy, scale);
      // Small craft bob and roll on the chop; a liner hardly stirs.
      const lively = Math.min(1, 26 / t.length);
      transform.position.set(t.x, (0.03 + 0.09 * lively) * Math.sin(phase), t.z);
      transform.rotation.set(
        ((0.08 + 0.5 * lively) * Math.cos(phase)) / t.length,
        (-t.angle * Math.PI) / 180,
        ((0.054 + 0.24 * lively) * Math.sin(0.71 * phase)) / t.width,
        "YXZ",
      );
      transform.updateMatrix();
      instances[mesh.count] = t;
      mesh.setMatrixAt(mesh.count, transform.matrix);
      // Restrained colours, without implying an operator or exact livery.
      tint.fromArray(paintFor(id));
      mesh.setColorAt(mesh.count++, tint);
      t.visible = true;
      wash.add(t, dist);
    }
    wash.finish();
    for (const { mesh } of buckets.values()) {
      mesh.visible = mesh.count > 0;
      if (mesh.visible) {
        mesh.instanceMatrix.needsUpdate = true;
        mesh.instanceColor.needsUpdate = true;
      }
    }
  }
  // Only test taps, never pointer motion. Recompute the aggregate sphere
  // here because instancing does not invalidate it when the fleet moves.
  function pick(camera, x, y, blocked) {
    if (!tracks.size) return;
    const ray = new T.Raycaster();
    ray.setFromCamera({ x, y }, camera);
    ray.near = camera.near;
    ray.far = camera.far;
    const hits = [];
    let track, point;
    for (const { mesh, instances } of buckets.values()) {
      if (!mesh.visible || !mesh.count) continue;
      mesh.computeBoundingSphere();
      hits.length = 0;
      mesh.raycast(ray, hits);
      for (const hit of hits) {
        if (hit.distance >= ray.far || hit.point.y < 0) continue;
        ray.far = hit.distance;
        track = instances[hit.instanceId];
        point = hit.point;
      }
    }
    if (track?.visible && !blocked?.(camera.position, point)) return track;
  }
  function clear() {
    tracks.clear();
    staticData.clear();
    wash.mesh.count = 0;
    wash.finish();
    for (const { mesh } of buckets.values()) {
      mesh.count = 0;
      mesh.visible = false;
    }
  }
  function dispose() {
    clear();
    group.removeFromParent();
    for (const { mesh } of buckets.values()) {
      mesh.geometry.dispose();
      mesh.dispose();
    }
    buckets.clear();
    mat.dispose();
    wash.dispose();
  }
  return { tracks, onLocation, onMetadata, update, pick, clear, dispose };
}
