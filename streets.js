import { classic, lampBatch, lampView, lanes, polesShow, show } from "./presentation/lamp-view.js";
import { lampShade } from "./presentation/lamp-shade.js";
import { drawThin } from "./sunlight.js";
import { drawOrder } from "./domain/draw-order.js";
import { tileSize, halfTile } from "./domain/grid.js";
import { lampUniforms, shops } from "./street-irradiance.js";
import { surfaceAt } from "./terrain.js";
import { floorsLaid } from "./floor-grid.js";
import { daylight, lampsLit } from "./lighting.js";
import { eachPool, mastKinds, mastLanes, nearShare } from "./domain/squares.js";
import * as T from "three";
const props = new Map();
const palettes = [
  ["#596175", "#947758", "#404758", "#ffe6b2"],
  ["#939ca0", "#555e62", "#687173", "#c5ced4"],
].map((row) => row.map((hex) => new T.Color(hex)));
// Two lamp families. Cast iron lanterns light the old centre and the sea
// fortress, taller LED masts the rest. The last lane is the height scale.
const family = (x, z) =>
  (x > 330 && z > 230 && z < 1750) || (x > 1800 && z > 2300) ? classic : 1;
// The simple fixture: every lamp until the models arrive, distant ones after.
// Bake its face tones and dimensions into two small, indexed templates.
const parts = [
  // horizontal offset, height, width, vertical span, depth, palette
  [0, 3.56, 0.118, 7.12, 0.118, 0],
  [0.92, 7.12, 0.78, 0.135, 0.36, 1],
  [0, 0.37, 0.21, 0.74, 0.21, 2],
  [0.33, 7.09, 0.66, 0.086, 0.086, 0],
  [0.92, 7.025, 0.67, 0.066, 0.296, 3],
];
const hardware = new T.ShaderMaterial({
  uniforms: { daylight },
  vertexShader: `
    uniform bool daylight;
    attribute vec3 anchor, dayTint, nightTint;
    attribute vec3 yaw;
    varying vec3 tint;
    void main() {
      tint = daylight ? dayTint : nightTint;
      vec3 p = position;
      p.y *= yaw.z;
      p.xz = mat2(yaw.x,-yaw.y,yaw.y,yaw.x) * p.xz;
      gl_Position = projectionMatrix * (modelViewMatrix * vec4(anchor + p, 1.));
    }`,
  fragmentShader: `
    varying vec3 tint;
    void main() { gl_FragColor = sRGBTransferOETF(vec4(tint,1.)); }`,
});
function fixtures(count) {
  const box = new T.BoxGeometry();
  const { position, normal } = box.attributes;
  const vertices = [],
    indices = [],
    colours = [[], []];
  for (let part = 0; part < count; part++) {
    const [x, y, w, h, d, palette] = parts[part];
    for (const index of box.index.array)
      indices.push(index + part * position.count);
    for (let i = 0; i < position.count; i++) {
      vertices.push(
        x + position.getX(i) * w,
        y + position.getY(i) * h,
        position.getZ(i) * d,
      );
      const k = Math.fround(
        0.48 + 0.42 * normal.getY(i) + 0.19 * normal.getX(i),
      );
      for (let j = 0; j < 2; j++) {
        const c = palettes[j][palette];
        colours[j].push(
          k * Math.fround(c.r),
          k * Math.fround(c.g),
          k * Math.fround(c.b),
        );
      }
    }
  }
  const batch = lampBatch(hardware, 6000), { geometry } = batch.mesh;
  geometry.setIndex(indices);
  geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute(
    "nightTint",
    new T.Float32BufferAttribute(colours[0], 3),
  );
  geometry.setAttribute("dayTint", new T.Float32BufferAttribute(colours[1], 3));
  return batch;
}
const near = fixtures(5),
  far = fixtures(2);
