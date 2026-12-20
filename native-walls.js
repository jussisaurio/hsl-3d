import files from "./asset-index.js";
import { assetFetch as fetch } from "./asset-url.js";
import { retireSurplus } from "./visibility.js";
import { updateWindows, disposeWindows } from "./rooms.js";
import * as T from "three";
import { decodeMap } from "./decode-map.js";
import { uploadSlot } from "./uploads.js";

const metadata = new WeakMap();

// Keep a single set of positions and normals. Material groups partition
// exactly the original triangles. Always derive UVs from the original
// interleaved buffer to prevent drift over repeated entry and eviction.
export function bindWalls(mesh, loaded) {
  const g = mesh.geometry;
  let original = metadata.get(mesh);
  if (!original) {
    if (!loaded.length) return;
    original = {
      material: mesh.material,
      uv: g.attributes.uv,
      corners: g.index?.array.slice(),
    };
    metadata.set(mesh, original);
    const count = original.uv.count;
    if (!g.index) {
      g.setIndex(
        new T.BufferAttribute(
          count > 65535 ? new Uint32Array(count) : new Uint16Array(count),
          1,
        ).setUsage(T.DynamicDrawUsage),
      );
    }
    g.setAttribute(
      "uv",
      new T.BufferAttribute(new Float32Array(count * 2), 2).setUsage(
        T.DynamicDrawUsage,
      ),
    );
  }
  g.clearGroups();
  const corners = original.corners;
  const count = corners?.length ?? original.uv.count;
  const indices = g.index.array,
    uv = g.attributes.uv;
  const slots = new Uint8Array(count / 3);
  const materials = [original.material];
  for (const { group, material } of loaded) {
    const slot = materials.length;
    materials.push(material);
    for (const [first, n, s, t, u, v] of group.spans) {
      slots.fill(slot, first / 3, (first + n) / 3);
      for (let i = first; i < first + n; i++) {
        const id = corners ? corners[i] : i;
        uv.setXY(
          id,
          original.uv.getX(id) * s + u,
          original.uv.getY(id) * t + v,
        );
      }
    }
  }
  const offsets = new Uint32Array(materials.length);
  for (const slot of slots) offsets[slot] += 3;
  let start = 0;
  offsets.forEach((size, i) => {
    if (size) g.addGroup(start, size, i);
    offsets[i] = start;
    start += size;
  });
  for (let i = 0; i < count; i += 3) {
    const slot = slots[i / 3],
      j = offsets[slot];
    for (let k = 0; k < 3; k++) {
      const id = corners ? corners[i + k] : i + k;
      indices[j + k] = id;
      if (!slot) uv.setXY(id, original.uv.getX(id), original.uv.getY(id));
    }
    offsets[slot] += 3;
  }
  mesh.userData.refitWalls?.();
  uv.needsUpdate = g.index.needsUpdate = true;
  // Retain buffers until the mesh itself is disposed. A detached GPU
  // attribute is no longer reachable by Three's geometry disposal hook.
  mesh.material = loaded.length ? materials : original.material;
}

const rays = [];
for (const y of [-0.8, -0.4, 0, 0.4, 0.8])
  for (const x of [-0.96, -0.68, -0.34, 0, 0.34, 0.68, 0.96])
    rays.push({ x, y, ray: new T.Ray(), hit: null, d: 0 });
const box = new T.Box3(),
  point = new T.Vector3();
// Screen-space visibility votes approximate the first wall seen along
// each ray. This avoids spending the close-up budget on inner courtyards.
export function rankWalls(candidates, camera, frustum, reach = 105) {
  const eye = camera.position;
  for (const r of rays) {
    r.ray.origin.copy(eye);
    r.ray.direction.set(r.x, r.y, 0.5).unproject(camera).sub(eye).normalize();
    r.hit = null;
    r.d = reach;
  }
  for (const item of candidates) {
    item.score = 0;
    for (const span of item.group.spans) {
      box.min.fromArray(span, 6);
      box.max.fromArray(span, 9);
      if (!frustum.intersectsBox(box) || box.distanceToPoint(eye) > reach)
        continue;
      for (const r of rays) {
        if (!r.ray.intersectBox(box, point)) continue;
        const d = point.distanceTo(eye);
        if (d >= r.d) continue;
        r.hit = item;
        r.d = d;
      }
    }
  }
  for (const { hit, d, x, y } of rays)
    if (hit) hit.score += (1 - 0.35 * x * x - 0.21 * y * y) / (14 + d);
  for (const r of rays) r.hit = null;
  for (const item of candidates) if (item.material) item.score *= 1.24;
  return candidates
    .filter((i) => i.score > 0)
    .sort((a, b) => b.score - a.score);
}

function release(item) {
  const texture = item.material.uniforms.photo.value;
  texture.image.close();
  texture.dispose();
  item.material.dispose();
  item.material = null;
}

function apply(mesh, items) {
  bindWalls(
    mesh,
    items.filter((i) => i.material),
  );
}

