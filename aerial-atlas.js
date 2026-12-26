import { warmup } from "./presentation/warmup-state.js";
import { Mesh, ShaderMaterial, Vector3 } from "three";
import { lampsLit } from "./lighting.js";
import { linkCity } from "./optics.js";
import { litCompile } from "./lit-shader.js";
import { navigating } from "./uploads.js";
import { layoutOf } from "./presentation/pipelines.js";

// Safari has no idle callback. As long as this module asked for one, no iPhone ever drew
// the walls with the program for far away, and paid for the whole one in every pixel.
const whenIdle = (run) => globalThis.requestIdleCallback ? requestIdleCallback(run) : setTimeout(run, 200);
const noLonger = (ticket) => (globalThis.cancelIdleCallback ?? clearTimeout)(ticket);

// Keep the general material's source and defines intact. Close-up photo
// pages inherit both. Three includes the compile hook in its program key.
function aerial(shader) {
  litCompile(shader);
  shader.fragmentShader = "#define AERIAL_ATLAS\n" + shader.fragmentShader;
}

// The survey shader reads world-space positions directly. All close
// effects have faded by 625 m. Test the nearest point of the complete
// sheet, including roofs, instead of its centre or the map focus.
const eye = new Vector3();
function distant(box, view) {
  return box && box.distanceToPoint(eye.setFromMatrixPosition(view.matrixWorld)) > 627;
}
function hasDistantSheet(city, view) {
  for (const mesh of city)
    if (distant(mesh.geometry?.boundingBox, view)) return true;
  return false;
}

export function prepareAtlas(entry, renderer, camera, baseReady) {
  if ((entry.compact && !baseReady) || entry.atlasPending || !entry.city.length) return;
  if (camera.position.y < 627 && !hasDistantSheet(entry.city, camera)) return;
  entry.atlasPending = true;
  warmProgram(entry, renderer, camera, entry.city[0], false);
}

// Terrain is translated horizontally only. Its highest vertex bounds
// the distance to every fragment, including across station openings.
function highGround(view, source) {
  const u = source.material.uniforms;
  return u.daylight.value && !lampsLit() && view.matrixWorld.elements[13] > source.userData.high + 247 &&
    !u.coachCount.value && !u.shoreStrength.value;
}

// The program saves a tenth of a millisecond a frame but takes the driver two
// tenths of a second. That is worth it behind the title, not on a live map
// whose light has just changed.
let spared = false;
export const spareTerrainShader = () => { spared = true; };
export function prepareTerrainShader(entry, renderer, camera) {
  const source = entry.ground;
  if (spared || entry.compact || entry.groundPending || !source || !highGround(camera, source)) return;
  entry.groundPending = true;
  warmProgram(entry, renderer, camera, source, true);
}

function fromAbove({ defines, uniforms, vertexShader, fragmentShader, side }) {
  const material = new ShaderMaterial({ defines, uniforms, vertexShader, fragmentShader, side });
  material.onBeforeCompile = aerial;
  return material;
}

// The title draws these beforehand. Crossing 627 m for the first time stopped
// the map for 0.12 s, since a program that is only linked has no pipeline yet.
export function aerialSamples(entries) {
  const samples = new Map();
  for (const { ground, city, compact } of entries) for (const source of [!compact && ground, ...city ?? []]) {
    if (!source) continue;
    const { defines, fragmentShader } = source.material;
    const key = JSON.stringify(defines) + layoutOf(source.geometry) + fragmentShader;
    if (!samples.has(key)) samples.set(key, new Mesh(source.geometry, fromAbove(source.material)));
  }
  return [...samples.values()];
}

function warmProgram(entry, renderer, camera, source, terrain) {
  let disposed = false, warm, ticket;
  const owner = source.material;
  function release() {
    disposed = true;
    owner.removeEventListener("dispose", release);
    if (ticket !== undefined) noLonger(ticket);
    warm?.dispose();
    warm = null;
  }
  owner.addEventListener("dispose", release);
  ticket = whenIdle(() => {
    ticket = undefined;
    if (disposed) return;
    // The view can change between tile staging and the browser's idle turn.
    // Leave the tile eligible for a later request if no link was submitted.
    if (!warmup.complete || renderer.getRenderTarget() || globalThis.document?.hidden || navigating() ||
        (terrain ? !highGround(camera, source) :
          camera.position.y < 627 && !hasDistantSheet(entry.city, camera))) {
      release();
      if (terrain) entry.groundPending = false;
      else entry.atlasPending = false;
      return;
    }
    warm = fromAbove(source.material);
    try {
      const mesh = new Mesh(source.geometry, warm);
      linkCity(renderer, mesh, camera, entry.quality).then(() => warmup.rehearsed([mesh], () => {
        if (disposed) return;
        // Every sheet in a tile shares its program but has its own bounds.
        // Recheck the drawing camera, including reflections and camera cuts.
        for (const { material, geometry } of terrain ? [source] : entry.city) {
          const general = material.onBeforeCompile;
          const threshold = terrain ? 0 : material.uniforms.roofLimit.value + 627;
          material.onBeforeRender = (_, scene, view) => {
            const far = terrain
              ? highGround(view, source)
              : view.matrixWorld.elements[13] > threshold || distant(geometry?.boundingBox, view);
            const hook = far ? aerial : general;
            if (material.onBeforeCompile !== hook) {
              material.onBeforeCompile = hook;
              material.needsUpdate = true;
            }
          };
        }
      })).catch(release);
    } catch (error) {
      // A context loss or synchronous compile failure must leave the
      // normal survey program usable after the context is restored.
      release();
      console.warn("Aerial shader unavailable", error);
    }
  });
}