// Every lamp that a solid fixture may stand for, before the view decides.
const standing = new Float32Array(6000 * lanes), inView = lampView();
let poles = 0;
const lights = new T.BufferGeometry();
// Lamps do not strike together, but all burn before the dusk has passed.
const glow = new T.Points(
  lights,
  new T.ShaderMaterial({
    uniforms: { scale: { value: 1 } },
    vertexShader: `
 uniform float scale;
 varying float on;
 void main(){
 float from=.7*fract(sin(dot(floor(position.xz),vec2(12.99,78.23)))*4375.5);
 on=smoothstep(from,from+.3,lampMix);
 vec4 v=modelViewMatrix*vec4(position,1.);
 // Bring the halo in front of its own lantern.
 gl_Position=projectionMatrix*vec4(v.xyz*max(.2,1.-.5/length(v.xyz)),1.);
 gl_PointSize=clamp(scale/max(1.,-v.z),2.,104.);
 }`,
    fragmentShader: `
 varying float on;
 void main(){
 float r=length(gl_PointCoord-.5)*2.;
 float fade=max(0.,1.-r);
 vec3 light=vec3(1.,.60,.27)*(.34*fade*fade*fade)+vec3(1.,.82,.56)*(fade*exp(-11.*r));
 gl_FragColor=vec4(light*on,1.);
 }`,
    transparent: true,
    blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor,
    // Alpha says what stands still, see temporal.js. A car behind the light does not.
    blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor,
    depthWrite: false,
  }),
);
glow.frustumCulled = false;
glow.renderOrder = drawOrder.lampGlow;
// Six thousand lamps along the streets, then those of the squares.
const bulbs = new T.BufferAttribute(new Float32Array(3 * 6800), 3);
lights.setAttribute("position", bulbs);
lights.setDrawRange(0, 0);
let prepared = false;
export function prepareStreet(link) {
  if (prepared) return;
  prepared = true;
  for (const { mesh } of [near, far]) {
    mesh.visible = true;
    link(mesh);
  }
}
// Benches, bins, racks and signs load on the first visit to street level.
const yards = new Map();
let layer, linkKit, kit, retryAt = 0, revision = 0;
function loadFurniture() {
  if (props.size && performance.now() >= retryAt) {
    retryAt = Infinity;
    Promise.all([import("./street-kit.js"), import("./world.js")])
      .then(([{ streetKit }, { treesNear }]) => streetKit(layer, (key) => props.has(key), linkKit, (key) => yards.get(key), treesNear))
      .then((ready) => {
        kit = ready;
        layer.add(...kit.lamps.map(({ mesh }) => mesh));
        for (const key of yards.keys()) kit.yard(key);
        prevX = Infinity;
      })
      .catch((error) => {
        console.warn("Street furniture unavailable", error);
        retryAt = performance.now() + 30000;
      });
  }
  return kit;
}
function furnish(x, z, dist, eye) {
  if (dist < 420) loadFurniture();
  if (eye && dist < 140) ({ x, z } = eye);
  kit?.update(x, z, dist, revision);
}
// The glow adds light to whatever is behind it, the sky too. A view at rest keeps
// `scene` without its sky, so the glow belongs into what is drawn `over` that.
export function streetLights(scene, link, over = scene) {
  layer = scene;
  linkKit = link;
  scene.add(near.mesh, far.mesh);
  const shade = lampShade();
  scene.add(shade.mesh);
  drawThin((map) => shade.fill(standing, poles, squares, middle.x, middle.z, map));
  over.add(glow);
}
// Where the picture looks, for the shadows of the lamps around.
const middle = { x: 0, z: 0 };
// Lamps of squares, with the lanes of the others and the kind for the last one.
function mastPlaces(a, b, masts) {
  const batch = new Float64Array((masts?.length ?? 0) / mastLanes * lanes);
  for (let i = 0, j = 0; j < batch.length; i += mastLanes, j += lanes) {
    const x = a * tileSize + masts[i] / 10, z = b * tileSize + masts[i + 1] / 10, yaw = masts[i + 2] / 100;
    batch.set([x, surfaceAt(x, z, 0, 0), z, Math.cos(yaw), Math.sin(yaw), masts[i + 3]], j);
  }
  return batch;
}
// Those in reach, and what each pool of theirs adds to the lamp field: x, height,
// z, radius, spread and strength. Beyond the field only the ground maps have them.
let squares = [], pools = [], posts, postsAsked;
function lightSquares(x, z, radius, m, night) {
  squares = [];
  pools = [];
  for (const { masts } of props.values())
    for (let i = 0; i < masts.length; i += lanes) {
      const away = Math.max(Math.abs(masts[i] - x), Math.abs(masts[i + 2] - z));
      if (away > radius || 3 * m >= bulbs.array.length) continue;
      const [a, foot, b, cos, sin, kind] = masts.subarray(i, i + lanes);
      if (away < 480) squares.push(a, foot, b, cos, sin, kind);
      if (!night) continue;
      bulbs.setXYZ(m++, a, foot + mastKinds[kind].head, b);
      if (away < 420) eachPool(a, b, Math.atan2(sin, cos), kind, (u, v, height, radius, spread, power) => pools.push(u, foot + height, v, radius, spread, nearShare * power));
    }
  if (posts) posts.show(squares, squares.length / lanes, lanes);
  else if (squares.length) postsAsked ??= import("./masts.js").then((m) => m.mastMeshes(layer, linkKit))
    .then((ready) => { posts = ready; prevX = Infinity; }, (error) => console.warn("Lamps of squares unavailable", error));
  return m;
}
export function setLamps(key, a, b, pts, yard, masts) {
  if (yard) yards.set(key, yard);
  else yards.delete(key);
  kit?.yard(key);
  // Distant tile arrivals must not rebuild every street light near the camera.
  const old = props.get(key);
  const dx = Math.max(0, Math.abs(prevX - (old?.x ?? (a + 0.5) * tileSize)) - halfTile);
  const dz = Math.max(0, Math.abs(prevZ - (old?.z ?? (b + 0.5) * tileSize)) - halfTile);
  if (dx * dx + dz * dz <= (range + 100) ** 2) prevX = Infinity;
  revision++;
  if (!pts) {
    props.delete(key);
    return;
  }
  // Terrain is resident before tile publication. Resolve each fixed transform
  // once and again when a floor is laid, using the lanes of the fixture buffer.
  const batch = new Float64Array((pts.length / 3) * lanes);
  for (let i = 0, j = 0; i < pts.length; i += 3, j += lanes) {
    const x = a * tileSize + pts[i], z = b * tileSize + pts[i + 1];
    const yaw = pts[i + 2] / 100;
    batch[j] = x;
    // A lamp belongs to its own street, on a bridge or below one.
    batch[j + 1] = surfaceAt(x, z, Math.sin(yaw), Math.cos(yaw));
    batch[j + 2] = z;
    batch[j + 3] = Math.cos(yaw);
    batch[j + 4] = Math.sin(yaw);
    batch[j + 5] = family(x, z);
  }
  props.set(key, { batch, masts: mastPlaces(a, b, masts), x: (a + 0.5) * tileSize, z: (b + 0.5) * tileSize });
}
// Every street lamp of the tiles that are here, and a number that changes with them.
export function visitLamps(visit) {
  for (const { batch } of props.values()) for (let i = 0; i < batch.length; i += lanes) visit(batch[i], batch[i + 2]);
}
export const lampsNow = () => revision;
// Decorations light the ground like lamps but bring their own bulbs. Their
// positions wait behind the lamps that are drawn.
let festoon = [], extra = 0, lone = 0;
export function addStreetLamps(points) {
  festoon = points;
  prevX = Infinity;
}
let prevX = Infinity,
  prevZ = Infinity,
  range = 0,
  previousDay = false,
  fieldPending = false;
