import{p as f}from"./card-only-RD6dG7wJ.js";import{a as p,h}from"./broad-list-C_Dn5mp3.js";import{I as d}from"./kauppatori-Bjyg2JbL.js";import{c as u}from"./three-CzbBqMYQ.js";import{b0 as t,b1 as x,ag as m}from"./index-Cl6MMKrB.js";import{ce as v,aD as y,$ as b,m as g}from"./core-ChOuTcgi.js";import{c as r,a as w,b as k}from"./portrait-sheet-BVy6SJ6M.js";const S={width:96,height:160,across:80,low:1540,high:1745,near:60,far:145},{landmarks:$,hairlines:M,count:i}=w(r),z=i,F=`
uniform float faceHairline[${i}];
float faceIndex(float seed) {
return clamp(floor(seed*${i}.),0.,${i-1}.);
}
`;t.landmarks.value=$;t.faceHairline.value=M;t.faceCast.value=k(r.cast);let n=!1;function P(){if(n||typeof document>"u")return;n=!0,R();const e=u();for(const[s,c,a]of[["/commuters.webp",t.faceSheet,t.faceReady],["/outerwear.webp",t.fabricSheet,t.fabricReady],["/folds.webp",t.foldSheet,t.foldsReady]])d(s).then(o=>{if(!o.ok)throw Error(o.statusText);return o.blob()}).then(o=>x(o,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async o=>{const l=f(new v(o));l.flipY=!1,l.anisotropy=4,await m(),l.needsUpdate=!0,c.value=l,a.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+s))}function R(){d(new URL("/hsl-3d/assets/face-relief-BPas37AL.bin",import.meta.url)).then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(async e=>{const{width:s,height:c}=S;if(e.byteLength!==s*c*4)throw Error("Invalid face relief");const a=f(new y(new Uint8Array(e),s,c));a.magFilter=b,a.minFilter=g,a.generateMipmaps=!0,await m(),a.needsUpdate=!0,t.faceShape.value=a,t.shapeReady.value=!0}).catch(()=>{})}const L=Object.values(p).filter(e=>e.finish===h.fallback).map(e=>`kind==${e.joint}.`).join("||"),j=`


float id=faceIndex(gait.z);
float recess=faceHairline[int(id)];
float timer=shoes.w*(.51+.27*gait.z)+gait.w*21.31;
float blink=1.-smoothstep(.007,.045,abs(fract(timer)-.5));
identity=vec2(id,blink);
if(faceReady){
if(${L}){
gl_Position=vec4(2.,2.,2.,1.);return;
}
}
`,D=`
uniform sampler2D faceSheet;
uniform bool faceReady;
uniform vec4 landmarks[${i}];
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
`,H=Object.freeze(Object.defineProperty({__proto__:null,castCount:z,loadPortraits:P,portraitFragment:D,portraitProfile:F,portraitVertex:j,portraits:t},Symbol.toStringTag,{value:"Module"}));export{F as a,j as b,z as c,H as d,P as l,D as p,S as r};
