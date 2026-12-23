import { detailDistance, interiorUnits, paddedUnits, pageCount, pagesAcross } from "./domain/ortho-pages.js";
import { halfTile, tileSize } from "./domain/grid.js";
import { groundPack, coreGround } from "./ground-grid.js";
import { assetFetch as fetch } from "./asset-url.js";
import { decodeMap } from "./decode-map.js";
import { retainZoom, uploadSlot } from "./uploads.js";
import * as T from "three";

// City of Helsinki 2025 orthophotos. The alpha mask removes captured traffic
// and sea, leaving space for live transit, road materials and animated water.
const clear = new T.DataTexture(new Uint8Array(4), 1, 1);
clear.needsUpdate = true;
export const orthoSlot = () => ({ value: clear });
export function orthoUniforms() {
  return {
    aerial: orthoSlot(),
    resident: { value: 0 },
    pageTable: { value: new Float32Array(pageCount) },
    patches: { value: null },
  };
}
export const groundGLSL = `
uniform sampler2D aerial;
uniform highp sampler2DArray patches;
uniform mat4 pageTable;
uniform int resident;
vec4 groundImage(vec2 uv,vec2 dx,vec2 dy){
 // Table rows use the same flipped Y as the base image.
 if(resident!=0){
   const float side=${pagesAcross}.;
   vec2 p=clamp(uv*side,0.,side-.00001);
   ivec2 cell=ivec2(p);
   float layer=pageTable[cell.y][cell.x];
   if(layer>0.){
     const float k=${interiorUnits}./${paddedUnits}.;
     return textureGrad(patches,vec3((fract(p)-.5)*k+.5,layer-1.),dx*(side*k),dy*(side*k));
   }
 }
 return textureGrad(aerial,uv,dx,dy);
}
`;
export const orthoGLSL = `
uniform sampler2D aerial;
vec3 survey(vec3 base,vec2 coord,float weight){
 vec2 dx=dFdx(coord),dy=dFdy(coord);
 if(weight<.004)return base;
 // The survey gives the colour of the place. Close up its own pixels would
 // only blur the modelled surface, so never sample finer than 1.4 metres.
 // The preview resolves that. The streamed pages serve the roofs.
 float blur=max(1.,${(1.4 / tileSize).toFixed(6)}/max(max(length(dx),length(dy)),1e-8));
 vec4 image=textureGrad(aerial,coord,dx*blur,dy*blur);
 float m=image.a*weight;
 vec3 photo=image.rgb;
 float lum=dot(photo,vec3(.27,.62,.11));
 // The film cast turns every sealed surface to sand. Keep it in greenery.
 float leaf=smoothstep(-.01,.05,photo.g-max(photo.r,photo.b));
 vec3 stone=mix(photo,vec3(lum)*vec3(1.025,1.,.965),.62);
 vec3 lifted=mix(stone,photo,leaf)*vec3(1.05,1.04,1.02)+.012;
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
function retirePatches(s) {
  s.loadingPatches = null;
  s.patchUpdate?.();
  s.patchUpdate = null;
}
async function startPatches(s, renderer) {
  const request = (s.loadingPatches = import("./ortho-stream.js"));
  try {
    const module = await request;
    if (s.loadingPatches === request) s.patchUpdate = module.stream(s, renderer);
  } catch {
    // Stay on the preview and allow a later retry.
  } finally {
    if (s.loadingPatches === request) s.loadingPatches = null;
  }
}
export function disposeOrtho(s) {
  retirePatches(s);
  s.orthoFetch?.abort();
  s.previewBlob = null;
  dispose(s.ground.material.uniforms.aerial.value);
}
// Maintain a low mip across every tile while the camera window streams.
// Request smaller images first so the ground can render during decoding.
export function updateOrtho(s, x, z, distance, renderer) {
  const pack = groundPack(s.x, s.y);
  if (!pack) return;
  const slot = s.ground.material.uniforms.aerial;
  const radius = Math.hypot((s.x + 0.5) * tileSize - x, (s.y + 0.5) * tileSize - z);
  const gap =
    Math.max(
      Math.abs((s.x + 0.5) * tileSize - x),
      Math.abs((s.y + 0.5) * tileSize - z),
    ) - halfTile;
  const current = s.photoSize || 0;
  const width = radius > 1750 ? 512 : 1024;
  if (
    current &&
    renderer &&
    gap < 190 &&
    distance < (s.patchUpdate ? 790 : detailDistance)
  ) {
    if (s.patchUpdate) s.patchUpdate(x, z);
    else if (!s.loadingPatches) startPatches(s, renderer);
  } else if (s.loadingPatches || (s.patchUpdate && !(gap < 340 && retainZoom()))) {
    retirePatches(s);
  }
  if (pending >= 3 || s.orthoFetch || s.noPhoto) return;
  // Beyond the core only stream previews close to the camera. Do this
  // after page retirement so moving back downtown releases all four slots.
  // Street cameras need the same margin as the detail window. Expand
  // smoothly towards the overview to avoid fetching distant yards on rides.
  if (pack !== coreGround && gap > Math.min(720, 190 + distance)) return;
  if (current === width || (width < 1024 && current === 1024 && radius < 1900))
    return;
  const ctl = (s.orthoFetch = new AbortController());

  pending++;
  const signal = AbortSignal.any([ctl.signal, AbortSignal.timeout(14000)]);
  async function preview() {
    // Both LODs come from the same WebP. Share only the compressed source
    // while this tile is resident. The replaced bitmap still closes below.
    if (s.previewBlob) return s.previewBlob;
    if (pack !== coreGround) {
      await (await import("./ortho-stream.js")).prepareGround(s.x, s.y);
      signal.throwIfAborted();
    }
    const response = await fetch("/ortho/low/" + s.key + ".webp", { signal });
    if (!response.ok) throw Error(response.status);
    const blob = await response.blob();
    signal.throwIfAborted();
    s.previewBlob = blob;
    return blob;
  }
  preview()
    .then((b) =>
      decodeMap(b, {
        imageOrientation: "flipY",
        premultiplyAlpha: "none",
        resizeWidth: width,
        resizeQuality: "high",
      }, { signal: ctl.signal }),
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
      // Admit the GPU transfer in the same slot as the bitmap. Leave
      // unseen tiles lazy so a pan needn't allocate their mip chains.
      if (renderer?.properties.has(s.ground.material.uniforms.base.value)) renderer.initTexture(texture);
      dispose(slot.value);
      slot.value = texture;
      s.photoSize = width;
    })
    .catch((e) => {
      if (!ctl.signal.aborted) {
        s.previewBlob = null;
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
