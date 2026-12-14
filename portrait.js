import { assetFetch as fetch } from "./asset-url.js";
import { compactDevice } from "./device.js";
import { decodeMap } from "./decode-map.js";
import { uploadSlot } from "./uploads.js";
import * as T from "three";
// Pupil midpoint (x, y), interpupillary distance, and lip line (y),
// measured in pixels from the top left of the original 1254 square sheet.
export const features = new Float32Array([
  160, 117, 129, 251, 472, 108, 134, 245, 786, 114, 135, 244, 1099, 114, 124,
  242, 162, 415, 124, 553, 474, 418, 128, 554, 786, 421, 117, 563, 1103, 414,
  124, 558, 163, 736, 125, 872, 475, 725, 128, 860, 787, 736, 124, 875, 1105,
  725, 127, 858, 156, 1048, 125, 1183, 473, 1050, 124, 1187, 787, 1056, 123,
  1190, 1104, 1046, 125, 1185,
]);
export const portraits = {
  fabricSheet: { value: null },
  fabricReady: { value: false },
  faceSheet: { value: null },
  faceReady: { value: false },
  landmarks: { value: features },
};
let requested = false;
export function loadPortraits() {
  if (requested || typeof document === "undefined") return;
  requested = true;
  const compact =
    compactDevice();
  for (const [url, sampler, ready] of [
    ["/commuters.webp", portraits.faceSheet, portraits.faceReady],
    ["/outerwear.webp", portraits.fabricSheet, portraits.fabricReady],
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
        const texture = new T.Texture(bitmap);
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

export const portraitVertex = `
  // Keep the eyes, mouth and skin in the head's rest coordinates, even
  // as the character looks around, bends, blinks or changes expression.
  float id=min(15.,floor(gait.z*16.));
  float timer=shoes.w*(.51+.27*gait.z)+gait.w*21.31;
  float blink=1.-smoothstep(.007,.045,abs(fract(timer)-.5));
  identity=vec2(id,blink);
  if(faceReady){
    if(id<8.)hair*=vec3(.39,.412,.45);
    if(id==11.||id==13.||id==15.)hair=mix(hair,vec3(.388,.375,.354),.79);
    if(id==12.||id==14.)hair=mix(hair,vec3(.484,.346,.229),.38);
    if(id==9.||id==1.||id==2.||id==11.)haircut=min(.68,haircut);
    if(id==10.||id==8.||id==14.||id==5.)haircut=haircut<.23?haircut:max(haircut,.78);
    if(kind>=11.&&kind<=14.&&position.z>.06){
      gl_Position=vec4(2.,2.,2.,1.);return;
    }
  }
`;
export const portraitFragment = `
 uniform sampler2D faceSheet;
 uniform bool faceReady;
 uniform vec4 landmarks[16];
 vec3 complexion(vec3 coord,vec3 base,vec2 person){
   vec4 reg=landmarks[int(person.x)];
   vec2 centre=vec2(mod(person.x,4.),floor(person.x/4.))+.5;
   float x=coord.x;
   float y=coord.y;
   float dx=abs(x);
   float lift=y-1.665;
   float skinMask=smoothstep(.024,.068,coord.z)*smoothstep(1.548,1.58,y)*(1.-smoothstep(1.703,1.724,y));
   skinMask*=1.-smoothstep(.057,.078,dx);
   // Compress the chin projection to preserve the lower lip and crease.
   float vertical=lift+.44*max(0.,1.60-y);
   float eye=1.-smoothstep(.010,.021,abs(dx-.032));
   float lid=person.y*eye*(1.-smoothstep(.004,.012,abs(lift)));
   vertical-=.14*eye*lift*(1.-smoothstep(.005,.016,abs(lift)));
   vertical+=.008*lid;
   vec2 source=reg.xy+vec2(x*reg.z/.064,-vertical*(reg.w-reg.y)/.061);
   vec2 uv=clamp(source/1254.,(centre-.474)*.25,(centre+.474)*.25);
   vec3 texel=texture2D(faceSheet,uv).rgb;
   float crease=(1.-smoothstep(.0007,.002+fwidth(y),abs(lift+.0025)))*lid;
   texel*=1.-crease*.63;
   texel=mix(vec3(dot(texel,vec3(.25,.60,.15))),texel,.89);
   texel*=1.-.087*smoothstep(1.686,1.718,y);
   texel+=eye*(1.-person.y)*exp(-abs(lift)*178.)*vec3(.043,.045,.047);
   return mix(base,texel,skinMask);
 }
`;
