import { compactDevice } from "./device.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { drawPanes } from "./mirror-cull.js";

// One shared planar capture. Coordinates on a window are (u, y), where
// u increases toward a viewer's right when looking at the facade.
export const glazingUniforms = {
  paneImage: { value: null },
  panePlane: { value: new T.Vector4() },
  paneRect: { value: new T.Vector4() },
};
export const glazingGLSL = `
 uniform sampler2D paneImage;
 uniform vec4 panePlane,paneRect;
 vec3 streetImage(vec3 fallback,vec3 p,vec3 n,vec2 warp){
   if(panePlane.w<=0.||dot(n.xz,panePlane.xy)<.9996)return fallback;
   float gap=abs(dot(p.xz,panePlane.xy)-panePlane.z);
   vec2 local=vec2(dot(p.xz,vec2(panePlane.y,-panePlane.x)),p.y);
   vec2 uv=(local-paneRect.xy+warp)*paneRect.zw;
   float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
   float weight=panePlane.w*smoothstep(.0,.038,edge)*(1.-smoothstep(.06,.18,gap));
   if(weight<=0.)return fallback;
   vec3 image=textureLod(paneImage,vec2(1.-uv.x,uv.y),0.).rgb;
   return mix(fallback,image,weight);
 }
`;
export function facade(x, z, nx, nz, width, bottom, top, density = 1) {
  const scale = Math.hypot(nx, nz);
  nx /= scale;
  nz /= scale;
  const u = x * nz - z * nx;
  return {
    nx,
    nz,
    offset: x * nx + z * nz,
    left: u - width / 2,
    right: u + width / 2,
    bottom,
    top,
    density,
  };
}
function station(x, z, width, bottom, top, angle, depth) {
  const nx = Math.sin(angle),
    nz = Math.cos(angle);
  return facade(
    x + depth * nx,
    z + depth * nz,
    nx,
    nz,
    width,
    bottom,
    top,
    0.72,
  );
}
const fixed = [
  station(191.16, 348.29, 17.35, 4.35, 12.88, Math.PI / 2 + 0.0513, 0.256),
  station(196.74, 373.42, 6.32, 10.2, 12.68, Math.PI / 2 + 0.054, 0.256),
  station(192.935, 330.26, 15.2, 4, 18, Math.PI / 2 + 0.0526, 0.256),
  station(140.26, 395.51, 11.12, 8.02, 19.01, 0.054, 1.05),
  station(177.3, 382.35, 35, 4.57, 13.95, 0.054, 0.4445),
  station(107.08, 386.46, 27.56, 5, 13.35, 0.054, 0.2805),
  facade(743.16, 1004.25, 1, -0.06035, 84, 8.85, 25.48, 0.61),
];
const groups = new Map();
export function setGlass(owner, faces) {
  if (faces?.length) groups.set(owner, faces);
  else groups.delete(owner);
}
// Group the extracted apertures by their surveyed wall. Density prevents
// isolated apartment windows outranking a much closer glazed storefront.
export function roomPlanes(data) {
  const pages = new Map();
  for (let i = 0; i < data.length; i += 8) {
    const [, x, y, z, nx, nz, w, h] = data.subarray(i, i + 8);
    const f = facade(
      x + 0.048 * nx,
      z + 0.048 * nz,
      nx,
      nz,
      w,
      y - h / 2,
      y + h / 2,
    );
    const key =
      Math.round(f.nx * 2000) +
      ":" +
      Math.round(f.nz * 2000) +
      ":" +
      Math.round(f.offset * 10);
    const wall = pages.get(key);
    if (!wall) {
      f.area = w * h;
      pages.set(key, f);
      continue;
    }
    wall.left = Math.min(wall.left, f.left);
    wall.right = Math.max(wall.right, f.right);
    wall.bottom = Math.min(wall.bottom, f.bottom);
    wall.top = Math.max(wall.top, f.top);
    wall.area += w * h;
  }
  const list = [...pages.values()];
  for (const f of list)
    f.density = Math.min(
      0.83,
      f.area / ((f.right - f.left) * (f.top - f.bottom)),
    );
  return list;
}

const frustum = new T.Frustum(),
  pv = new T.Matrix4(),
  point = new T.Vector3();
const a = new Float64Array(24),
  b = new Float64Array(24);
