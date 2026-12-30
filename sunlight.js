import { compactDevice } from "./device.js";
import { cut, sunGlow } from "./lit-shader.js";
import * as T from "three";
import { invalidateCity } from "./city-light.js";
import { castGLSL, castUniforms } from "./coach-shade.js";
import { daylight, sky, skyEpoch, sunIsBaked } from "./lighting.js";

// The static city only needs a new depth pass as tiles arrive or the focus
// crosses a light-space grid boundary. Reserve layer 1 for solid casters.
const light = new T.OrthographicCamera(-1, 1, 1, -1, 0.5, 2400);
const direction = new T.Vector3();
const inverse = new T.Quaternion();
const rays = new T.Matrix4();
light.layers.set(1);
// Casters too thin for any but the nearest map, 160 m wide. Whoever has some writes them
// down in `fill` just before that map is drawn, and never asks for a map of its own. It
// gives the mesh, which is only shown to this map. No layer of its own does that: several
// meshes know the light by its one layer (monument-draw.js).
let fillThin;
export const drawThin = (fill) => { fillThin = fill; };
let aimed;
function aim() {
  if (aimed === skyEpoch()) return;
  aimed = skyEpoch();
  // Below three degrees shadows leave the depth range before they land.
  const [x, y, z] = sky.sunRay.value;
  direction.set(x, Math.max(y, 0.05), z).normalize();
  light.position.copy(direction);
  light.lookAt(0, 0, 0);
  inverse.copy(light.quaternion).invert();
  rays.makeRotationFromQuaternion(inverse);
  dirty = true;
}
const depth = new T.MeshBasicMaterial({
  side: T.DoubleSide,
  colorWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: 1.6,
  // One unit is 4 cm of the 16-bit map.
  polygonOffsetUnits: 1,
});
export const sunUniforms = {
  sunScroll: { value: new T.Vector2() },
  sunDepth: { value: null },
  sunMatrix: { value: new T.Matrix4() },
  sunParams: { value: new T.Vector3(0, 0, 0) },
  // Radius of the widest penumbra in map units, and the depth at which a
  // caster reaches it.
  sunSoft: { value: new T.Vector2() },
  ...castUniforms,
};
// With `eases` the shader may set sunEase below 1: the soft edge shrinks with it, down to
// the one comparison of sunCoarse, so that a crowd has no line where that begins.
export const sunlight = (eases) => `
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform vec2 sunScroll;
uniform vec3 sunParams;
uniform vec2 sunSoft;
float sunTap(vec3 q,vec2 at,float lift){return texture(sunDepth,q+vec3(at,-lift));}
// Set where a pixel spans a shadow texel. One comparison is then enough.
bool sunCoarse=false;
${eases ? "float sunEase=1.;\n" : ""}// Cleared by ground that carries shadow cards of its trees, and by the trees.
float sunTrees=1.;
float sunPastHouses(vec3 p,vec3 normal,float outside){
 // Precomputed shadows belong to one sun position.
 outside=citySun(p,normal,mix(.8,outside,skyParams.z));
 if(sunParams.z<=0.)return outside;
 vec3 q=(sunMatrix*vec4(p+normal*sunParams.y,1.)).xyz*.5+.5;
 float edge=max(abs(q.x-.5),abs(q.y-.5));
 if(edge>.497)return outside;
 // Measure edge fade before addressing the storage ring. Repeat wrapping
 // keeps all four bilinear depth comparisons continuous across its seam.
 q.xy+=sunScroll;
 q.z-=.00003;
 float cover=(1.-smoothstep(.35,.495,edge))*sunParams.z;
 if(sunCoarse)return mix(outside,texture(sunDepth,q),cover);
 vec2 d=vec2(.34,.17)*sunParams.x${eases ? "*sunEase" : ""};
 float sun=.5*(sunTap(q,d,0.)+sunTap(q,-d,0.));
 // The umbra needs no more than those two. Elsewhere look for a penumbra:
 // a cone of taps in which each wider ring only counts casters that are
 // proportionally further away, so an edge softens with the height it
 // fell from and a shadow stays crisp where it meets its object. The
 // widest four come first; open ground needs no others.
 if(sun>0.&&sunSoft.x>0.){
  float far=0.;
  vec2 at=vec2(.96,.28);
  for(int i=0;i<12;i++){
   if(i==4&&far>3.99){far=12.;break;}
   float t=sqrt(1.-float(i)/12.);
   far+=sunTap(q,at*t*sunSoft.x${eases ? "*sunEase" : ""},t*sunSoft.y);
   at=mat2(-.73737,.67549,-.67549,-.73737)*at;
  }
  // Half of the cone is blocked at the silhouette itself. Reach full
  // shadow there, where the sharp taps take over.
  sun=min(sun,smoothstep(0.,1.,far/6.-1.)${eases ? "+1.-sunEase" : ""});
 }
 return mix(outside,sun,cover);
}
${castGLSL}
float sunVisibility(vec3 p,vec3 normal,float outside){
 float visible=sunPastHouses(p,normal,outside);
 if(p.y<castTop&&visible>0.)visible*=coachSun(p);
 return visible*mix(1.,treeSun,sunTrees);
}
float exposureAt(vec3 p,vec3 normal,float outside){
 // A surface that faces away takes no direct light, whatever shades it.
 float facing=dot(normal,sunVector);
 if(facing<=0.){sunHit=sunUsed=0.;return 0.;}
 float visible=sunVisibility(p,normal,outside);
 sunHit=sunUsed=visible*facing;
 return visible;
}
// Ground colour already includes the midday sun at full exposure.
void groundSun(float exposure){
 sunUsed=exposure*groundUsed;
 sunHit=exposure*max(0.,sunRay.y);
 #ifdef SNOW
 sunHit*=mix(1.,${sunGlow},snowCover);
 #endif
}
`;
export const sunlightGLSL = sunlight(false);
// Move a square window through an 8x8 ring of shadow cells. Each
// newly exposed rectangle can straddle the physical texture seam.
// Coordinates passed to draw are logical x/y, physical x/y and size.
export function scrollSun(dx, dy, ox, oy, draw) {
  const x = dx > 0 ? 8-dx : 0, y = dy > 0 ? 8-dy : 0;
  if (dx) strips(x, 0, Math.abs(dx), 8, ox, oy, draw);
  if (dy) strips(Math.max(0,-dx), y, 8-Math.abs(dx), Math.abs(dy), ox, oy, draw);
}

