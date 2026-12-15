import { motionForecast, pageLookahead } from "./page-lookahead.js";
import { clipSurvey } from "./survey-view.js";
import { stagePhoto } from "./ortho.js";
import { assetFetch as fetch, prepareDetailIndex } from "./asset-url.js";
import { retireSurplus } from "./visibility.js";
import { bookshopPrint, installBookshop, shopPage } from "./kirjatalo.js";
import { balconyPage, balconies } from "./balconies.js";
import districtOpenings from "./district-openings.json" with { type: "json" };
import blocks from "./block-pages.json" with { type: "json" };
import { updateWindows } from "./rooms.js";
import { frontage, decodeSections } from "./sightlines.js";
import { updateWalls, forgetWalls } from "./native-walls.js";
import { decodeMap } from "./decode-map.js";
import { retainZoom, uploadSlot } from "./uploads.js";
import { invalidateSun } from "./sunlight.js";
import * as T from "three";

// Each detail page replaces specific triangle ranges from the base atlases.
// Reuse one index buffer per atlas so no duplicate surface is ever drawn.
function rebuildIndex(entry, state, dirty) {
  invalidateSun();
  const skip = entry.city.map(() => []);
  for (const page of state.active.keys()) {
    for (const [part, start, n] of page.ranges)
      skip[part].push([start, start + n]);
  }
  for (let i = 0; i < skip.length; i++) {
    if (dirty && !dirty.has(i)) continue;
    const g = entry.city[i].geometry;
    if (!skip[i].length && !g.userData.original) continue;
    const source = g.userData.original ??= g.index.array.slice();
    const hidden = skip[i].sort((a,b) => a[0]-b[0]);
    g.userData.hidden = hidden;
    let p = 0, k = 0;
    for (const range of hidden) {
      const [start,end] = range;
      g.index.array.set(source.subarray(k,start),p);
      p += start-k;
      range[2] = p;
      k = end;
    }
    g.index.array.set(source.subarray(k),p);
    p += source.length-k;
    g.index.needsUpdate = true;
    g.setDrawRange(0, p);
  }
}

function release(mesh, state) {
  forgetWalls(mesh, state);
  mesh.userData.releaseShop?.();
  const ledges = mesh.userData.balconies;
  if (ledges) {
    ledges.removeFromParent();
    ledges.geometry.dispose();
    ledges.material.dispose();
    ledges.dispose();
  }
  mesh.removeFromParent();
  mesh.geometry.dispose();
  const photo = mesh.material.uniforms.photo.value;
  photo.image.close();
  photo.dispose();
  mesh.material.dispose();
}

export function disposeCityDetail(entry) {
  const state = entry.detailPhotos;
  if (!state) return;
  entry.detailPhotos = null;
  ahead.discard(state);
  state.controller.abort();
  for (const mesh of state.active.values()) release(mesh, state);
  state.active.clear();
  rebuildIndex(entry, state);
}

async function get(path, state, speculative) {
  const response = await fetch("/city/detail/" + path, {
    priority: speculative ? "low" : "auto",
    signal: AbortSignal.any([
      ...(speculative ? [speculative] : []),
      state.controller.signal,
      AbortSignal.timeout(12000),
    ]),
  });
  if (!response.ok) throw Error(path + " HTTP " + response.status);
  return response;
}

function retirePages(state, dirty) {
  retireSurplus(state.active, state.wanted, page => {
    release(state.active.get(page), state);
    state.active.delete(page);
    for (const [i] of page.ranges) dirty.add(i);
  });
}

async function loadPage(entry, state, page, renderer) {
  const pending = preparePage(entry, state, page, renderer);
  const print = page.key === shopPage ? bookshopPrint() : undefined;
  let result;
  try {
    result = await pending;
  } finally {
    // Failed or retired pages never transfer ownership to the mesh.
    if (!result?.prepared.bookshop) print?.ink.value?.dispose();
  }
  if (result) installPage(entry, state, page, result, print);
}

