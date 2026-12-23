const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/harbor-meshes-CWulvpXj.js","assets/index-CZiY3Wul.js","assets/three-IEhsUcIu.js","assets/core-bq6CZGIr.js","assets/fleet-buffers-BHxLg-nM.js","assets/street-strips-DtaqybPs.js","assets/kauppatori-B4Rn5kxy.js","assets/surface-BG9W0aKo.js","assets/carriage-materials-KurRai1H.js","assets/index-CjkWk34w.css","assets/mesh-sphere-DSP8yTmR.js"])))=>i.map(i=>d[i]);
import{_ as v,d as h}from"./three-IEhsUcIu.js";import{a as g,i as u,w,b,s as y,c as x}from"./kauppatori-B4Rn5kxy.js";import{aa as k,ab as c,cg as S,g as A,ac as _,a8 as j,cl as z,cm as L,D as M}from"./core-bq6CZGIr.js";import{l as P,h as D,d as F}from"./index-CZiY3Wul.js";import"/hsl-3d/assets/data-4195788fb0714d74b41be54b.js";import"./street-strips-DtaqybPs.js";import"./fleet-buffers-BHxLg-nM.js";import"./surface-BG9W0aKo.js";import"./carriage-materials-KurRai1H.js";const G=new j({uniforms:{daylight:h,...x},side:M,vertexShader:`
attribute float finish;
flat varying float kind;
varying vec3 p;
varying vec2 grain;
void main(){
p=(modelMatrix*vec4(position,1.)).xyz;
grain=uv;
kind=finish;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
    ${b}
    ${y}
flat varying float kind;
varying vec3 p;
varying vec2 grain;
float joint(float u,float w){
float a=max(.001,fwidth(u));
return (1.-smoothstep(w-.5*a,w+.5*a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.15,.83,a));
}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 light=daylight?vec3(.62,.69,.79)+vec3(.62,.52,.41)*sun:
vec3(.32,.43,.57)+vec3(.29,.145,.045)*max(0.,n.y);
vec3 c=vec3(.23,.245,.253);
float aa=length(fwidth(p.xz))+.001;
float grit=(fract(sin(dot(floor(p.xz*70.+p.y*43.),vec2(12.9898,78.233)))*43758.5453)-.5)*(1.-smoothstep(.007,.022,aa));
float wear=sin(p.x*.61+p.z*.37)*sin(p.x*.23-p.z*.71+1.3);
if(kind<.5){

float row=grain.y*2.35;
float shift=.5*mod(floor(row),2.);
float u=grain.x*.76+shift;
float gap=max(joint(row,.028),joint(u,.014));
float block=fract(sin(dot(vec2(floor(u+.5),floor(row+.5)),vec2(41.7,17.3)))*953.7);
c=mix(vec3(.41,.405,.40),vec3(.435,.395,.372),step(.62,block))*(.82+.34*fract(block*7.3));
c*=1.-.45*gap+.24*grit+.07*wear;
}else if(kind<1.5){
float u=grain.x*.42;
float slab=fract(sin(floor(u+.5)*91.7)*437.5);
c=vec3(.565,.548,.515)*(.90+.18*slab)*(1.-.45*joint(u,.008))*(1.+.20*grit+.09*wear);
}else if(kind<2.5||kind>10.){
if(!daylight&&kind>10.){
float spacing=(kind-10.)*.1;
vec2 off=vec2(mod(grain.x,spacing)-spacing*.5,grain.y-4.8);
light=vec3(.21,.261,.37)+vec3(.91,.67,.435)*exp(-dot(off,off)*.053);
}

float board=fract(sin(floor(grain.x*5.7+.5)*57.31)*913.7);
float seen=1.-smoothstep(.06,.30,fwidth(grain.x));
c=mix(vec3(.445,.43,.405),vec3(.47,.43,.375),.5+(board-.5)*seen)*(1.+(.36*board-.18)*seen);
c*=1.-.55*joint(grain.x*5.7,.05);
c*=1.+.10*wear+seen*(.10*sin(grain.y*23.+board*40.)*sin(grain.y*3.1+board*9.)+.12*grit);
}else if(kind<3.5){

float beam=smoothstep(.0,.03,p.y-.34);
float pile=1.-smoothstep(.10,.13,abs(fract(grain.x/2.9)-.5)*2.9);
c=mix(mix(vec3(.10,.105,.10),vec3(.30,.28,.25),pile),vec3(.43,.40,.355)*(1.+.2*grit)*(1.-.4*joint(grain.x*.31,.006)),beam);
}
else if(kind<4.5)c=vec3(.135,.14,.145)*(1.+.3*grit);
else if(kind<5.5)c=vec3(.80,.55,.13)*(1.+.12*grit);
else if(kind<6.5)c=vec3(1.,.232,.057);
else if(kind>8.5&&kind<9.5)c=vec3(.62,.55,.42);
else c=vec3(.93,.93,.84);

float tide=p.y+.10*wear+.12*grit;
vec3 soaked=mix(vec3(.36,.50,.38),vec3(.52,.53,.52),smoothstep(.02,.30,tide));
c*=light*mix(soaked,vec3(1.),smoothstep(.26,.58,tide));
if(kind>7.5&&kind<8.5&&!daylight)c=vec3(1.,.823,.53);
#ifdef SNOW
if(p.y>.4)c=snowCap(c,cameraPosition-p);
#endif
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`});function B(i,e){const{xyz:n,uv:o,finish:s,index:t,bounds:[f,p,m,d]}=e,a=new k;a.setAttribute("position",new c(n,3)),a.setAttribute("uv",new c(o,2)),a.setAttribute("finish",new c(s,1)),a.setIndex(new c(t,1)),a.boundingSphere=new S(new A(f,p,m),d);const l=new _(a,G);l.layers.enable(1);const r=new z;r.position.copy(a.boundingSphere.center),l.position.copy(r.position).multiplyScalar(-1),r.addLevel(l,0),r.addLevel(new L,d+(e.detail?320:1700),.08),i.add(r)}async function O(i){const e=F();return w(()=>new Worker(new URL("/hsl-3d/assets/harbor.worker-G6zBdAUM.js",import.meta.url),{type:"module"}),{bytes:i,heights:e},[e.buffer])}async function T(i){try{const e=await g("/harbor.json");if(!e.ok)throw Error(e.status);const[n]=await Promise.all([e.arrayBuffer(),P()]);let o;try{o=await O(n)}catch{const{harborMeshes:t}=await v(async()=>{const{harborMeshes:f}=await import("./harbor-meshes-CWulvpXj.js");return{harborMeshes:f}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]));o=t(JSON.parse(new TextDecoder().decode(n)),D)}let s=performance.now();for(const t of o)t&&B(i,t),!(performance.now()-s<3)&&(await new Promise(requestAnimationFrame),s=performance.now());u(),performance.mark("hsl-harbor",{detail:Array.isArray(o)?"worker":"fallback"})}catch(e){console.warn("Harbour unavailable",e)}}export{T as harbor,B as mountHarbor};