let solve, paths, loading;
export const prepareField = () => loading ??= import("./lamp-field.js")
  .then((m) => { solve = m.relight; paths = m; }, () => { loading = null; });
// The light of the lamps on the water, for the picture of this camera.
export const lampsOnWater = (renderer, camera, now) => paths?.paintLampPaths(renderer, camera, lampsLit(), now);
let around;
function updateField(eye) {
  if (!solve) {
    fieldPending = true;
    prepareField();
    return;
  }
  // The light texture extends 192 m either side of the snapped focus.
  // Its shader fades to zero 96 m from the eye. Allow another 96 m
  // for snapping and prewarm before any samples can contribute.
  if (eye && (Math.abs(eye.x - prevX) > 384 || Math.abs(eye.z - prevZ) > 384)) {
    lampUniforms.lampCorner.value.set(1e6, 1e6);
    fieldPending = true;
    return;
  }
  solve(prevX, prevZ, bulbs.array, lights.drawRange.count + extra, pools, lights.drawRange.count - lone, lights.drawRange.count);
  fieldPending = false;
}
// On a settled overview, compute the pending night field once so a
// descent at this location can use it without waiting for the first solve.
let fieldWarmed = false;
export function primeStreetField(deadline) {
  if (
    fieldWarmed ||
    !fieldPending ||
    !lampsLit() ||
    !Number.isFinite(prevX) ||
    !lights.drawRange.count ||
    deadline.timeRemaining() < 6
  )
    return;
  updateField();
  fieldWarmed = !fieldPending;
}