function readPair(page, state, signal) {
  return Promise.all([
    get(page.key + ".bin", state, signal).then((r) => r.blob()),
    get(page.key + ".webp", state, signal).then((r) => r.blob()),
  ]);
}
async function preparePage(entry, state, page, renderer) {
  const task = ahead.take(page);
  const [data, blob] = (task && await task) || await readPair(page, state);
  if (!data.size || data.size % 60)
    throw Error("Invalid city detail page");
  if (!state.wanted.has(page) || state.controller.signal.aborted) return;
  const { image: bitmap, mesh: prepared } = await decodeMap(
    blob,
    entry.compact ? { resizeWidth: 1536, resizeQuality: "high" } : {},
    { source: data, key: page.key, centre: entry.key === "9327-4742" },
  );
  await uploadSlot();
  if (!state.wanted.has(page) || state.controller.signal.aborted) {
    bitmap.close();
    return;
  }
  const photo = new T.Texture(bitmap);
  photo.flipY = false;
  photo.anisotropy = 4;
  photo.needsUpdate = true;
  if (renderer && bitmap.width >= 2048 &&
      !await stagePhoto(renderer, photo, state.controller.signal, () => state.wanted.has(page))) return;
  return { prepared, photo };
}

function installPage(entry, state, page, { prepared, photo }, print) {
  const g = new T.BufferGeometry();
  const { vertices, bookshop, normals, min, max, center, radius } = prepared;
  const b = new T.InterleavedBuffer(vertices, 5);
  g.setAttribute("position", new T.InterleavedBufferAttribute(b, 3, 0));
  g.setAttribute("uv", new T.InterleavedBufferAttribute(b, 2, 3));
  g.setAttribute("normal", new T.BufferAttribute(normals, 3));
  g.boundingBox = new T.Box3(new T.Vector3(...min), new T.Vector3(...max));
  g.boundingSphere = new T.Sphere(new T.Vector3(...center), radius);
  // Retain the same uniform objects for lighting, terrain and shadows.
  const source = entry.city[0].material;
  const material = new T.ShaderMaterial({
    uniforms: { ...source.uniforms, roofLimit: { value: max[1] }, photo: { value: photo } },
    side: source.side,
    defines: source.defines,
    vertexShader: source.vertexShader,
    fragmentShader: source.fragmentShader,
  });
  const mesh = new T.Mesh(g, material);
  clipSurvey(mesh, prepared.boxes);
  mesh.layers.enable(1);
  mesh.name = page.key;
  if (bookshop)
    mesh.userData.releaseShop = installBookshop(mesh, source.uniforms.grain, print);
  if (page.key === balconyPage) {
    const ledges = balconies(source.uniforms.grain);
    mesh.userData.balconies = ledges;
    mesh.add(ledges);
  }
  state.active.set(page, mesh);
  entry.group.add(mesh);
  const dirty = new Set(page.ranges.map(([i]) => i));
  retirePages(state, dirty);
  rebuildIndex(entry, state, dirty);
}

const blockPages = new Set(blocks);
function start(entry) {
  prepareDetailIndex();
  const state = (entry.detailPhotos = {
    active: new Map(),
    wanted: new Set(),
    controller: new AbortController(),
    loading: false,
    failed: new Set(),
  });
  get(entry.key === "9327-4742" ? "index.json" : entry.key + ".json", state)
    .then((r) => r.json())
    .then((pages) => {
      if (
        !pages.every((p) =>
          p.ranges.every(
            ([i, s, n]) =>
              n > 0 &&
              s >= 0 &&
              s + n <= entry.city[i]?.geometry.index.count,
          ),
        )
      )
        throw Error("Stale city detail manifest");
      state.pages = pages;
    })
    .catch((e) => {
      if (!state.controller.signal.aborted)
        console.warn("Base municipal imagery only", e);
    });
  return state;
}

const box = new T.Box3(),
  foreground = new T.Vector3();
