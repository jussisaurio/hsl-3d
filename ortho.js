import files from "./asset-index.js";
import { detailLoader } from "./detail-index.js";
import { halfTile, tileSize } from "./domain/grid.js";
import { groundPack, coreGround } from "./ground-grid.js";
import { assetFetch as fetch } from "./asset-url.js";
import { decodeMap } from "./decode-map.js";
import { uploadSlot } from "./uploads.js";
import * as T from "three";

// City of Helsinki 2025 orthophotos. The alpha mask removes captured traffic
// and sea, leaving space for live transit, road materials and animated water.
const clear = new T.DataTexture(new Uint8Array(4), 1, 1);
clear.needsUpdate = true;
export const orthoSlot = () => ({ value: clear });
export const orthoUniforms = () => ({ aerial: orthoSlot() });
export const orthoGLSL = `
uniform sampler2D aerial;
vec3 survey(vec3 base,vec2 coord,float weight){
 vec2 dx=dFdx(coord),dy=dFdy(coord);
 if(weight<.004)return base;
 // The survey gives the colour of the place. Close up its own pixels would
 // only blur the modelled surface, so never sample finer than 1.4 metres.
 // The preview resolves that.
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
// The hosted site lists the previews outside the core in two directories.
const directories = new Map();
function outerPreviews(pack) {
  if (!files) return;
  if (!directories.has(pack)) directories.set(pack, detailLoader(files, fetch, pack));
  return directories.get(pack)();
}
export function disposeOrtho(s) {
  s.orthoFetch?.abort();
  s.previewBlob = null;
  dispose(s.ground.material.uniforms.aerial.value);
}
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
  if (pending >= 3 || s.orthoFetch || s.noPhoto) return;
  // Beyond the core only stream previews close to the camera. Expand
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
      await outerPreviews(pack);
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
