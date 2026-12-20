import { tileSize, stationTile } from "./domain/grid.js";
import { descentForecast, motionForecast, pageLookahead } from "./page-lookahead.js";
import { clipSurvey, setSurveyCuts } from "./survey-view.js";
import { compileCity } from "./optics.js";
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

function updateCuts(entry, state, dirty) {
  invalidateSun();
  setSurveyCuts(entry.city, state.active, dirty);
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
  updateCuts(entry, state);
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

// Retain the distinct flat shader across page evictions. Start linking
// alongside the first fetch so a reverse pinch cannot expose a cold program.
const flatPrograms = new WeakMap();
function prepareFlat(entry, renderer, camera) {
  if (!camera || !renderer?.extensions?.has("WEBGL_provoking_vertex") ||
      !renderer.extensions.has("KHR_parallel_shader_compile")) return;
  const source = entry.city[0];
  if (!flatPrograms.has(source)) {
    const { uniforms, defines, side, vertexShader, fragmentShader } = source.material;
    const material = new T.ShaderMaterial({
      uniforms, defines: { ...defines, DETAIL_FLAT: 1 }, side, vertexShader, fragmentShader,
    });
    source.material.addEventListener("dispose", () => {
      flatPrograms.delete(source);
      material.dispose();
    });
    const mesh = new T.Mesh(source.geometry, material);
    flatPrograms.set(source, compileCity(renderer, mesh, camera, entry.quality).then(() => {
      if (renderer.properties.has(material))
        renderer.properties.get(material).currentProgram?.getUniforms();
    }).catch(() => {}));
  }
  return flatPrograms.get(source);
}

async function loadPage(entry, state, page, renderer, camera) {
  const pending = preparePage(entry, state, page, renderer, camera);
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
async function preparePage(entry, state, page, renderer, camera) {
  const program = prepareFlat(entry, renderer, camera);
  const task = ahead.take(page);
  const [data, blob] = (task && await task) || await readPair(page, state);
  if (!state.wanted.has(page) || state.controller.signal.aborted) return;
  const { image: bitmap, mesh: prepared } = await decodeMap(
    blob,
    entry.compact ? { resizeWidth: 1536, resizeQuality: "high" } : {},
    {
      page: { source: data, key: page.key, flat: !!program },
      signal: state.controller.signal,
    },
  );
  if (prepared.indices) await program;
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
  if (prepared.indices) g.setIndex(new T.BufferAttribute(prepared.indices, 1));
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
    defines: g.index ? { ...source.defines, DETAIL_FLAT: 1 } : source.defines,
    vertexShader: source.vertexShader,
    fragmentShader: source.fragmentShader,
  });
  const mesh = new T.Mesh(g, material);
  mesh.userData.refitWalls = clipSurvey(mesh, prepared.boxes);
  if (g.index) {
    // Limit first-corner shading to this mesh, including any extra
    // visibility ranges. Other flat attributes expect WebGL defaults.
    const before = mesh.onBeforeRender, after = mesh.onAfterRender;
    mesh.onBeforeRender = function(renderer, scene, camera, geometry, material, group) {
      before.call(this, renderer, scene, camera, geometry, material, group);
      const pv = renderer.extensions.get("WEBGL_provoking_vertex");
      pv.provokingVertexWEBGL(pv.FIRST_VERTEX_CONVENTION_WEBGL);
    };
    mesh.onAfterRender = function(renderer, scene, camera, geometry, material, group) {
      try {
        after.call(this, renderer, scene, camera, geometry, material, group);
      } finally {
        const pv = renderer.extensions.get("WEBGL_provoking_vertex");
        pv.provokingVertexWEBGL(pv.LAST_VERTEX_CONVENTION_WEBGL);
      }
    };
  }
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
  updateCuts(entry, state, dirty);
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
  get(entry.key === stationTile ? "index.json" : entry.key + ".json", state)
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

const virtual = { matrixWorld: new T.Matrix4() },
  rotated = new T.Frustum(),
  work = new T.Matrix4();
const box = new T.Box3(),
  foreground = new T.Vector3();
export function updateCityDetail(entry, x, z, distance, camera, frustum, renderer) {
  if (!entry.city?.length) return;
  const centre = entry.key === stationTile;
  const extent = centre ? 390 : 480;
  const dx = x - (entry.x ?? 0) * tileSize,
    dz = z - (entry.y ?? 0) * tileSize;
  const margin = Math.hypot(
    Math.max(-dx, dx - tileSize, 0),
    Math.max(-dz, dz - tileSize, 0),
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
  // At street height a page whose bounds enclose the camera may have
  // no visible walls. Use the same section grid as the harbour view.
  const harbour = x > 550 && z > 670;
  const street = !harbour && entry.compact && distance <= 30 &&
    eye && eye.x >= 0 && eye.z >= 0 && eye.x < tileSize && eye.z < tileSize;
  // Keep the normal street and aerial rankings when the horizon is offscreen.
  const scan =
    centre &&
    eye &&
    frustum &&
    distance < 120 &&
    eye.y < 22 &&
    Math.abs(camera.matrixWorld.elements[9]) < 0.32 &&
    (harbour || street);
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
    scan && state.sections ? frontage(state.sections, camera, street) : null;
  ranked = true;
  const priority = rankPages(entry,state,x,z,distance,camera,frustum,centre,margin,visible);
  state.wanted = new Set(priority.map((p) => p.page));
  const dirty = new Set();
  retirePages(state, dirty);
  if (dirty.size) updateCuts(entry, state, dirty);
  if (!centre && !state.blockPhotos) {
    for (const mesh of state.active.values()) {
      if (blockPages.has(mesh.name)) {
        state.blockPhotos = entry.key;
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
    if (future && (!scan || street) && margin === 0) {
      // Rotate both the lens offset and the view around the vehicle.
      // This scratch view is only used below the aerial roof-ranking range.
      const turn = future.turn && distance < 112 && camera && frustum;
      if (turn) {
        const m = virtual.matrixWorld.makeTranslation(future.x, 0, future.z)
          .multiply(work.makeRotationY(future.turn))
          .multiply(work.makeTranslation(-x, 0, -z))
          .multiply(camera.matrixWorld);
        rotated.setFromProjectionMatrix(work.copy(m).invert().premultiply(camera.projectionMatrix));
      }
      const dx = future.dx ?? future.x - x;
      const dz = future.dz ?? future.z - z;
      const upcoming = visible && street
        ? frontage(state.sections, camera, true, turn ? virtual.matrixWorld : camera.matrixWorld,
            turn ? 0 : dx, turn ? 0 : dz)
        : null;
      const predicted = turn
        ? rankPages(entry, state, future.x, future.z, distance, virtual, rotated, centre, margin, upcoming)
        : rankPages(entry, state, future.x, future.z, future.distance ?? distance,
            camera, frustum, centre, margin, upcoming, dx, dz, future.dy ?? 0);
      const incoming = predicted.find(p => !state.active.has(p.page));
      if (incoming) offer = {state,page:incoming.page};
    }
    return;
  }
  ahead.demand(true);
  state.loading = true;
  loadPage(entry, state, next.page, renderer, camera)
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

function rankPages(entry,state,x,z,distance,camera,frustum,centre,margin,visible,shiftX=0,shiftZ=0,shiftY=0) {
  // Translate the page boxes into the current frustum. During a dive
  // the projected eye height also changes where the near ray hits a roof.
  let roofWeight = 0;
  const height = camera && distance > 112 ? camera.position.y + shiftY : 0;
  if (frustum && distance > 112 && height > 38) {
    const eye = camera.position;
    foreground.set(0, -0.93, 0.5).unproject(camera).sub(eye);
    if (foreground.y < 0) {
      foreground.multiplyScalar((22 - height) / foreground.y).add(eye);
      roofWeight =
        T.MathUtils.smoothstep(distance, 112, 175) *
        (1 - T.MathUtils.smoothstep(height, 142, 250));
    }
  }
  const candidates = [];
  for (const [id, page] of state.pages.entries()) {
    if (state.failed.has(page)) continue;
    const [a, b, c, d] = page.bounds;
    const gap = Math.hypot(
      Math.max(a - x, 0, x - c),
      Math.max(b - z, 0, z - d),
    );
    // Retain loaded pages as the target crosses a block boundary.
    const bias = state.active.has(page)
      ? centre ? 32 : 12 + 20 * T.MathUtils.smoothstep(distance, 24, 60)
      : 0;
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
        box.min.set(a-shiftX, -2-shiftY, b-shiftZ);
        box.max.set(c-shiftX, 60-shiftY, d-shiftZ);
        if (frustum.intersectsBox(box)) {
          const forward = camera.matrixWorld.elements;
          // A street viewer can stand five metres from a wall. Looking
          // 132 m ahead gave the far side of the block its photo slot.
          const ahead = centre ? 132 : 35 + 97 * T.MathUtils.smoothstep(distance, 24, 126);
          const px = x - forward[8] * ahead,
            pz = z - forward[10] * ahead;
          const lookGap = Math.hypot(
            Math.max(a - px, 0, px - c),
            Math.max(b - pz, 0, pz - d),
          );
          bonus =
            (1 - T.MathUtils.smoothstep(distance, 60, 175)) *
            (67 + Math.max(0, 157 - lookGap) * 1.32);
          if (!centre && distance < 60) {
            // Test the first few metres too. At a tile seam the nearest
            // frontage can be entirely behind the longer probe.
            // Predicted turn views carry only the transformed world matrix.
            const u = forward[12] + shiftX - forward[8] * 5;
            const v = forward[14] + shiftZ - forward[10] * 5;
            const nearGap = Math.hypot(Math.max(a-u,0,u-c), Math.max(b-v,0,v-d));
            bonus += 74 * (1 - T.MathUtils.smoothstep(nearGap, 0, 9)) *
              (1 - T.MathUtils.smoothstep(distance, 24, 60));
          }
        }
      }
      // A low aerial camera can sit over an entirely different block
      // from its target. Sample the foreground ray at typical roof height
      // and reserve detail for the nearest visible roof under that ray.
      if (roofWeight > 0) {
        box.min.set(a-shiftX, -shiftY, b-shiftZ);
        box.max.set(c-shiftX, 48-shiftY, d-shiftZ);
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
        : 105 * (1 - T.MathUtils.smoothstep(Math.min(c - a, d - b), 10, 105)) *
          // A narrow seam can contain the entire street-facing wall.
          (bonus && distance < 60 ? T.MathUtils.smoothstep(gap, 6, 32) : 1);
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

const descent = descentForecast(), predict = motionForecast(), ahead = pageLookahead();
let future, offer, ranked, deferred;
export function beginPrediction(now,x,z,distance,ride,path,fly,stream,time) {
  ranked = false;
  offer = future = null;
  const network = navigator.connection;
  if (now < 5000 || distance > 300 || globalThis.document?.hidden || !navigator.onLine ||
      network?.saveData || (network?.effectiveType && network.effectiveType !== "4g") ||
      (network?.downlink && network.downlink < 5)) return;
  // Deferred ranking costs one tile tick before a second confirmation.
  // Recover that lead for free movement. Rides use their route horizon.
  const lead = deferred ? 1.05 : .85;
  const pan = predict(now,x,z,ride,path,lead,stream,time);
  // Longer descents cross several page boundaries. Keep the lookahead
  // short so releasing W does not fetch a distant block.
  future = descent(now,x,z,distance,fly,.55) ?? pan;
  // At cruise speed a deferred scan can skip a whole street. Refresh
  // only page selection on the intervening tick, keeping uploads paced.
  if(fly && pan && future===pan && Math.hypot(pan.x-x,pan.z-z)>60*lead) {
    const k=.66/lead;
    pan.x=x+(pan.x-x)*k;
    pan.z=z+(pan.z-z)*k;
    return true;
  }
}
export function finishPrediction(now) {
  deferred = !!future && !ranked;
  ahead.update(now,offer?.state,offer?.page,readPair,deferred,future?.fast);
  offer = future = null;
}
