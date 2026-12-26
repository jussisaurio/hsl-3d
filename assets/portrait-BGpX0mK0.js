import{p as f}from"./card-only-RD6dG7wJ.js";import{b4 as t,b5 as h,q as u,ah as d}from"./index-DcwaZfkM.js";import{a as x,h as v}from"./broad-list-C_Dn5mp3.js";import{I as m}from"./kauppatori-OeZcwDFC.js";import{c as y}from"./three-BJWsxplW.js";import{ce as b,aD as g,$ as w,m as k}from"./core-ChOuTcgi.js";import{c as r,a as S,b as $}from"./portrait-sheet-BVy6SJ6M.js";const M={width:96,height:160,across:80,low:1540,high:1745,near:60,far:145},{landmarks:z,hairlines:F,count:c}=S(r),P=c,R=`
uniform float faceHairline[${c}];
float faceIndex(float seed) {
return clamp(floor(seed*${c}.),0.,${c-1}.);
}
`;t.landmarks.value=z;t.faceHairline.value=F;t.faceCast.value=$(r.cast);let n=!1;function L(){if(n||typeof document>"u")return;n=!0,j();const e=y();for(const[s,l,a,p]of[["/commuters.webp",t.faceSheet,t.faceReady],["/outerwear.webp",t.fabricSheet,t.fabricReady],["/folds.webp",t.foldSheet,t.foldsReady,!0]])m(s).then(o=>{if(!o.ok)throw Error(o.statusText);return o.blob()}).then(o=>h(o,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async o=>{const i=f(new b(o));p||u(i),i.flipY=!1,i.anisotropy=4,await d(),i.needsUpdate=!0,l.value=i,a.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+s))}function j(){m(new URL("/hsl-3d/assets/face-relief-BPas37AL.bin",import.meta.url)).then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(async e=>{const{width:s,height:l}=M;if(e.byteLength!==s*l*4)throw Error("Invalid face relief");const a=f(new g(new Uint8Array(e),s,l));a.magFilter=w,a.minFilter=k,a.generateMipmaps=!0,await d(),a.needsUpdate=!0,t.faceShape.value=a,t.shapeReady.value=!0}).catch(()=>{})}const D=Object.values(x).filter(e=>e.finish===v.fallback).map(e=>`kind==${e.joint}.`).join("||"),T=`


float id=faceIndex(gait.z);
float recess=faceHairline[int(id)];
float timer=shoes.w*(.51+.27*gait.z)+gait.w*21.31;
float blink=1.-smoothstep(.007,.045,abs(fract(timer)-.5));
identity=vec2(id,blink);
if(faceReady){
if(${D}){
gl_Position=vec4(2.,2.,2.,1.);return;
}
}
`,U=`
uniform sampler2D faceSheet;
uniform bool faceReady;
uniform vec4 landmarks[${c}];
vec3 complexion(vec3 coord,vec3 base,vec2 person){
vec4 reg=landmarks[int(person.x)];
const vec2 pixels=vec2(${r.width}.,${r.height}.);
const vec2 grid=vec2(${r.columns}.,${r.rows}.);
vec2 centre=floor(reg.xy*grid/pixels)+.5;
float x=coord.x;
float y=coord.y;
float dx=abs(x);
float lift=y-1.665;
float skinMask=smoothstep(.045,.085,coord.z)*smoothstep(1.548,1.58,y)*(1.-smoothstep(1.692,1.718,y));

skinMask*=1.-smoothstep(.0,.018,dx-mix(.038,.050,smoothstep(1.575,1.625,y))
+.022*smoothstep(1.672,1.703,y));

float vertical=lift+.4*max(0.,1.587-y);
float eye=1.-smoothstep(.010,.021,abs(dx-.032));
float lid=person.y*eye*(1.-smoothstep(.004,.012,abs(lift)));
vertical-=.14*eye*lift*(1.-smoothstep(.005,.016,abs(lift)));
vertical+=.008*lid;

vec2 brow=vec2((dx-.013)*70.,(y-1.685)*95.),smile=vec2((dx-.025)*85.,(y-1.604)*85.);
vertical-=.0024*exp(-dot(brow,brow))+.002*exp(-dot(smile,smile));
vec2 source=reg.xy+vec2(x*reg.z/.064,-vertical*(reg.w-reg.y)/.061);
vec2 uv=clamp(source/pixels,(centre-.474)/grid,(centre+.474)/grid);
vec3 texel=texture2D(faceSheet,uv).rgb;
float crease=(1.-smoothstep(.0007,.002+fwidth(y),abs(lift+.0025)))*lid;
texel*=1.-crease*.63;
texel=mix(vec3(dot(texel,vec3(.25,.60,.15))),texel,.89);

float dim=dot(texel,vec3(.3,.59,.11));
vec2 socket=vec2((dx-.026)*40.,(lift-.011)*95.),chin=vec2(x*26.,(y-1.578)*60.);
texel*=1.+.2*(exp(-dot(socket,socket))+.6*exp(-dot(chin,chin)))*smoothstep(.18,.4,dim);
texel*=1.-.087*smoothstep(1.686,1.718,y);
texel+=eye*(1.-person.y)*exp(-abs(lift)*178.)*vec3(.043,.045,.047);
return mix(base,texel,skinMask);
}
`,A=Object.freeze(Object.defineProperty({__proto__:null,castCount:P,loadPortraits:L,portraitFragment:U,portraitProfile:R,portraitVertex:T,portraits:t},Symbol.toStringTag,{value:"Module"}));export{R as a,T as b,P as c,A as d,L as l,U as p,M as r};
