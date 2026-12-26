import { pictureOnly } from "./presentation/card-only.js";
import { headParts, headFinish } from "./domain/head-parts.js";
import { assetFetch as fetch } from "./asset-url.js";
import { compactDevice } from "./device.js";
import { decodeMap } from "./decode-map.js";
import { uploadSlot } from "./uploads.js";
import * as T from "three";
import { reliefMap } from "./domain/face-relief.js";
import { commuterSheet, compileCast, compilePortraits } from "./domain/portrait-sheet.js";

const { landmarks, hairlines, count } = compilePortraits(commuterSheet);
export const castCount = count;
export const portraitProfile = `
 uniform float faceHairline[${count}];
 float faceIndex(float seed) {
   return clamp(floor(seed*${count}.),0.,${count-1}.);
 }
`;
export const portraits = {
  fabricSheet: { value: null },
  fabricReady: { value: false },
  foldSheet: { value: null },
  foldsReady: { value: false },
  faceSheet: { value: null },
  faceShape: { value: null },
  shapeReady: { value: false },
  faceReady: { value: false },
  landmarks: { value: landmarks },
  faceHairline: { value: hairlines },
  faceCast: { value: compileCast(commuterSheet.cast) },
};
let requested = false;
export function loadPortraits() {
  if (requested || typeof document === "undefined") return;
  requested = true;
  loadShape();
  const compact =
    compactDevice();
  for (const [url, sampler, ready] of [
    ["/commuters.webp", portraits.faceSheet, portraits.faceReady],
    ["/outerwear.webp", portraits.fabricSheet, portraits.fabricReady],
    ["/folds.webp", portraits.foldSheet, portraits.foldsReady],
  ]) {
    fetch(url)
      .then((response) => {
        if (!response.ok) throw Error(response.statusText);
        return response.blob();
      })
      .then((blob) =>
        decodeMap(
          blob,
          compact ? { resizeWidth: 640, resizeQuality: "high" } : {},
        ),
      )
      .then(async (bitmap) => {
        const texture = pictureOnly(new T.Texture(bitmap));
        texture.flipY = false;
        texture.anisotropy = 4;
        await uploadSlot();
        texture.needsUpdate = true;
        sampler.value = texture;
        ready.value = true;
      })
      .catch(() =>
        console.warn("Using procedural pedestrian material for " + url),
      );
  }
}

// The relief is small and never changes, so it needs no picture format.
function loadShape() {
  fetch(new URL("./face-relief.bin", import.meta.url))
    .then((response) => {
      if (!response.ok) throw Error(response.statusText);
      return response.arrayBuffer();
    })
    .then(async (bytes) => {
      const { width, height } = reliefMap;
      if (bytes.byteLength !== width * height * 4) throw Error("Invalid face relief");
      const texture = pictureOnly(new T.DataTexture(new Uint8Array(bytes), width, height));
      texture.magFilter = T.LinearFilter;
      texture.minFilter = T.LinearMipmapLinearFilter;
      texture.generateMipmaps = true;
      await uploadSlot();
      texture.needsUpdate = true;
      portraits.faceShape.value = texture;
      portraits.shapeReady.value = true;
    })
    .catch(() => {}); // The mesh still has its own shape.
}

const fallbackJoints = Object.values(headParts)
  .filter(part => part.finish === headFinish.fallback)
  .map(part => `kind==${part.joint}.`).join("||");
export const portraitVertex = `
  // Keep the eyes, mouth and skin in the head's rest coordinates, even
  // as the character looks around, bends, blinks or changes expression.
  float id=faceIndex(gait.z);
  float recess=faceHairline[int(id)];
  float timer=shoes.w*(.51+.27*gait.z)+gait.w*21.31;
  float blink=1.-smoothstep(.007,.045,abs(fract(timer)-.5));
  identity=vec2(id,blink);
  if(faceReady){
    if(${fallbackJoints}){
      gl_Position=vec4(2.,2.,2.,1.);return;
    }
  }
`;
export const portraitFragment = `
 uniform sampler2D faceSheet;
 uniform bool faceReady;
 uniform vec4 landmarks[${count}];
 vec3 complexion(vec3 coord,vec3 base,vec2 person){
   vec4 reg=landmarks[int(person.x)];
   const vec2 pixels=vec2(${commuterSheet.width}.,${commuterSheet.height}.);
   const vec2 grid=vec2(${commuterSheet.columns}.,${commuterSheet.rows}.);
   vec2 centre=floor(reg.xy*grid/pixels)+.5;
   float x=coord.x;
   float y=coord.y;
   float dx=abs(x);
   float lift=y-1.665;
   float skinMask=smoothstep(.045,.085,coord.z)*smoothstep(1.548,1.58,y)*(1.-smoothstep(1.692,1.718,y));
   // Leave out the sheet's own jaw line and the hair at its temples.
   skinMask*=1.-smoothstep(.0,.018,dx-mix(.038,.050,smoothstep(1.575,1.625,y))
     +.022*smoothstep(1.672,1.703,y));
   // Compress the chin projection to preserve the lower lip and crease.
   float vertical=lift+.4*max(0.,1.587-y);
   float eye=1.-smoothstep(.010,.021,abs(dx-.032));
   float lid=person.y*eye*(1.-smoothstep(.004,.012,abs(lift)));
   vertical-=.14*eye*lift*(1.-smoothstep(.005,.016,abs(lift)));
   vertical+=.008*lid;
   // Rest the face: ease the inner brows and the corners of the mouth.
   vec2 brow=vec2((dx-.013)*70.,(y-1.685)*95.),smile=vec2((dx-.025)*85.,(y-1.604)*85.);
   vertical-=.0024*exp(-dot(brow,brow))+.002*exp(-dot(smile,smile));
   vec2 source=reg.xy+vec2(x*reg.z/.064,-vertical*(reg.w-reg.y)/.061);
   vec2 uv=clamp(source/pixels,(centre-.474)/grid,(centre+.474)/grid);
   vec3 texel=texture2D(faceSheet,uv).rgb;
   float crease=(1.-smoothstep(.0007,.002+fwidth(y),abs(lift+.0025)))*lid;
   texel*=1.-crease*.63;
   texel=mix(vec3(dot(texel,vec3(.25,.60,.15))),texel,.89);
   // Lift the photograph's own shade out of the sockets and off the chin.
   float dim=dot(texel,vec3(.3,.59,.11));
   vec2 socket=vec2((dx-.026)*40.,(lift-.011)*95.),chin=vec2(x*26.,(y-1.578)*60.);
   texel*=1.+.2*(exp(-dot(socket,socket))+.6*exp(-dot(chin,chin)))*smoothstep(.18,.4,dim);
   texel*=1.-.087*smoothstep(1.686,1.718,y);
   texel+=eye*(1.-person.y)*exp(-abs(lift)*178.)*vec3(.043,.045,.047);
   return mix(base,texel,skinMask);
 }
`;