// `view` holds the eye, the frustum and the pixels in a radian.
export function updateStreet(x, z, dist, quality, height, eye, view) {
  Object.assign(middle, { x, z });
  const fresh = choose(x, z, dist, quality, height, eye);
  if (view) {
    posts?.seen(view.eye.y, view.focal);
    const on = polesShow(view.eye.y, view.focal);
    for (const { mesh } of [near, far, ...kit?.lamps ?? []]) on ? mesh.layers.enable(0) : mesh.layers.disable(0);
  }
  if (kit && view) inView(standing, poles, kit.lamps, view, fresh);
}
let floors = 0;
function level() {
  if (floors === (floors = floorsLaid())) return;
  for (const { batch } of props.values())
    for (let j = 0; j < batch.length; j += lanes) batch[j + 1] = surfaceAt(batch[j], batch[j + 2], batch[j + 4], batch[j + 3]);
  prevX = Infinity;
  revision++;
}
// Returns whether other lamps stand around now.
function choose(x, z, dist, quality, height, eye) {
  level();
  furnish(x, z, dist, eye);
  const night = lampsLit();
  glow.visible = night;
  if (night && paths) { paths.lampPaths(around, lanes); around = null; }
  glow.material.uniforms.scale.value = height * 11;
  const radius = quality < 0.78 ? 470 : dist < 820 ? 870 : 1480;
  if (
    Math.hypot(x - prevX, z - prevZ) < 85 &&
    radius === range &&
    previousDay === !night
  ) {
    // A zoom or orbit can bring the camera back without moving focus.
    if (fieldPending || (night && shops.stale)) updateField(eye);
    return false;
  }
  previousDay = !night;
  prevX = x;
  prevZ = z;
  range = radius;
  let m = 0, n = 0, f = 0;
  poles = 0;
  around = [];
  for (const tile of props.values()) {
    if (
      Math.abs(tile.x - x) > radius + 624 ||
      Math.abs(tile.z - z) > radius + 624
    )
      continue;
    const batch = tile.batch;
    around.push(batch);
    for (let i = 0; i < batch.length; i += lanes) {
      const a = batch[i], b = batch[i + 2];
      const d = (a - x) ** 2 + (b - z) ** 2;
      if (d > radius * radius || m >= 6000) continue;
      // Keep the 6000-lamp selection identical across lighting changes.
      // During the day only solid hardware inside 660 m contributes.
      m++;
      if (!night && d > 660 ** 2) continue;
      const base = batch[i + 1], cos = batch[i + 3], sin = batch[i + 4];
      if (night)
        bulbs.setXYZ(m - 1, a + cos * 0.92, base + 7 * batch[i + 5] - 0.02, b - sin * 0.92);
      if (d > 660 ** 2) continue;
      const to = kit ? standing : d < 375 ** 2 ? near.transforms.array : far.transforms.array;
      const offset = lanes * (kit ? poles++ : d < 375 ** 2 ? n++ : f++);
      to[offset] = a;
      to[offset + 1] = base;
      to[offset + 2] = b;
      to[offset + 3] = cos;
      to[offset + 4] = sin;
      to[offset + 5] = batch[i + 5];
    }
  }
  const along = m;
  m = lightSquares(x, z, radius, m, night);
  lone = m - along;
  lights.setDrawRange(0, night ? m : 0);
  fieldPending = false;
  extra = festoon.length / 3;
  if (3 * m + festoon.length > bulbs.array.length) extra = 0;
  else bulbs.array.set(festoon, 3 * m);
  if (night) {
    updateField(eye);
    updatePrefix(bulbs, m);
  }
  show(near, n);
  show(far, f);
  return true;
}

function updatePrefix(attribute, count, width = attribute.itemSize) {
  attribute.clearUpdateRanges();
  if (!count) return;
  attribute.addUpdateRange(0, count * width);
  attribute.needsUpdate = true;
}