export function viewVolume(camera) {
  pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  frustum.setFromProjectionMatrix(pv);
}
// Clip the physical rectangle against the view frustum before measuring
// its projected area. This also handles the eye crossing a facade corner.
export function coverage(f, eye) {
  const { nx, nz, offset, left, right, bottom, top } = f;
  const d = nx * eye.x + nz * eye.z - offset;
  if (d < 0.38 || d > 104) return 0;
  const u = eye.x * nz - eye.z * nx;
  if (u < left - 105 || u > right + 105 || eye.y > top + 78) return 0;
  let input = a,
    out = b,
    count = 8;
  a[0] = a[6] = left;
  a[2] = a[4] = right;
  a[1] = a[3] = bottom;
  a[5] = a[7] = top;
  for (const plane of frustum.planes) {
    const n = plane.normal,
      k = n.x * nz - n.z * nx,
      c = plane.constant + offset * (n.x * nx + n.z * nz);
    let size = 0,
      x = input[count - 2],
      y = input[count - 1],
      prev = k * x + n.y * y + c;
    for (let i = 0; i < count; i += 2) {
      const X = input[i],
        Y = input[i + 1],
        v = k * X + n.y * Y + c;
      if (prev < 0 !== v < 0) {
        const t = prev / (prev - v);
        out[size++] = x + t * (X - x);
        out[size++] = y + t * (Y - y);
      }
      if (v >= 0) {
        out[size++] = X;
        out[size++] = Y;
      }
      x = X;
      y = Y;
      prev = v;
    }
    if (size < 6) return 0;
    count = size;
    const swap = input;
    input = out;
    out = swap;
  }
  let area = 0,
    px,
    py;
  f.lo = right;
  f.hi = left;
  f.min = top;
  f.max = bottom;
  for (let i = 0; i <= count; i += 2) {
    const s = input[i % count],
      h = input[(i % count) + 1];
    point.set(nx * offset + nz * s, h, nz * offset - nx * s).applyMatrix4(pv);
    if (i) area += px * point.y - py * point.x;
    px = point.x;
    py = point.y;
    f.lo = Math.min(f.lo, s);
    f.hi = Math.max(f.hi, s);
    f.min = Math.min(f.min, h);
    f.max = Math.max(f.max, h);
  }
  return (
    Math.abs(area) *
    0.125 *
    f.density *
    (1 - T.MathUtils.smoothstep(d, 65, 104))
  );
}
// Slide a capture along the glass as the eye moves. Most of what it shows
// stands about this far out, so a few captures a second look continuous.
const street = 40;
export function slideCapture(rect, from, to, f, out) {
  const { nx, nz, offset } = f;
  const d0 = Math.max(0.05, nx * from.x + nz * from.z - offset), d = Math.max(0.05, nx * to.x + nz * to.z - offset);
  const near = d0 / (d0 + street), far = (d + street) / d;
  const slide = (was, is) => was + (is * (1 - far) - was) * near;
  const scale = far * near;
  return out.set(
    (rect.x - slide(from.x * nz - from.z * nx, to.x * nz - to.z * nx)) / scale,
    (rect.y - slide(from.y, to.y)) / scale,
    rect.z * scale, rect.w * scale,
  );
}
// Farther streets hide behind the first blocks.
const reach = 320;
// Camera looks straight out of the building. Its near plane lies just
// beyond the glazing, excluding the whole interior without an oblique clip.
export function reflectCamera(camera, eye, f, rect) {
  const { nx, nz, offset } = f;
  const d = nx * eye.x + nz * eye.z - offset;
  const u = eye.x * nz - eye.z * nx;
  camera.position.set(eye.x - 2 * d * nx, eye.y, eye.z - 2 * d * nz);
  camera.rotation.set(0, Math.atan2(-nx, -nz), 0);
  // Leave room to turn before the next capture, but not beyond the pane.
  const padX = 0.3 + 0.16 * (f.hi - f.lo),
    padY = 0.3 + 0.16 * (f.max - f.min);
  const l = Math.max(f.lo - padX, f.left - 0.3),
    r = Math.min(f.hi + padX, f.right + 0.3),
    t = Math.min(f.max + padY, f.top + 0.3),
    b = Math.max(f.min - padY, f.bottom - 0.3);
  rect.set(l, b, 1 / (r - l), 1 / (t - b));
  camera.near = d + 0.21;
  camera.far = d + reach;
  const scale = camera.near / d;
  camera.projectionMatrix.makePerspective(
    (u - r) * scale,
    (u - l) * scale,
    (t - eye.y) * scale,
    (b - eye.y) * scale,
    camera.near,
    camera.far,
  );
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  camera.updateMatrixWorld();
}
const mirror = new T.PerspectiveCamera(),
  captureEye = new T.Vector3();
