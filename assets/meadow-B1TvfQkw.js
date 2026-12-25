import{an as A,ao as F,ap as L,aq as P}from"./index-BEFx07Y2.js";import{aa as $,an as T,a8 as B,D,cm as G,M as O,cn as V}from"./core-DWkOksyo.js";import{h as _,d as j,b as k,t as v,e as q,m as N}from"./kauppatori-CpFASEMU.js";import{i as I,w as E,b as H}from"./three-CgSrvEv9.js";import"./fleet-buffers-BQ71bzTE.js";import"./coach-_CHf2vE4.js";import"./vehicle-datum-BI5ijPIe.js";import"/hsl-3d/assets/data-5081ec7ad15055e9611ed54d.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";function R(){const i=[],d=[],h=[],l=[];let b=893;const e=()=>(b=b*16807%2147483647)/2147483647,s=22;for(let t=0;t<s;t++)for(let m=0;m<s;m++){const x=(m+e())/s,f=(t+e())/s,n=.033+.027*e(),a=e()*6.283,r=.06+.035*e(),y=e(),c=i.length/3,g=Math.floor(e()*4);for(const[z,u]of[[-1,0],[1,0],[-1,1],[1,1]])d.push((g+.5+.48*z)*.25,u),i.push(x,z,f),l.push(n,a,r,y);h.push(c,c+1,c+2,c+2,c+1,c+3)}const o=new $;return o.setAttribute("position",new T(i,3)),o.setAttribute("blade",new T(l,4)),o.setAttribute("uv",new T(d,2)),o.setIndex(h),o}let U,S;function W(){const i=document.createElement("canvas");i.width=512,i.height=64;const d=i.getContext("2d");let h=217;const l=()=>(h=h*16807%2147483647)/2147483647;for(let e=0;e<4;e++)for(let s=0;s<30;s++){const o=18+92*l(),t=l()*2-1,m=Math.min(122,Math.max(6,o+t*34)),x=3+30*l()**1.5,f=63-20*l(),n=1.2+l()*1.3,a=o+t*9,r=.55*f+.45*x;d.fillStyle="rgb("+Math.round(120+l()*135)+",0,0)",d.beginPath(),d.moveTo(128*e+o,f),d.quadraticCurveTo(128*e+a-2*n,r,128*e+m,x),d.quadraticCurveTo(128*e+a+2*n,r,128*e+o,f),d.fill()}const b=new V(i);return b.premultiplyAlpha=!0,b}function ie(i,d,h=_){const{ground:l}=i,e=i.compact?6:10,s=e+6;S??(S=W());const o=new B({uniforms:{daylight:H,waveTime:E,season:I,roadFilm:F.roadFilm,...q,turf:{value:S},dayMap:{value:i.sun},base:l.material.uniforms.base},side:D,alphaToCoverage:!0,vertexShader:`
uniform sampler2D dayMap,base;
uniform bool daylight;
uniform float waveTime,roadFilm;
uniform vec2 season;
  ${j}
  ${k}
  ${A}
attribute vec4 blade;
varying vec3 color; varying vec2 bladeUV;
void main(){
gl_Position=vec4(2.,2.,2.,1.);
#ifdef SNOW
if(snowCover>.25)return;
#endif
vec2 cell=instanceMatrix[3].xz;
vec2 t=fract(position.xz+instanceMatrix[1].xy);
vec2 point=cell+2.*t;
vec4 h=instanceMatrix[0];
float y=t.x+t.y<1.?h.x+dot(t,h.yz-h.xx):h.w+dot(1.-t,h.zy-h.ww);
vec3 root=(modelMatrix*vec4(point.x,y,point.y,1.)).xyz;
float range=length(cameraPosition-root)/${e}.;

float thin=smoothstep(.2,.95,range)*.8;
if(range>1.||blade.w<thin)return;
vec2 st=vec2(point.x,${v}.-point.y)/${v}.;
vec3 field=textureLod(dayMap,st,0.).rgb;
float green=field.g/max(.02,max(field.r,field.b));


float size=(1.-smoothstep(.72,1.,range))*smoothstep(1.11,1.17,green);
if(size<.05)return;
bladeUV=uv; float tip=uv.y;
float phase=dot(root.xz,vec2(.34,.23))-waveTime*1.52;
float lengthBlade=blade.x*size*(1.+.2*sin(root.x*.71+1.3*sin(root.z*.53)));
vec2 axis=vec2(cos(blade.y),sin(blade.y));

float steep=(cameraPosition.y-root.y)/(range*${e}.);
vec2 across=position.y*blade.z*(1.+1.2*thin)*size*vec2(axis.y,-axis.x);
vec3 at=root;
at.xz+=across+tip*lengthBlade*(axis*(.35+(.6+.9*fract(blade.w*13.7))*steep)+vec2(.16,.08)*sin(phase));
vec2 slope=(t.x+t.y<1.?h.yz-h.xx:h.ww-h.zy)*.5;
at.y+=dot(slope,across)+tip*(lengthBlade+.004)-.004;

const vec3 grass=vec3(${L[P.grass].map(a=>a.toFixed(3))});
color=(daylight?grass:groundNight(textureLod(base,st,0.).rgb,grass))*mix(vec3(1.,.95,.69),vec3(.89,.93,.67),fract(blade.w*7.3));

color=mix(color,dot(color,vec3(.27,.62,.11))*mix(vec3(.93,1.03,.80),vec3(1.12,1.03,.83),step(.45,fract(blade.w*17.3))),.85*(1.-season.x));
color*=mix(.9,1.3,tip)*(1.-.4*roadFilm);
if(daylight){
sunTrees=0.;
float exposure=exposureAt(root,vec3(0.,1.,0.),1.);
color*=mix(mix(vec3(.87,.86,.83),vec3(.64,.73,.855),season.x),vec3(1.),exposure);
groundSun(exposure);
}
color=airlight(cameraPosition-at,color);
gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
}`,fragmentShader:`
varying vec3 color; varying vec2 bladeUV;
uniform sampler2D turf;
void main(){
vec4 m=texture2D(turf,bladeUV);
#ifdef CUTOUT
if(m.a<.5)discard;
#endif
if(m.a<.14)discard;
gl_FragColor=vec4(color*(.7+.44*m.r/m.a),smoothstep(.12,.79,m.a));
#ifdef CUTOUT
gl_FragColor.a=1.;
#endif
}
  `});U??(U=R());const t=new G(U,o,s*s);t.position.copy(l.position),t.frustumCulled=!1,t.onBeforeRender=a=>{var r;!o.alphaToCoverage||a.sceneSamples||(r=a.getContext().getContextAttributes())!=null&&r.antialias||(o.alphaToCoverage=!1,o.defines={CUTOUT:1},o.needsUpdate=!0)},t.visible=!1,t.count=0,i.group.add(t),i.blades=t;let m,x;const f=(a,r)=>N(h,a+t.position.x,r+t.position.z),n=new O;return a=>{const r=a.position.x-t.position.x,y=a.position.z-t.position.z;if(r<-e||r>v+e||y<-e||y>v+e||Math.abs(a.position.y-f(r,y))>e+3){t.visible=!1;return}const c=Math.floor(r/2),g=Math.floor(y/2);if(c!==m||g!==x){m=c,x=g;let z=0;for(let u=c-s/2;u<c+s/2;u++)for(let p=g-s/2;p<g+s/2;p++){if(u<0||p<0||u>=v/2||p>=v/2||(u-c)**2+(p-g)**2>(e/2+2)**2)continue;const w=u*2,M=p*2,C=Math.floor((w+1)*768/v)+768*Math.floor((M+1)*768/v);d[C>>3]&1<<(C&7)&&(n.elements[0]=f(w,M),n.elements[1]=f(w+2,M),n.elements[2]=f(w,M+2),n.elements[3]=f(w+2,M+2),n.elements[4]=(u*71+p*937)%1021/1021,n.elements[5]=(u*581+p*43)%1031/1031,n.setPosition(w,0,M),t.setMatrixAt(z++,n))}t.count=z,t.instanceMatrix.needsUpdate=!0}t.visible=t.count>0}}export{R as bladePatch,ie as lawn};