export function forgetWalls(mesh, state) {
  disposeWindows(mesh);
  const items = mesh.userData.wallGroups;
  if (!items) return;
  bindWalls(mesh, []);
  for (const item of items) {
    item.wanted = false;
    state?.residentWalls?.delete(item);
    state?.wantedWalls?.delete(item);
    if (item.material) release(item);
  }
  delete mesh.userData.wallGroups;
}

async function resource(name, state) {
  const res = await fetch("/city/walls/" + name, {
    signal: AbortSignal.any([
      state.controller.signal,
      AbortSignal.timeout(15000),
    ]),
  });
  if (!res.ok) throw Error(name + " " + res.status);
  return res;
}
function settleWalls(state, dirty) {
  retireSurplus(state.residentWalls, state.wantedWalls, (item) => {
    release(item);
    state.residentWalls.delete(item);
    dirty.add(item.mesh);
  });
  for (const mesh of dirty) apply(mesh, mesh.userData.wallGroups);
}

async function load(item, state, compact) {
  const blob = await (await resource(item.group.key + ".webp", state)).blob();
  if (!item.wanted) return;
  const image = await decodeMap(
    blob,
    compact && item.group.width > 1024
      ? { resizeWidth: 1024, resizeQuality: "high" }
      : {},
    { signal: state.controller.signal },
  );
  await uploadSlot();
  if (!item.wanted || state.controller.signal.aborted) {
    image.close();
    return;
  }
  const texture = new T.Texture(image);
  texture.flipY = false;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  const mesh = item.mesh;
  const source = metadata.get(mesh)?.material ?? mesh.material;
  item.material = new T.ShaderMaterial({
    uniforms: { ...source.uniforms, photo: { value: texture } },
    side: source.side,
    defines: source.defines,
    vertexShader: source.vertexShader,
    fragmentShader: source.fragmentShader,
  });
  state.residentWalls.add(item);
  settleWalls(state, new Set([mesh]));
}

export function updateWalls(state, compact, distance, camera, frustum) {
  if (!camera || !frustum) return;
  // A camera just above the ferry can be hundreds of metres from
  // every visible wall. Use actual page bounds for room and photo LOD.
  const range = (mesh) => {
    const geometry = mesh.geometry;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    return Math.max(
      distance,
      geometry.boundingBox.distanceToPoint(camera.position),
    );
  };
  // An oblique aerial view can project a whole apartment block at
  // several pixels per metre. Reuse the street photo slots for only
  // the closest visible elevations, keeping room geometry independent.
  const aerial = camera.position.y >= 28 && distance > 105;
  const reach = aerial ? (compact ? 194 : 263) : 105;
  if (!state.wallIndex) {
    if (
      distance > reach + 1 ||
      state.requestedWalls ||
      ![...state.active.values()].some((mesh) => range(mesh) <= reach + 1)
    )
      return;
    state.requestedWalls = true;
    resource(state.blockPhotos ? (files ? state.blockPhotos + ".json" : "blocks.json") : "index.json", state)
      .then((r) => r.json())
      .then((data) => {
        if (state.blockPhotos && files) {
          Object.assign(files, data.photos);
          state.wallIndex = data.groups;
        } else state.wallIndex = data;
      })
      .catch((e) => {
        if (!state.controller.signal.aborted)
          console.warn("Native wall unavailable", e);
      });
    return;
  }
  const list = [];
  for (const mesh of state.active.values()) {
    const groups = state.wallIndex[mesh.name];
    if (!groups) continue;
    if (!state.blockPhotos) updateWindows(mesh, range(mesh));
    if (!mesh.userData.wallGroups) {
      const n =
        mesh.geometry.index?.count ?? mesh.geometry.attributes.position.count;
      if (
        !groups.every((g) =>
          g.spans.every(
            ([first, size]) =>
              first >= 0 &&
              size > 0 &&
              first + size <= n &&
              first % 3 === 0 &&
              size % 3 === 0,
          ),
        )
      )
        continue;
      mesh.userData.wallGroups = groups.map((group) => ({ mesh, group }));
    }
    for (const item of mesh.userData.wallGroups)
      if (!item.failed) list.push(item);
  }
  if (!list.length) return;
  const selected =
    distance < reach + 23
      ? rankWalls(list, camera, frustum, reach).slice(
          0,
          compact ? 2 : aerial ? 3 : 5,
        )
      : [];
  state.wantedWalls = new Set(selected);
  state.residentWalls = new Set();
  for (const item of list) {
    item.wanted = state.wantedWalls.has(item);
    if (item.material) state.residentWalls.add(item);
  }
  settleWalls(state, new Set());
  if (state.wallBusy) return;
  const next = selected.find((item) => !item.material);
  if (!next) return;
  state.wallBusy = true;
  load(next, state, compact)
    .catch((error) => {
      if (!state.controller.signal.aborted) {
        next.failed = true;
        console.warn("Native wall unavailable", error);
      }
    })
    .finally(() => {
      state.wallBusy = false;
    });
}