mirror.isGlazingCamera = true;
let buffer,
  current,
  lit,
  stamp = -Infinity,
  transitionStart = -Infinity,
  lastUpdate = -Infinity;
const ceiling = 40, captured = new T.Vector4();
// Decide which actors the mirror needs before packing instance buffers.
// Keep the previous pane uniforms untouched for the intervening probes.
const plannedPlane = new T.Vector4();
const mirrorView = new T.Frustum();
let redraw = false;
export function planGlazing(camera, range, quality, now, period = 16.7) {
  redraw = false;
  const { panePlane } = glazingUniforms;
  const eye = camera.position;
  const compact =
    compactDevice();
  const gap = now - lastUpdate, elapsed = Math.min(60, gap);
  lastUpdate = now;
  const previousWeight = panePlane.value.w;
  plannedPlane.copy(panePlane.value).w = 0;
  if (range > 155 || eye.y > ceiling || quality < 0.69) {
    current = null;
    return;
  }
  viewVolume(camera);
  let best = 0,
    currentArea = 0,
    chosen;
  function rank(list) {
    for (const f of list) {
      const area = coverage(f, eye),
        score = area * (f === current ? 1.26 : 1);
      if (f === current) currentArea = area;
      if (score > best) {
        best = score;
        chosen = f;
      }
    }
  }
  rank(fixed);
  for (const [owner, list] of groups)
    if (owner.visible && owner.parent?.visible) rank(list);
  const threshold = compact ? 0.065 : 0.018;
  if (best < threshold) {
    current = null;
    return;
  }
  // Keep the old image attached to its own world plane as it fades.
  // Never project a newly selected street through the previous window.
  if (
    chosen !== current &&
    currentArea > threshold &&
    lit === daylight.value &&
    previousWeight > 0.03
  ) {
    plannedPlane.w = Math.max(0, previousWeight - elapsed / 92);
    slideCapture(captured, captureEye, eye, current, glazingUniforms.paneRect.value);
    return;
  }
  const f = chosen;
  const change = f !== current || lit !== daylight.value;
  // A capture is never urgent. Let a late frame catch up first, but do not
  // starve the pane on a machine where every frame is late.
  const wait = now - stamp, step = captureEye.distanceToSquared(eye);
  const moved = step > 0.0004 || f.lo < captured.x || f.hi > captured.x + 1 / captured.z ||
    f.min < captured.y || f.max > captured.y + 1 / captured.w;
  // A switch of lights would show in the wrong picture. That one cannot wait.
  const urgent = current && lit !== daylight.value;
  if (urgent || wait >= (change || step > 9 ? 60 : compact ? 240 : moved ? 100 : 200) && (gap < period * 1.6 || wait > 600)) {
    if (f !== current) transitionStart = now - (current ? 0 : 136);
    current = f;
    lit = daylight.value;
    stamp = now;
    captureEye.copy(eye);
    reflectCamera(mirror, eye, f, captured);
    mirrorView.setFromProjectionMatrix(pv.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse));
    redraw = true;
  }
  // The first capture of this window or light is still to come.
  if (f !== current || lit !== daylight.value) return;
  slideCapture(captured, captureEye, eye, f, glazingUniforms.paneRect.value);
  plannedPlane.set(
    f.nx,
    f.nz,
    f.offset,
    T.MathUtils.smoothstep(best, threshold, threshold * 2.7) *
      T.MathUtils.smoothstep(now - transitionStart, 0, 136) *
      (1 - T.MathUtils.smoothstep(eye.y, ceiling - 8, ceiling)),
  );
  return redraw ? mirrorView : null;
}

export function renderGlazing(renderer, scene, fleet) {
  const { paneImage, panePlane } = glazingUniforms;
  if (redraw) {
    redraw = false;
    panePlane.value.w = 0;
    const previous = renderer.getRenderTarget(), compact = compactDevice();
    // Match the samples of the city. The driver would otherwise build every
    // shader in view a second time when the first window appears.
    buffer ??= new T.WebGLRenderTarget(compact ? 320 : 640, compact ? 192 : 384, {
      minFilter: T.LinearFilter,
      samples: renderer.sceneSamples || 0,
    });
    paneImage.value = null;
    try {
      fleet?.(mirrorView);
      renderer.setRenderTarget(buffer);
      drawPanes(() => renderer.render(scene, mirror));
    } finally {
      fleet?.();
      renderer.setRenderTarget(previous);
      paneImage.value = buffer.texture;
    }
  }
  panePlane.value.copy(plannedPlane);
}