export function updateCityDetail(entry, x, z, distance, camera, frustum, renderer) {
  if (!entry.city?.length) return;
  const centre = entry.key === "9327-4742";
  const extent = centre ? 390 : 480;
  const dx = x - (entry.x ?? 0) * 1216,
    dz = z - (entry.y ?? 0) * 1216;
  const margin = Math.hypot(
    Math.max(-dx, dx - 1216, 0),
    Math.max(-dz, dz - 1216, 0),
  );
  if (distance > extent + 100 && margin < 340 && retainZoom()) return;
  if (distance > extent + 100 || margin > 190) {
    disposeCityDetail(entry);
    return;
  }
  if (!entry.detailPhotos && (distance > extent || margin > 155)) return;
  const state = entry.detailPhotos || start(entry);
  if (!state.pages) return;
  const eye = camera?.position;
  // Only horizontal, low views can see distant walls across the harbour.
  // Keep the normal street and aerial rankings when the horizon is offscreen.
  const scan =
    centre &&
    eye &&
    frustum &&
    distance < 120 &&
    eye.y < 22 &&
    Math.abs(camera.matrixWorld.elements[9]) < 0.32 &&
    x > 550 &&
    z > 670;
  if (scan && !state.sectionsRequested) {
    state.sectionsRequested = true;
    get("sections.bin", state)
      .then((r) => decodeSections(r, state.pages))
      .then((grid) => {
        state.sections = grid;
      })
      .catch(() => {
        if (!state.controller.signal.aborted)
          console.warn("Using distance-based city detail");
      });
  }
  const visible =
    scan && state.sections ? frontage(state.sections, camera) : null;
  let roofWeight = 0;
  if (camera && frustum && distance > 112 && camera.position.y > 38) {
    const eye = camera.position;
    foreground.set(0, -0.93, 0.5).unproject(camera).sub(eye);
    if (foreground.y < 0) {
      foreground.multiplyScalar((22 - eye.y) / foreground.y).add(eye);
      roofWeight =
        T.MathUtils.smoothstep(distance, 112, 175) *
        (1 - T.MathUtils.smoothstep(eye.y, 142, 250));
    }
  }
  const priority = rankPages(entry,state,x,z,distance,camera,frustum,centre,margin,visible,roofWeight);
  state.wanted = new Set(priority.map((p) => p.page));
  const dirty = new Set();
  retirePages(state, dirty);
  if (dirty.size) rebuildIndex(entry, state, dirty);
  if (!centre && !state.blockPhotos) {
    for (const mesh of state.active.values()) {
      if (blockPages.has(mesh.name)) {
        state.blockPhotos = true;
        break;
      }
    }
  }
  if (centre || state.blockPhotos)
    updateWalls(state, entry.compact, distance, camera, frustum);
  if (eye) {
    for (const mesh of state.active.values()) {
      if (!districtOpenings[mesh.name]) continue;
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      updateWindows(
        mesh,
        Math.max(distance, mesh.geometry.boundingBox.distanceToPoint(eye)),
        eye,
      );
    }
  }
  if (state.loading) return;
  const next = priority.find((p) => !state.active.has(p.page));
  if (!next) {
    if (future && !scan && margin === 0) {
      const predicted = rankPages(entry,state,future.x,future.z,distance,camera,frustum,centre,margin,null,roofWeight,future.x-x,future.z-z);
      const incoming = predicted.find(p => !state.active.has(p.page));
      if (incoming) offer = {state,page:incoming.page};
    }
    return;
  }
  ahead.demand(true);
  state.loading = true;
  loadPage(entry, state, next.page, renderer)
    .catch((e) => {
      if (!state.controller.signal.aborted) {
        state.failed.add(next.page);
        console.warn("Using base municipal detail", e);
      }
    })
    .finally(() => {
      ahead.demand(false);
      state.loading = false;
    });
}

