import * as T from "three";
import { sky, skyEpoch } from "./lighting.js";
import { heightAt, terrainReady } from "./terrain.js";
import { tileSize } from "./domain/grid.js";
import { linkPasses } from "./presentation/program-ready.js";
import { invalidateAerial } from "./aerial-cache.js";
import { compactDevice } from "./device.js";
import { crownLayer, crownRay, crownSample } from "./crown-shade.js";
import { fieldColumns, fieldLevels, fieldSizes, afterCity, lightField } from "./light-field.js";
import { cut } from "./lit-shader.js";

// Three steps, spread over frames: draw the city from above, sweep the
// shadow of every roof along the sun, then gather sky and bounced light for
// each cell of the volume. The last two repeat when the sun has moved.

// Metres across. It grows with the height of the view.
let size = fieldSizes[0];
// A phone solves the same area at half the resolution.
let fieldTexels = 2048, fieldCells = 512;
// Mirrored, so that rows count from north to south like the world's z.
const above = new T.OrthographicCamera(-1, 1, -1, 1, 1, 600);
above.layers.set(1);
above.up.set(0, 0, -1);
// The shadows of crowns, which vegetation.js puts on a layer of their own.
const crowns = above.clone();
crowns.layers.set(crownLayer);
const heights = new T.MeshBasicMaterial({ side: T.DoubleSide });
heights.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader.replace("void main() {", "varying float altitude;\nvoid main() {")
    .replace("#include <project_vertex>", `#include <project_vertex>
    altitude = 400. + mvPosition.z;`);
  shader.fragmentShader = "varying float altitude;\nvoid main(){gl_FragColor=vec4(altitude,0.,0.,1.);}";
};
const half = (options) => new T.WebGLRenderTarget(fieldTexels, fieldTexels, {
  format: T.RedFormat, type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter,
  depthBuffer: false, ...options,
});
const triangle = new T.BufferGeometry();
triangle.setAttribute("position", new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const vertexShader = "varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";
function pass(fragmentShader, uniforms) {
  const mesh = new T.Mesh(triangle, new T.ShaderMaterial({
    vertexShader, fragmentShader, uniforms, depthTest: false, depthWrite: false,
  }));
  mesh.frustumCulled = false;
  return mesh;
}
// As many heights along each side as the kernel in city-gather.js reads.
const grid = 65;
const ground = new T.DataTexture(new Uint16Array(grid * grid), grid, grid, T.RedFormat, T.HalfFloatType);
ground.minFilter = ground.magFilter = T.LinearFilter;
const u = {
  shade: { value: null }, leap: { value: new T.Vector3() }, metre: { value: 1 / size },
};
// The light that is being solved: towards the sun, its strength, that of the sky.
const light = { ray: sky.sunRay.value, power: [0, 0, 0], air: [0, 0, 0] };
// Each pass doubles the distance over which roofs have cast their shadow.
const sweep = pass(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
 vec2 q=st+leap.xy;
 float here=textureLod(shade,st,0.).r;
 if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
 gl_FragColor=vec4(here,0.,0.,1.);
}`, { shade: u.shade, leap: u.leap });
// Lamp posts, kiosks and wires are too thin for this lattice. Take the lowest
// roof around each point, then the highest of those, so only houses remain.
const open = (pick) => pass(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
 vec2 m=vec2(1.5*metre,0.);
 float a=textureLod(shade,st,0.).r;
 a=${pick}(a,${pick}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
 a=${pick}(a,${pick}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
 a=${pick}(a,${pick}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
 a=${pick}(a,${pick}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
 gl_FragColor=vec4(a,0.,0.,1.);
}`, { shade: u.shade, metre: u.metre });
const erode = open("min"), dilate = open("max");
const camera = new T.Camera();
// Houses first, then every crown adds to the other three channels.
const roofline = pass(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`, { shade: u.shade });
const oneCrown = crownSample();

// Light between the houses around the eye. A phone needs all its time for the
// picture itself (tasks/bounce-light.md). ?bounce measures it there.
const bounces = !cut("bounce") && (!compactDevice() || !!globalThis.location?.search.includes("bounce"));
let made, linking, linked, dirty = true, since = 0, asked, stage = 0, plot = 0, frame, solved = -1, centerX, centerZ;
// `area` is where something changed, a box of the world. The field ends sharply:
// what lies outside is not drawn into it, and a field that moves is drawn anew.
// Of one that stays, only the plots that `area` touches are, a bit for each.
const plots = 4, everyPlot = 2 ** (plots * plots) - 1;
let stale = everyPlot, drawing = 0;
function plotsOf(area) {
  if (!area || !frame) return everyPlot;
  const at = (v) => Math.max(0, Math.min(plots - 1, Math.floor(v / frame.size * plots)));
  let touched = 0;
  for (let row = at(area.min.z - frame.z); row <= at(area.max.z - frame.z); row++)
    for (let column = at(area.min.x - frame.x); column <= at(area.max.x - frame.x); column++) touched |= 1 << row * plots + column;
  return touched;
}
// Left before its end, the height map holds plots of two places.
function abandon() {
  if (stage === 1) { dirty = true; stale = everyPlot; }
  stage = plot = 0;
}
export function invalidateCity(area) {
  if (area && frame && (area.max.x < frame.x || area.min.x > frame.x + frame.size ||
    area.max.z < frame.z || area.min.z > frame.z + frame.size)) return;
  stale |= plotsOf(area);
  dirty = true;
  since = performance.now();
  asked ??= since;
}
// What only a solution needs: 13 of 27 MB on a phone, 54 of 109 elsewhere. It goes a
// few seconds after the last one and comes back by itself with the next. The houses
// stay, for the sun moves on without them. Before the first day nothing is shown.
const restAfter = 5000;
let used = Infinity;
function rest() {
  used = Infinity;
  const { city, shades, houses, shown, glow } = made;
  for (const target of [city, ...shades]) target.dispose();
  stale = everyPlot;
  glow[1]?.dispose();
  glow[1] = null; // a map of a compute pass does not come back by itself
  // Light between the houses asks for them at night too.
  if (!lightField.cityFrame.value.w && !bounces) for (const target of [houses, shown]) target.dispose();
}
function create(renderer) {
  if (compactDevice()) { fieldTexels = 1024; fieldCells = 256; }
  // Beside the opening script, which has no room for them.
  const kernel = Promise.all([import("./gpu/compute.js"), import("./city-gather.js")]).then(([{ computeOn, RGBA8 }, { gatherNumbers, gatherWGSL }]) => {
    const work = computeOn(renderer);
    Object.assign(made, { work, gatherNumbers, gather: work.kernel({ name: "city light", code: gatherWGSL(grid) }),
      atlas: () => work.texture(RGBA8, fieldCells * fieldColumns, fieldCells * fieldLevels / fieldColumns * 1.5) });
    return made.gather.built;
  }).catch(console.warn);
  made = { city: half({ depthBuffer: true, minFilter: T.NearestFilter, magFilter: T.NearestFilter }),
    shades: [half(), half()], houses: half(), shown: half({ format: T.RGBAFormat }), glow: [null, null], gather: null };
  linking = linkPasses(renderer, [sweep, erode, dilate], camera, made.shades[0])
    .then(() => kernel)
    .then(() => linkPasses(renderer, [roofline, oneCrown], camera, made.shown))
    .then(() => { linked = !!made.gather?.ready; used = performance.now(); });
  if (bounces) import("./bounce-light.js").then(({ bounce }) => {
    afterCity.bounce = (renderer, view, picture, w, h) =>
      bounce(renderer, view, picture, w, h, cityHouses(), heightAt(view.position.x, view.position.z));
  }).catch(console.warn);
}

// What light-change.js has to build before the field can be solved at once.
export function cityPrograms(renderer) {
  if (!made) create(renderer);
  return {
    linked: linking, camera, casters: { material: heights, camera: above, target: made.city },
    draws: [[sweep, made.houses], [erode, made.houses], [dilate, made.houses],
      [roofline, made.shown], [oneCrown, made.shown]],
  };
}
// Solve the field for a light that is about to show, while it is still night.
// Resolves once the field is there, or gives up when the view keeps moving.
let ahead, reached, early;
const alike = (a, b) => a.every((v, i) => v === b[i]);
export function solveAhead(rig, patience = 2500) {
  reached?.();
  ahead = rig;
  return new Promise((resolve) => {
    const timer = setTimeout(() => reached?.(), patience);
    reached = () => {
      clearTimeout(timer);
      ahead = reached = undefined;
      resolve();
    };
  });
}
// The light that was solved ahead has arrived.
const foreseen = () => early && sky.dayMix.value === 1 && alike(early.ray, sky.sunRay.value) &&
  alike(early.sun, sky.sunPower.value) && alike(early.air, sky.skyPower.value);

// What bounce-light.js needs, once it is all of one place.
export const cityHouses = () => made?.frame && stage !== 1 && {
  city: made.houses.texture, ground, shade: lightField.cityFrame.value.w ? lightField.cityShade.value : made.houses.texture, frame: made.frame, ...light,
};
// A few houses at a time. Most have never been drawn before, and the first
// draw is what uploads their geometry. The camera looks down with north up,
// so a row further south has a smaller y and the frustum stands on its head.
export function plotFrustum(plot, across = size) {
  const column = plot % plots, row = Math.floor(plot / plots), side = across / plots;
  const left = column * side - across / 2, bottom = across / 2 - row * side;
  return { column, row, left, right: left + side, bottom, top: bottom - side };
}
function survey(x, z) {
  const base = Math.floor(heightAt(x, z) / 5) * 5 - 5;
  frame = { x: x - size / 2, z: z - size / 2, size, base: Math.max(-4, Math.min(base, 0)) };
  for (let j = 0, i = 0; j < grid; j++)
    for (let k = 0; k < grid; k++, i++)
      ground.image.data[i] = T.DataUtils.toHalfFloat(heightAt(frame.x + k * size / (grid - 1), frame.z + j * size / (grid - 1)));
  ground.needsUpdate = true;
  above.position.set(x, 400, z);
  above.lookAt(x, 0, z);
  above.updateMatrixWorld();
  u.metre.value = 1 / size;
}
function drawCity(renderer, scene, plot, repeat) {
  const { column, row, left, right, bottom, top } = plotFrustum(plot), texels = fieldTexels / plots;
  Object.assign(above, { left, right, bottom, top });
  above.updateProjectionMatrix();
  const { overrideMaterial, background, matrixWorldAutoUpdate } = scene, color = renderer.getClearColor(new T.Color()), alpha = renderer.getClearAlpha();
  scene.overrideMaterial = heights;
  scene.background = null;
  renderer.setClearColor(0x000000, 1);
  made.city.viewport.set(column * texels, row * texels, texels, texels);
  made.city.scissor.copy(made.city.viewport);
  made.city.scissorTest = true;
  renderer.setRenderTarget(made.city);
  // Only the projection changes between plots of the same frame. The first
  // render has already updated every world matrix, even outside its frustum.
  if (repeat) scene.matrixWorldAutoUpdate = false;
  try {
    renderer.render(scene, above);
    // Each plot clears its own depth. Only the red channel carries heights
    // into the next frame and the later sweeps.
    const gl = renderer.getContext();
    gl.invalidateFramebuffer(gl.DRAW_FRAMEBUFFER, [gl.DEPTH_ATTACHMENT]);
  } finally {
    scene.matrixWorldAutoUpdate = matrixWorldAutoUpdate;
    renderer.setClearColor(color, alpha);
    Object.assign(scene, { overrideMaterial, background });
  }
}
function openCity(renderer) {
  for (const [screen, from, to] of [[erode, made.city, made.shades[0]], [dilate, made.shades[0], made.houses]]) {
    const shown = u.shade.value;
    u.shade.value = from.texture;
    renderer.setRenderTarget(to);
    renderer.render(screen, camera);
    u.shade.value = shown;
  }
  made.frame = { ...frame };
}

function aimLight() {
  solved = ahead ? -1 : skyEpoch();
  early = ahead;
  const { ray, sun, air } = ahead ?? { ray: sky.sunRay.value, sun: sky.sunPower.value, air: sky.skyPower.value };
  light.ray = [...ray];
  light.power = Array.from(sun, (v) => ray[1] > 0 ? .5 * v : 0);
  light.air = Array.from(air, (v) => .34 * v);
}
// Two sweeps a frame, eleven at once would hold up a slow card. Returns
// whether the last one is done.
function sweepShade(renderer) {
  const [x, y, z] = light.ray, level = Math.max(1e-3, Math.hypot(x, z)), slope = Math.max(0.02, y) / level;
  const texel = frame.size / fieldSizes[0], steps = Math.min(11, Math.ceil(Math.log2(90 / slope / texel)));
  let from = plot ? u.shade.value : made.houses.texture;
  const [spare, done] = made.shades;
  for (const last = Math.min(steps, plot + 2); plot < last; plot++) {
    const k = plot;
    const to = steps - 1 - k & 1 ? spare : done, reach = texel * 2 ** k;
    u.shade.value = from;
    u.leap.value.set(x / level * reach / frame.size, z / level * reach / frame.size, reach * slope);
    renderer.setRenderTarget(to);
    renderer.render(sweep, camera);
    from = to.texture;
  }
  u.shade.value = from;
  if (plot < steps) return false;
  plot = 0;
  return true;
}
// Trees shade walls and people through the map that already holds the houses.
function drawCrowns(renderer, scene) {
  const { autoClear } = renderer, { background } = scene, { size } = frame;
  Object.assign(crowns, { left: -size / 2, right: size / 2, bottom: size / 2, top: -size / 2 });
  crowns.position.copy(above.position);
  crowns.quaternion.copy(above.quaternion);
  crowns.updateMatrixWorld();
  crowns.updateProjectionMatrix();
  crownRay.value = light.ray;
  renderer.setRenderTarget(made.shown);
  renderer.render(roofline, camera);
  renderer.autoClear = false;
  scene.background = null;
  try {
    renderer.render(scene, crowns);
  } finally {
    renderer.autoClear = autoClear;
    scene.background = background;
  }
}

// A wider field from higher up, with some slack so that a small zoom does not
// solve the city again.
function fieldSizeFor(range) {
  const up = [900, 2000];
  let i = fieldSizes.indexOf(size);
  while (i < up.length && range > up[i] * 1.1) i++;
  while (i && range < up[i - 1] * .9) i--;
  return fieldSizes[i];
}

// Put the field ahead of a view that travels, so that it lasts nearly twice as
// far. The quarter that is left keeps a view that turns back from solving anew.
export function fieldCentre(at, before, snap) {
  const gone = at - before, lead = Math.abs(gone) < 1.5 * snap ? .75 * gone : 0;
  return Math.round((at + lead) / snap * 4) * snap / 4;
}

// Called once a frame before the city is drawn. Every call does one slice of
// the work, about a millisecond. A new size takes three, to arrive while the
// camera still moves: a view at rest draws few frames and would show the step.
// Houses that arrive together are solved once: with `patience` more of them are
// on their way, and the field waits that many milliseconds for the last one.
// `next` is where a film cuts to. The field for that place is solved while the
// present one still shows, all but the last step, which comes with the cut.
let held = false;
export function updateCityLight(renderer, scene, x, z, range, busy, next, patience = 0) {
  if (stage) used = performance.now();
  else if (performance.now() - used > restAfter) rest();
  if (next) ({ x, z, range } = next);
  else if (held && Math.max(Math.abs(x - centerX), Math.abs(z - centerZ)) > size / 8) abandon();
  held = !!next;
  if (stage && fieldSizeFor(range) !== size) abandon();
  for (let i = 0; i < 3; i++) {
    advance(renderer, scene, x, z, range, busy, patience, i > 0);
    if (!stage || !lightField.cityFrame.value.w || lightField.cityFrame.value.w === 1 / size) return;
  }
}
// Heights are needed as far as the field reaches. Tiles count from the station.
function groundKnown(x, z, across) {
  const reach = across / 2 / tileSize, column = x / tileSize, row = z / tileSize;
  return terrainReady(column - reach, row - reach) && terrainReady(column + reach, row + reach);
}
function advance(renderer, scene, x, z, range, busy, patience, repeat) {
  // At night only the houses count, for the light between them.
  const dark = !sky.dayMix.value && !ahead;
  if (dark && (!bounces || fieldSizeFor(range) !== fieldSizes[0] && !stage) || !stage && !groundKnown(x, z, fieldSizeFor(range))) return;
  if (!made) create(renderer);
  if (!linked) return;
  if (held && stage === 2 + fieldLevels) return;
  const previous = renderer.getRenderTarget();
  if (!stage) {
    const across = fieldSizeFor(range), snap = across / 16;
    const moved = centerX === undefined || across !== size || Math.max(Math.abs(x - centerX), Math.abs(z - centerZ)) > snap;
    const now = performance.now(), waits = dirty && patience && now - (asked ??= now) < patience;
    const settled = !waits && now - since > (frame ? 400 : 0);
    if (!frame && waits) return;
    // A zoom is not interrupted, except to change the size: nobody sees that
    // while everything moves.
    if (busy && frame && across === size) return;
    if ((dirty && settled) || moved) {
      if (moved) { centerX = fieldCentre(x, centerX, snap); centerZ = fieldCentre(z, centerZ, snap); size = across; stale = everyPlot; }
      dirty = false;
      drawing = stale || everyPlot; // an area without numbers touches no plot
      stale = 0;
      asked = undefined;
      stage = 1;
    } else if (dark) return;
    else if (ahead ? early !== ahead : solved !== skyEpoch()) {
      if (!ahead && foreseen()) return void (solved = skyEpoch());
      stage = 2;
    } else return void reached?.();
  }
  if (stage === 1) {
    if (!plot) { survey(centerX, centerZ); renderer.initTexture(ground); }
    while (!(drawing >> plot & 1)) plot++;
    drawCity(renderer, scene, plot++, repeat);
    if (!(drawing >> plot)) { plot = 0; openCity(renderer); stage = dark ? 0 : 2; if (dark) { solved = -1; lightField.cityGlow.value ??= made.glow[0] ??= made.atlas(); } }
  }
  else if (stage === 2) {
    if (!plot) aimLight();
    if (sweepShade(renderer)) stage = 3;
  } else {
    const level = stage - 3, { work, gather, gatherNumbers } = made, target = made.glow[1] ??= made.atlas();
    const numbers = work.numbers(gatherNumbers({ level, cells: fieldCells, frame, ...light }));
    gather.run([{ bind: [target, made.houses.texture, u.shade.value, ground, work.soft, numbers], groups: [fieldCells / 8, fieldCells / 8] }]);
    if (++stage === 3 + fieldLevels) {
      stage = 0;
      made.glow.reverse();
      // The light around the eye moves along, see bounce-light.js.
      const rows = fieldCells * fieldLevels / fieldColumns;
      if (lightField.cityGlow.value) work.copy(made.glow[1 - made.glow.indexOf(target)], target, 0, rows, fieldCells * fieldColumns, rows / 2);
      lightField.cityGlow.value = target;
      drawCrowns(renderer, scene);
      lightField.cityShade.value = made.shown.texture;
      lightField.cityFrame.value.set(frame.x, frame.z, frame.base, 1 / frame.size);
      invalidateAerial();
    }
  }
  renderer.setRenderTarget(previous);
}
