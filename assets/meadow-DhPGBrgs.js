import{aF as F,aG as A,aC as L,az as P}from"./index-BJ8bYcaU.js";import{B as $,F as T,af as B,D,co as G,M as O,cp as V}from"./core-sJdwnwAa.js";import{h as _,d as j,b as k,t as v,e as N,z as q}from"./kauppatori-CPiLmKjg.js";import{i as I,w as E,b as H}from"./three-BjYzRBdT.js";import"./large-parts-BML6BtFK.js";import"./card-only-B54GPs4d.js";import"./vehicle-datum-C00wjl4s.js";import"/hsl-3d/assets/data-5b39baa5d48a99e6242dfb1f.js";import"./portrait-sheet-Dd_AF4nK.js";import"./face-shape-hNAYFYEM.js";function R(){const a=[],c=[],h=[],n=[];let b=893;const e=()=>(b=b*16807%2147483647)/2147483647,i=22;for(let t=0;t<i;t++)for(let p=0;p<i;p++){const x=(p+e())/i,d=(t+e())/i,r=.033+.027*e(),s=e()*6.283,f=.06+.035*e(),y=e(),l=a.length/3,g=Math.floor(e()*4);for(const[M,u]of[[-1,0],[1,0],[-1,1],[1,1]])c.push((g+.5+.48*M)*.25,u),a.push(x,M,d),n.push(r,s,f,y);h.push(l,l+1,l+2,l+2,l+1,l+3)}const o=new $;return o.setAttribute("position",new T(a,3)),o.setAttribute("blade",new T(n,4)),o.setAttribute("uv",new T(c,2)),o.setIndex(h),o}let U,S;function W(){const a=document.createElement("canvas");a.width=512,a.height=64;const c=a.getContext("2d");let h=217;const n=()=>(h=h*16807%2147483647)/2147483647;for(let e=0;e<4;e++)for(let i=0;i<30;i++){const o=18+92*n(),t=n()*2-1,p=Math.min(122,Math.max(6,o+t*34)),x=3+30*n()**1.5,d=63-20*n(),r=1.2+n()*1.3,s=o+t*9,f=.55*d+.45*x;c.fillStyle="rgb("+Math.round(120+n()*135)+",0,0)",c.beginPath(),c.moveTo(128*e+o,d),c.quadraticCurveTo(128*e+s-2*r,f,128*e+p,x),c.quadraticCurveTo(128*e+s+2*r,f,128*e+o,d),c.fill()}const b=new V(a);return b.premultiplyAlpha=!0,b}function ie(a,c,h=_){const{ground:n}=a,e=a.compact?6:10,i=e+6;S??(S=W());const o=new B({uniforms:{daylight:H,waveTime:E,season:I,roadFilm:A.roadFilm,...N,turf:{value:S},dayMap:{value:a.sun},base:n.material.uniforms.base},side:D,alphaToCoverage:!0,vertexShader:`
uniform sampler2D dayMap,base;
uniform bool daylight;
uniform float waveTime,roadFilm;
uniform vec2 season;
  ${j}
  ${k}
  ${F}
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

const vec3 grass=vec3(${L[P.grass].map(s=>s.toFixed(3))});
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
  `});U??(U=R());const t=new G(U,o,i*i);t.position.copy(n.position),t.frustumCulled=!1,t.onBeforeRender=s=>{!o.alphaToCoverage||s.sceneSamples||(o.alphaToCoverage=!1,o.defines={CUTOUT:1},o.needsUpdate=!0)},t.visible=!1,t.count=0,a.group.add(t),a.blades=t;let p,x;const d=(s,f)=>q(h,s+t.position.x,f+t.position.z),r=new O;return s=>{const f=s.position.x-t.position.x,y=s.position.z-t.position.z;if(f<-e||f>v+e||y<-e||y>v+e||Math.abs(s.position.y-d(f,y))>e+3){t.visible=!1;return}const l=Math.floor(f/2),g=Math.floor(y/2);if(l!==p||g!==x){p=l,x=g;let M=0;for(let u=l-i/2;u<l+i/2;u++)for(let m=g-i/2;m<g+i/2;m++){if(u<0||m<0||u>=v/2||m>=v/2||(u-l)**2+(m-g)**2>(e/2+2)**2)continue;const w=u*2,z=m*2,C=Math.floor((w+1)*768/v)+768*Math.floor((z+1)*768/v);c[C>>3]&1<<(C&7)&&(r.elements[0]=d(w,z),r.elements[1]=d(w+2,z),r.elements[2]=d(w,z+2),r.elements[3]=d(w+2,z+2),r.elements[4]=(u*71+m*937)%1021/1021,r.elements[5]=(u*581+m*43)%1031/1031,r.setPosition(w,0,z),t.setMatrixAt(M++,r))}t.count=M,t.instanceMatrix.needsUpdate=!0}t.visible=t.count>0}}export{R as bladePatch,ie as lawn};