function strips(x, y, w, h, ox, oy, draw) {
  for (let j = y; j < y+h;) {
    const v = (j+oy)&7, rows = Math.min(8-v, y+h-j);
    for (let i = x; i < x+w;) {
      const u = (i+ox)&7, cols = Math.min(8-u, x+w-i);
      draw(i,j,u,v,cols,rows);
      i += cols;
    }
    j += rows;
  }
}

let anchorX, anchorY, anchorZ;
// Single-texel rounding differences matter more at compact resolution.
// Restrict cached strips to the faint end of the aerial shadow fade.
let scrollRange = 850, hasStrips = false;
function sunTarget() {
  const size =
    compactDevice()
      ? 1024
      : 2048;
  const depthTexture = new T.DepthTexture(size, size, T.UnsignedShortType);
  depthTexture.wrapS = depthTexture.wrapT = T.RepeatWrapping;
  depthTexture.compareFunction = T.LessEqualCompare;
  depthTexture.magFilter = depthTexture.minFilter = T.LinearFilter;
  return new T.WebGLRenderTarget(size, size, {
    format: T.RedFormat,
    depthTexture,
  });
}
// What light-change.js has to build before the sun can rise at once.
export const sunPrograms = () => ({ material: depth, camera: light, target: cache ?? sunTarget() });
let cache,
  // All of the map is out of date, or only `spots` of it, or it lacks something `thin`.
  dirty = true,
  thinner = false,
  lastX,
  lastY,
  lastWidth,
  drawnAt = -Infinity;

// The opening map predates the stops and roof equipment. Three links a
// separate depth program for instances, their colours and vertex normals.
// Borrow one geometry of each kind, without changing or drawing any caster.
export function prepareSun(renderer, scene, queue) {
  if (!cache || !daylight.value || renderer.getRenderTarget()) return;
  const kinds = new Set();
  scene.traverse((object) => {
    const { geometry } = object;
    if (!object.isMesh || !geometry?.attributes.position || !object.layers.test(light.layers)) return;
    const kind = [!!object.isInstancedMesh, !!object.instanceColor, !!geometry.attributes.normal].join();
    if (kinds.has(kind)) return;
    kinds.add(kind);
    queue(() => {
      if (renderer.getRenderTarget() || !daylight.value || !object.parent) return;
      const sample = object.isInstancedMesh ? new T.InstancedMesh(geometry, depth, 0) : new T.Mesh(geometry, depth);
      if (object.instanceColor) sample.instanceColor = object.instanceColor;
      try {
        renderer.setRenderTarget(cache);
        renderer.compile(sample, light);
        const program = renderer.properties.get(depth).currentProgram;
        // The link can finish after this turn. Never wait for it here.
        queue(() => {
          try { if (program.isReady()) program.getUniforms(); }
          catch (error) { console.warn("Sun uniforms unavailable", error); }
        });
      } catch (error) {
        console.warn("Sun preview unavailable", error);
      } finally {
        renderer.setRenderTarget(null);
      }
    });
  });
}