function rankPages(entry,state,x,z,distance,camera,frustum,centre,margin,visible,roofWeight,shiftX=0,shiftZ=0) {
  const candidates = [];
  for (const [id, page] of state.pages.entries()) {
    if (state.failed.has(page)) continue;
    const [a, b, c, d] = page.bounds;
    const gap = Math.hypot(
      Math.max(a - x, 0, x - c),
      Math.max(b - z, 0, z - d),
    );
    // Retain loaded pages as the target crosses a block boundary.
    const bias = state.active.has(page) ? 32 : 0;
    const coverage = visible?.get(id) || 0;
    if (coverage >= 3) {
      // A large projected frontage can warrant more texels than a narrow
      // building behind the viewer. Retain the same total page budget.
      // Concentrated pages (a single long hall, for example) have
      // more facade detail per texel than an entire city block.
      const density =
        1 +
        0.64 * (1 - T.MathUtils.smoothstep(Math.min(c - a, d - b), 55, 138));
      candidates.push({ score: -130 - coverage * 11 * density - bias, page });
    } else if (gap - bias < 225) {
      // Street-level views need the facing block across the square before
      // any nearby geometry behind the camera. Keep a margin during turns.
      let bonus = 0;
      if (camera && frustum && distance < 175) {
        box.min.set(a-shiftX, -2, b-shiftZ);
        box.max.set(c-shiftX, 60, d-shiftZ);
        if (frustum.intersectsBox(box)) {
          const forward = camera.matrixWorld.elements;
          const px = x - forward[8] * 132,
            pz = z - forward[10] * 132;
          const lookGap = Math.hypot(
            Math.max(a - px, 0, px - c),
            Math.max(b - pz, 0, pz - d),
          );
          bonus =
            (1 - T.MathUtils.smoothstep(distance, 60, 175)) *
            (67 + Math.max(0, 157 - lookGap) * 1.32);
        }
      }
      // A low aerial camera can sit over an entirely different block
      // from its target. Sample the foreground ray at typical roof height
      // and reserve detail for the nearest visible roof under that ray.
      if (roofWeight > 0) {
        box.min.set(a-shiftX, 0, b-shiftZ);
        box.max.set(c-shiftX, 48, d-shiftZ);
        if (frustum.intersectsBox(box)) {
          const u = foreground.x+shiftX, v = foreground.z+shiftZ;
          const gapToRoof = Math.hypot(
            Math.max(a - u, 0, u - c),
            Math.max(b - v, 0, v - d),
          );
          bonus +=
            roofWeight * 166 * (1 - T.MathUtils.smoothstep(gapToRoof, 0, 72));
        }
      }
      // Many district pages are slivers from the far side of the tile
      // boundary. A metre of clipped roof should not outrank a whole block.
      const sliver = centre
        ? 0
        : 105 * (1 - T.MathUtils.smoothstep(Math.min(c - a, d - b), 10, 105));
      const radial = Math.hypot((a + c) * 0.5 - x, (b + d) * 0.5 - z);
      candidates.push({
        score: gap - bias + radial * 0.15 - bonus + sliver,
        page,
      });
    }
  }
  // District pages cover larger blocks. Keep a single neighbour across a
  // seam and reduce decoded texture memory on small devices.
  const limit = centre
    ? entry.compact
      ? 2
      : 4
    : entry.compact || margin > 0
      ? 1
      : 2;
  return candidates.sort((a, b) => a.score - b.score).slice(0, limit);
}

const predict = motionForecast(), ahead = pageLookahead();
let future, offer;
export function beginPrediction(now,x,z,distance,ride,path) {
  offer = future = null;
  const network = navigator.connection;
  if (now < 5000 || distance > 300 || globalThis.document?.hidden || !navigator.onLine ||
      network?.saveData || (network?.effectiveType && network.effectiveType !== "4g") ||
      (network?.downlink && network.downlink < 5)) return;
  future = predict(now,x,z,ride,path);
}
export function finishPrediction(now) {
  ahead.update(now,offer?.state,offer?.page,readPair);
  offer = future = null;
}
