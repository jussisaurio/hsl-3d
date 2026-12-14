import { assetFetch as fetch } from "./asset-url.js";
import { decodeMap } from "./decode-map.js";
import { retainZoom, uploadSlot } from "./uploads.js";
import * as T from "three";

// City of Helsinki 2025 orthophotos. The alpha mask removes captured traffic
// and sea, leaving space for live transit, road materials and animated water.
const clear = new T.DataTexture(new Uint8Array(4), 1, 1);
clear.needsUpdate = true;
export const orthoSlot = () => ({ value: clear });
export const orthoGLSL = `
uniform sampler2D aerial;
vec3 survey(vec3 base,vec2 coord,float weight){
 vec4 image=texture2D(aerial,coord);
 float m=image.a*weight;
 vec3 photo=image.rgb;
 float lum=dot(photo,vec3(.27,.62,.11));
 vec3 lifted=mix(photo,vec3(lum),.08)*vec3(1.11,1.1,1.07)+.026;
 if(daylight){
   // Retain indirect shading in parks and the shadow from street furniture.
   float shade=smoothstep(.22,.6,base.r);
   return mix(base,lifted*mix(.81,1.,shade),m*.89);
 }
 // Night retains the recorded surface detail and warm lamp pools.
 vec3 cool=photo*vec3(.214,.297,.435)+vec3(.011,.026,.057);
 float pools=smoothstep(.17,.53,base.r);
 return mix(base,cool+base*pools*.86,m*.74);
}
`;
let pending = 0;
function dispose(tex) {
  if (tex === clear) return;
  tex.image.close();
  tex.dispose();
}
export function disposeOrtho(s) {
  s.orthoFetch?.abort();
  dispose(s.ground.material.uniforms.aerial.value);
}
// Only the tile containing the camera target gets full source resolution.
// Request smaller images first so the ground can render during decoding.
export function updateOrtho(s, x, z, distance, renderer) {
  if (
    !(
      (s.x >= -2 && s.x < 2 && s.y >= -2 && s.y < 3) ||
      (s.x >= 1 && s.x <= 2 && s.y >= 2 && s.y <= 3)
    ) ||
    pending >= 3 ||
    s.orthoFetch ||
    s.noPhoto
  )
    return;
  const slot = s.ground.material.uniforms.aerial;
  const radius = Math.hypot((s.x + 0.5) * 1216 - x, (s.y + 0.5) * 1216 - z);
  const gap =
    Math.max(
      Math.abs((s.x + 0.5) * 1216 - x),
      Math.abs((s.y + 0.5) * 1216 - z),
    ) - 608;
  const current = s.photoSize || 0;
  let width = radius > 1750 ? 512 : 1024;
  if (
    distance < (current > 1024 ? 790 : 610) &&
    gap < (current > 1024 ? 135 : 55)
  ) {
    width = !s.compact && gap < 0 ? 4096 : 2048;
    if (Math.abs(gap) < 20 && current === 4096) width = 4096;
  }
  if (s.compact) width = Math.min(width, 2048);
  if (!current) width = Math.min(width, 1024);
  if (current > width && distance >= 610 && gap < 340 && retainZoom()) return;
  if (current === width || (width < 1024 && current === 1024 && radius < 1900))
    return;
  const ctl = (s.orthoFetch = new AbortController());
  const high = width > 1024;
  pending++;
  fetch("/ortho/" + (high ? "" : "low/") + s.key + ".webp", {
    signal: AbortSignal.any([ctl.signal, AbortSignal.timeout(14000)]),
  })
    .then((r) => {
      if (!r.ok) throw Error(r.status);
      return r.blob();
    })
    .then((b) =>
      decodeMap(b, {
        imageOrientation: "flipY",
        premultiplyAlpha: "none",
        resizeWidth: Math.min(
          width,
          Math.abs(s.x + 0.5) + Math.abs(s.y + 0.5) === 1 ? 4096 : 3072,
        ),
        resizeQuality: "high",
      }),
    )
    .then(async (image) => {
      await uploadSlot();
      if (ctl.signal.aborted) {
        image.close();
        return;
      }
      const texture = new T.Texture(image);
      texture.anisotropy = 4;
      texture.needsUpdate = true;
      if (renderer && image.width >= 2048) {
        try {
          await uploadOrtho(renderer, texture, ctl.signal);
        } catch (error) {
          dispose(texture);
          throw error;
        }
      }
      dispose(slot.value);
      slot.value = texture;
      s.photoSize = width;
    })
    .catch((e) => {
      if (!ctl.signal.aborted) {
        s.noPhoto = true;
        console.warn("Ground imagery unavailable", s.key, e);
      }
    })
    .finally(() => {
      pending--;
      s.orthoFetch = null;
    });
}

// Allocate once, fill in four MiB strips, and expose only a complete mip
// chain. Keep the original bitmap for WebGL context restoration.
export async function uploadOrtho(renderer, texture, signal) {
  const image = texture.image;
  const source = new T.Texture(image);
  const area = new T.Box2(),
    offset = new T.Vector2();
  const rows = Math.max(1, Math.floor(1048576 / image.width));
  texture.flipY = false;
  texture.source.dataReady = false;
  texture.mipmapsAutoUpdate = false;
  renderer.initTexture(texture);
  for (let y = 0; y < image.height; y += rows) {
    await uploadSlot();
    signal.throwIfAborted();
    const end = Math.min(image.height, y + rows);
    area.min.set(0, y);
    area.max.set(image.width, end);
    offset.set(0, y);
    texture.mipmapsAutoUpdate = end === image.height;
    renderer.copyTextureToTexture(source, texture, area, offset);
  }
  texture.source.dataReady = true;
}

// Keep base geometry visible until the replacement's mip chain is complete.
// A building can leave the working set between any two strips.
export async function stagePhoto(renderer, texture, signal, wanted) {
  let complete = false;
  try {
    await uploadOrtho(renderer, texture, signal);
    complete = !signal.aborted && wanted();
    return complete;
  } catch (error) {
    if (!signal.aborted) throw error;
  } finally {
    if (!complete) dispose(texture);
  }
  return false;
}