const center = new T.Vector3();
const spots = [], later = [], touched = { x: 0, y: 0, w: 0, h: 0 };
// The light field smooths away what is narrower than three metres. `thin`
// things such as stops and benches do not solve it again, nor does a change
// whose `area` lies outside the field.
// Something was left out of one of the two maps from above. The other is whole.
export const missedLight = (material) => { if (material === depth) dirty = true; else invalidateCity(); };
// The map looks along the rays of the sun: a house and all of its shadow, however
// long, are the same spot of it. So an `area` from the ground to the top of what
// came or went names everything that has to be drawn again.
export function invalidateSun(thin = false, area) {
  if (!thin) invalidateCity(area);
  if (!area) thin ? thinner = true : dirty = true;
  // The rays are not known before the first map, which draws everything anyway.
  else if (!dirty && !area.isEmpty()) (thin ? later : spots).push(area.clone().applyMatrix4(rays));
}
// The cells, of the 8x8 of a map from (left, bottom), that all spots in it lie in.
function touches(left, bottom, snap) {
  let west = 8, south = 8, east = 0, north = 0;
  for (const { min, max } of spots) {
    // A little more, for whatever is rounded.
    const x = Math.max(0, Math.floor((min.x - left) / snap - 0.01)), u = Math.min(8, Math.ceil((max.x - left) / snap + 0.01));
    const y = Math.max(0, Math.floor((min.y - bottom) / snap - 0.01)), v = Math.min(8, Math.ceil((max.y - bottom) / snap + 0.01));
    if (x >= u || y >= v) continue;
    west = Math.min(west, x); east = Math.max(east, u);
    south = Math.min(south, y); north = Math.max(north, v);
  }
  if (west >= east) return false;
  Object.assign(touched, { x: west, y: south, w: east - west, h: north - south });
  return true;
}
// While houses arrive one after the other, `gap` is the least time between two
// maps that differ by nothing else, in milliseconds.
export const sunDrawnSince = (now) => drawnAt >= now;
export function updateSun(renderer, scene, x, z, range, moving = false, gap = 0, scaling = moving) {
  const params = sunUniforms.sunParams.value;
  const baked = sunIsBaked();
  const lit = daylight.value && sky.sunLight.value[0] > 0;
  params.z = lit ? 1 - T.MathUtils.smoothstep(range, baked ? 850 : 1900, baked ? 1550 : 3000) : 0;
  if (!params.z) return;
  aim();
  // A snapped world-space depth map remains valid through a zoom. The
  // shader fades to baked shadows outside its coverage.
  const leaving = hasStrips && range < scrollRange;
  // The shadow of a bench can wait until the fingers rest.
  if (!moving && !scaling) {
    if (thinner) dirty = true;
    spots.push(...later.splice(0));
  }
  if (moving && cache && lastWidth && !leaving && !dirty) {
    // Only what has changed, where the map lies now.
    if (performance.now() - drawnAt >= Math.max(gap, 150)) patch(renderer, scene);
    return;
  }
  if (!cache) {
    cache = sunTarget();
    if (cache.width === 1024) scrollRange = 1300;
    params.x = 1 / cache.width;
  }
  // Reuse the same depth allocation at street level. Hysteresis keeps
  // small zoom gestures from continually rebuilding the shadow map.
  const close = range < 86 || (lastWidth === 160 && range < 116);
  const wide = range > 440 || (lastWidth === 1024 && range >= 300);
  // Without baked shadows to fall back on, cover the whole aerial view.
  const vast = !baked && cache.width >= 2048 && range > (lastWidth === 2048 ? 620 : 760);
  const width = close ? 160 : vast ? 2048 : wide ? 1024 : 448;
  const snap = width / 8;
  center.set(x, 18, z).applyQuaternion(inverse);
  const a = Math.round(center.x / snap) * snap,
    b = Math.round(center.y / snap) * snap;
  // Once closer detail is visible, retire any strips retained at altitude.
  // At least a moment, or a map that lacks something is drawn again with every picture.
  const waits = !dirty || performance.now() - drawnAt < Math.max(gap, 150);
  if (waits && !leaving && lastX === a && lastY === b && lastWidth === width) {
    if (performance.now() - drawnAt >= Math.max(gap, 150)) patch(renderer, scene);
    return;
  }
  redraw(renderer, scene, a, b, width, range);
}
function patch(renderer, scene) {
  if (!spots.length) return;
  if (touches(lastX - lastWidth / 2, lastY - lastWidth / 2, lastWidth / 8)) redraw(renderer, scene, lastX, lastY, lastWidth, Infinity, true);
  // What lies beside the map is drawn when the map gets there.
  spots.length = 0;
}

