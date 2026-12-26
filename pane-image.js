import * as T from "three";

// One shared planar capture. Coordinates on a window are (u, y), where
// u increases toward a viewer's right when looking at the facade. The materials of the
// first picture need this much. What captures the street (glazing.js) comes later.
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
