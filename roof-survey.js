import { assetFetch as fetch } from "./asset-url.js";
import { compactDevice } from "./device.js";
import * as T from "three";
import pages from "./roof-pages.json" with { type: "json" };
import { decodeMap } from "./decode-map.js";
import { retainZoom, uploadSlot } from "./uploads.js";
import { waveTime } from "./look.js";

const span = 304;
const available = new Set(pages);
const slots = Array.from({ length: 4 }, () => ({
  source: { value: null },
  area: new T.Vector4(1e6, 1e6, 0, 0),
}));
const uniforms = Object.fromEntries(
  slots.map((slot, i) => ["roofPage" + i, slot.source]),
);
export const roofSurveyUniforms = {
  ...uniforms,
  roofClock: waveTime,
  roofArea: { value: slots.map((slot) => slot.area) },
};
export const roofSurveyGLSL = `
uniform sampler2D roofPage0,roofPage1,roofPage2,roofPage3;
uniform float roofClock;
uniform vec4 roofArea[4];
vec3 roofFinish(vec3 base, vec3 world, float strength, vec2 dx, vec2 dy){
  if(strength<=0.||world.y<5.)return base;
  for(int i=0;i<4;i++){
    vec2 uv=(world.xz-roofArea[i].xy)/304.;
    if(any(lessThan(uv,vec2(0.)))||any(greaterThanEqual(uv,vec2(1.))))continue;
    vec2 gx=dx/304.,gy=dy/304.;
    vec4 texel;
    if(i==0)texel=textureGrad(roofPage0,uv,gx,gy);
    else if(i==1)texel=textureGrad(roofPage1,uv,gx,gy);
    else if(i==2)texel=textureGrad(roofPage2,uv,gx,gy);
    else texel=textureGrad(roofPage3,uv,gx,gy);
    float border=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))*304.;
    float fade=smoothstep(.02,.39,roofClock-roofArea[i].z);
    if(roofArea[i].w>0.)fade*=1.-smoothstep(0.,.26,roofClock-roofArea[i].w);
    float weight=fade*smoothstep(.12,2.1,border)*strength*texel.a;
    vec3 surface=texel.rgb;
    float luma=dot(surface,vec3(.27,.62,.11));
    surface=surface*vec3(1.11,1.105,1.13)+.043*(1.-smoothstep(.2,.52,luma));
    return mix(base,surface,.93*weight);
  }
  return base;
}`;
const ray = new T.Vector3();
export function rankRoofs(camera, distance, compact, resident) {
  const eye = camera.position;
  if (distance > 740 || eye.y < 12) return [];
  const scores = new Map();
  // Project a screen lattice onto the approximate height of the roofscape.
  // Give the foreground more weight than distant buildings on the horizon.
  for (let y = -4; y <= 4; y++)
    for (let x = -6; x <= 6; x++) {
      ray
        .set(x / 6.2, y / 4.15, 0)
        .unproject(camera)
        .sub(eye)
        .normalize();
      if (ray.y >= -0.025) continue;
      const d = (Math.min(eye.y * 0.62, 23) - eye.y) / ray.y;
      if (d > 625) continue;
      const id =
        Math.floor((eye.x + ray.x * d) / span) +
        "_" +
        Math.floor((eye.z + ray.z * d) / span);
      if (!available.has(id)) continue;
      scores.set(
        id,
        (scores.get(id) ?? 0) + (1 - 0.009 * x * x) / (1 + (d / 235) ** 2),
      );
    }
  return [...scores]
    .map(([key, v]) => [key, v * (resident.has(key) ? 1.35 : 1)])
    .sort((a, b) => b[1] - a[1])
    .slice(0, compact ? 3 : 4)
    .map(([key]) => key);
}
function release(slot) {
  const tex = slot.source.value;
  if (tex) {
    tex.image.close();
    tex.dispose();
  }
  slot.controller?.abort();
  slot.controller = null;
  slot.key = null;
  slot.source.value = null;
  slot.area.set(1e6, 1e6, 0, 0);
}
const failed = new Map();
// Keep one view of compressed WebPs across a zoom reversal. Decoded images
// and GPU textures still leave with their slots. Never pin a failed decode.
const recent = new Map();
async function request(slot, key, compact) {
  const controller = (slot.controller = new AbortController());
  slot.key = key;
  let image;
  try {
    let blob = recent.get(key);
    if (!blob) {
      const r = await fetch("/roofs/survey/" + key + ".webp", {
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(14000)]),
      });
      if (!r.ok) throw Error(r.status);
      blob = await r.blob();
      if (controller.signal.aborted) return;
    }
    image = await decodeMap(blob, {
      premultiplyAlpha: "none",
      resizeWidth: compact ? 1024 : 2048,
      resizeQuality: "high",
    }, { signal: controller.signal });
    if (controller.signal.aborted) return;
    recent.delete(key);
    if (blob.size <= 800000) recent.set(key, blob);
    while (recent.size > (compact ? 3 : 4))
      recent.delete(recent.keys().next().value);
    await uploadSlot();
    if (controller.signal.aborted) return;
    const tex = new T.Texture(image);
    tex.flipY = false;
    tex.anisotropy = compact ? 4 : 8;
    tex.needsUpdate = true;
    const [x, z] = key.split("_").map(Number);
    slot.area.set(x * span, z * span, performance.now() * 0.001, 0);
    slot.source.value = tex;
    slot.controller = null;
    image = null;
  } catch (error) {
    if (!controller.signal.aborted) {
      recent.delete(key);
      failed.set(key, performance.now() + 30000);
      release(slot);
      console.warn("Roof survey unavailable", key, error);
    }
  } finally {
    image?.close();
  }
}
export function updateRoofSurvey(camera, distance) {
  const compact =
    compactDevice();
  if (distance > 740 && retainZoom()) return;
  const wanted = rankRoofs(
    camera,
    distance,
    compact,
    new Set(slots.map((slot) => slot.key)),
  );
  const now = performance.now();
  for (const slot of slots) {
    if (!slot.key) continue;
    if (wanted.includes(slot.key)) slot.area.w = 0;
    else if (
      slot.controller ||
      !wanted.length ||
      (slot.area.w && slot.area.w + 0.26 < now * 0.001)
    )
      release(slot);
    else if (!slot.area.w) slot.area.w = now * 0.001;
  }
  if (slots.some((slot) => slot.controller)) return;
  const free = slots.find((slot) => !slot.key);
  const next = wanted.find(
    (key) =>
      !slots.some((slot) => slot.key === key) && !(failed.get(key) > now),
  );
  if (free && next) return request(free, next, compact);
}