// `part`: the map stays where it is, and only the touched cells are drawn.
function redraw(renderer, scene, a, b, width, range, part = false) {
  const params = sunUniforms.sunParams.value;
  const snap = width / 8;
  const dx = (a-lastX)/snap, dy = (b-lastY)/snap;
  // Only reuse a static wide view. Keep the same depth origin for all
  // its cells, with ample headroom for steep rays and high roofs.
  const reuse = part || !dirty && width === lastWidth && width >= 1024 &&
    Math.abs(a-anchorX) <= width && Math.abs(b-anchorY) <= width &&
    range >= scrollRange && Math.abs(center.z-anchorZ) < 400 &&
    Math.abs(dx) + Math.abs(dy) === 1 && !touches(a-width/2, b-width/2, snap);
  if (!reuse) {
    anchorX = a;
    anchorY = b;
    anchorZ = center.z;
    light.far = width > 1024 ? 6400 : 2400;
    center.set(a, b, center.z).applyQuaternion(light.quaternion);
    light.position.copy(center).addScaledVector(direction, light.far / 2);
    light.updateMatrixWorld();
  }
  const ox = ((a-anchorX)/snap)&7, oy = ((b-anchorY)/snap)&7;
  const left = a-anchorX-width/2, bottom = b-anchorY-width/2;
  const cell = cache.width/8;
  function projection(x, y, w, h) {
    light.left = left+x*snap;
    light.bottom = bottom+y*snap;
    light.right = light.left+w*snap;
    light.top = light.bottom+h*snap;
    light.updateProjectionMatrix();
  }
  function draw(x, y, u, v, w, h) {
    projection(x,y,w,h);
    cache.viewport.set(u*cell,v*cell,w*cell,h*cell);
    cache.scissor.copy(cache.viewport);
    cache.scissorTest = w * h < 64;
    renderer.setRenderTarget(cache);
    renderer.render(scene, light);
  }
  dirty = false;
  if (!part && !reuse) { thinner = false; later.length = 0; }
  spots.length = 0;
  drawnAt = performance.now();
  const prev = renderer.getRenderTarget(),
    material = scene.overrideMaterial,
    background = scene.background;
  let thin;
  try {
    scene.background = null;
    scene.overrideMaterial = depth;
    if (width === 160 && (thin = fillThin?.({ a, b, width, texel: width / cache.width, rays }))) thin.visible = true;
    if (part) strips(touched.x,touched.y,touched.w,touched.h,ox,oy,draw);
    else if (reuse) scrollSun(dx,dy,ox,oy,draw);
    else draw(0,0,0,0,8,8);
    projection(0,0,8,8);
    sunUniforms.sunScroll.value.set(ox/8,oy/8);
    params.y = (width / cache.width) * 1.35;
    // Penumbrae of a real sun are too narrow to read on a screen. From the
    // air they are smaller than a texel.
    if (width > 448 || cut("soft")) sunUniforms.sunSoft.value.set(0, 0);
    else sunUniforms.sunSoft.value.set(0.42 / width, 16 / (light.far - light.near));
    sunUniforms.sunMatrix.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse);
    hasStrips = part ? hasStrips : reuse;
    lastX = a;
    lastY = b;
    lastWidth = width;
    sunUniforms.sunDepth.value = cache.depthTexture;
  } catch (error) {
    dirty = true;
    throw error;
  } finally {
    if (thin) thin.visible = false;
    renderer.setRenderTarget(prev);
    scene.overrideMaterial = material;
    scene.background = background;
  }
}
